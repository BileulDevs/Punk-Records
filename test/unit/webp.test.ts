import { execFileSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import { mkdtemp, readdir, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { afterAll, describe, expect, it } from 'vitest'
import { webpTasks } from '../../scripts/convert-webp'
import { CARD_VARIANTS, toWebp, webpArgs } from '../../scripts/webp'

const DON_VARIANTS = [{ suffix: '', quality: 80 }]

describe('webpArgs', () => {
  it('caps the width without enlarging, and drops the metadata', () => {
    const args = webpArgs('a.png', 'a.webp', { width: 300, quality: 75 })
    expect(args).toContain("scale=w='min(300,iw)':h=-1")
    expect(args.join(' ')).toMatch(
      /-map_metadata -1 .*-quality 75 -f webp a\.webp$/,
    )
  })

  it('keeps the size without a width', () => {
    expect(webpArgs('a.png', 'a.webp', { quality: 80 })).not.toContain('-vf')
  })
})

describe('webpTasks', () => {
  const outputs = (files: string[], variants = CARD_VARIANTS) =>
    webpTasks(files, variants).map(({ input, output }) => `${input}>${output}`)

  it('encodes every size of a PNG card', () => {
    expect(outputs(['OP01-001.png'])).toEqual([
      'OP01-001.png>OP01-001.webp',
      'OP01-001.png>OP01-001-300.webp',
    ])
  })

  it('skips what exists, so a run can resume', () => {
    expect(outputs(['OP01-001.png', 'OP01-001.webp'])).toEqual([
      'OP01-001.png>OP01-001-300.webp',
    ])
    expect(
      outputs(['OP01-001.png', 'OP01-001.webp', 'OP01-001-300.webp']),
    ).toEqual([])
  })

  it('takes a WebP original as the source of the small size only', () => {
    expect(outputs(['OP06-118_p2-FR.webp'])).toEqual([
      'OP06-118_p2-FR.webp>OP06-118_p2-FR-300.webp',
    ])
  })

  it('tells a variant from a print whose number ends the same', () => {
    expect(outputs(['P-300.png'])).toEqual([
      'P-300.png>P-300.webp',
      'P-300.png>P-300-300.webp',
    ])
  })

  it('leaves out files that are not print images', () => {
    expect(outputs(['notes.txt', '../x.png', 'OP01-001.png.part'])).toEqual([])
  })

  it('encodes the DON!! at their own size', () => {
    expect(outputs(['EB02-DON01.png', 'OP17-DON01.jpg'], DON_VARIANTS)).toEqual(
      ['EB02-DON01.png>EB02-DON01.webp', 'OP17-DON01.jpg>OP17-DON01.webp'],
    )
  })
})

const hasFfmpeg = (() => {
  try {
    execFileSync('ffmpeg', ['-version'], { stdio: 'ignore' })
    return true
  } catch {
    return false
  }
})()

// shortcut: needs ffmpeg on the PATH, which CI does not install; add it there to run these.
describe.skipIf(!hasFfmpeg)('toWebp', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'webp-'))
  afterAll(() => rm(dir, { recursive: true, force: true }))

  const width = (file: string) =>
    execFileSync('ffprobe', [
      ...['-v', 'error', '-show_entries', 'stream=width'],
      ...['-of', 'csv=p=0', file],
    ])
      .toString()
      .trim()

  it('writes a smaller WebP and keeps the source', async () => {
    const png = join(dir, 'card.png')
    execFileSync('ffmpeg', [
      ...['-v', 'error', '-f', 'lavfi', '-i', 'testsrc=size=600x838'],
      ...['-frames:v', '1', png],
    ])
    await toWebp(png, join(dir, 'card-300.webp'), { width: 300, quality: 75 })
    expect(width(join(dir, 'card-300.webp'))).toBe('300')
    expect(existsSync(png)).toBe(true)
  })

  it('fails on a file that is not an image, leaving nothing behind', async () => {
    const fake = join(dir, 'fake.png')
    await writeFile(fake, 'not an image')
    await expect(
      toWebp(fake, join(dir, 'fake.webp'), { quality: 80 }),
    ).rejects.toThrow()
    expect(
      (await readdir(dir)).filter((f) => f.startsWith('fake.webp')),
    ).toEqual([])
  })
})
