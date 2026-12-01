// t() for the plain utils under test: a message of i18n/locales/<locale>.json with its
// {placeholders} filled, as vue-i18n would (plurals aside).
import en from '../../i18n/locales/en.json'
import fr from '../../i18n/locales/fr.json'

type Messages = { [key: string]: string | Messages }

export function translator(locale: 'en' | 'fr') {
  const messages: Messages = locale === 'fr' ? fr : en
  return (key: string, named: Record<string, unknown> = {}): string => {
    const message = key
      .split('.')
      .reduce<string | Messages | undefined>(
        (node, part) => (typeof node === 'object' ? node[part] : undefined),
        messages,
      )
    if (typeof message !== 'string') throw new Error(`no message ${key}`)
    return message.replace(/\{(\w+)\}/g, (_, name) => String(named[name]))
  }
}
