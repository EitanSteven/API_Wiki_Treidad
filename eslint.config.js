import neostandard from 'neostandard'
import eslintConfigPrettier from 'eslint-config-prettier/flat'

export default [
  ...neostandard({
    env: ['node'],
  }),
  // Desactiva las reglas de ESLint que chocan con el formato de Prettier
  eslintConfigPrettier,
]
