// Load data/products.json into the Product table, replacing what it held (the file is the
// source of truth, kept by hand from the official product list), then download the image of
// each product not on disk yet into NUXT_PRODUCT_IMAGES_DIR (default data/images/products).
// Usage: npm run products
import 'dotenv/config'
import { existsSync } from 'node:fs'
import { mkdir, readFile, rename, writeFile } from 'node:fs/promises'
import { join, resolve } from 'node:path'
import type { PrismaClient } from '../server/generated/prisma/client.ts'
import { type ProductInput, ProductsSchema } from '../shared/schemas/product.ts'
import { MIN_DELAY_MS, USER_AGENT } from './scrape.ts'

export const PRODUCTS_FILE = join(
  import.meta.dirname,
  '..',
  'data',
  'products.json',
)

export async function readProducts(file: string): Promise<ProductInput[]> {
  return ProductsSchema.parse(JSON.parse(await readFile(file, 'utf8')))
}

/** Folder of the product images, shared with the server (runtimeConfig.productImagesDir). */
export function productImagesDir(env: NodeJS.ProcessEnv = process.env): string {
  return resolve(
    env.NUXT_PRODUCT_IMAGES_DIR || join('data', 'images', 'products'),
  )
}

/** Replace every product with the entries, in one transaction; sets are linked by code. */
export async function loadProducts(
  prisma: PrismaClient,
  products: ProductInput[],
): Promise<number> {
  await prisma.$transaction(async (tx) => {
    await tx.product.deleteMany()
    for (const p of products) {
      await tx.product.create({
        data: {
          slug: p.slug,
          name: p.name,
          kind: p.kind,
          releasedAt: p.releasedAt ? new Date(p.releasedAt) : null,
          price: p.price ?? null,
          contents: p.contents,
          sourceUrl: p.sourceUrl,
          // Fails the whole load on an unknown set code rather than dropping the link.
          sets: { connect: p.sets.map((code) => ({ code })) },
        },
      })
    }
  })
  return products.length
}

/** Products with an image URL and no image on disk yet ("<slug>.webp"). */
export function imageTargets(
  products: ProductInput[],
  dir: string,
): { slug: string; url: string }[] {
  return products.flatMap((p) =>
    p.imageUrl && !existsSync(join(dir, `${p.slug}.webp`))
      ? [{ slug: p.slug, url: p.imageUrl }]
      : [],
  )
}

async function download(
  target: { slug: string; url: string },
  dir: string,
): Promise<void> {
  const response = await fetch(target.url, {
    headers: { 'User-Agent': USER_AGENT },
  })
  const type = response.headers.get('content-type') ?? ''
  if (!response.ok || !type.startsWith('image/webp')) {
    throw new Error(`HTTP ${response.status} ${type}`)
  }
  // Written under a temporary name first: an interrupted run never leaves a half image.
  const file = join(dir, `${target.slug}.webp`)
  await writeFile(`${file}.part`, Buffer.from(await response.arrayBuffer()))
  await rename(`${file}.part`, file)
}

async function main(): Promise<void> {
  const products = await readProducts(PRODUCTS_FILE)
  // Imported here so a missing DATABASE_URL is reported only when the load really runs.
  const { prisma } = await import('../server/utils/prisma.ts')
  try {
    console.log(`${await loadProducts(prisma, products)} products loaded`)
  } finally {
    await prisma.$disconnect()
  }

  const dir = productImagesDir()
  await mkdir(dir, { recursive: true })
  const targets = imageTargets(products, dir)
  const failed: string[] = []
  for (const [index, target] of targets.entries()) {
    if (index > 0) await new Promise((r) => setTimeout(r, MIN_DELAY_MS))
    try {
      await download(target, dir)
    } catch (error) {
      failed.push(target.slug)
      console.error(
        `${target.slug}: ${error instanceof Error ? error.message : error}`,
      )
    }
  }
  console.log(
    `${targets.length - failed.length} images downloaded into ${dir}, ${failed.length} failed`,
  )
  if (failed.length > 0) process.exitCode = 1
}

if (import.meta.main) {
  main().catch((error: unknown) => {
    console.error(error instanceof Error ? error.message : error)
    process.exitCode = 1
  })
}
