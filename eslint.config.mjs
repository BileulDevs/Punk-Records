// @ts-check
import eslintConfigPrettier from 'eslint-config-prettier/flat'
import withNuxt from './.nuxt/eslint.config.mjs'

// Prettier owns formatting: turn off ESLint rules that fight it.
export default withNuxt().append(eslintConfigPrettier)
