import js from '@eslint/js'
import globals from 'globals'

export default [
  { ignores: ['coverage/**', 'dist/**', 'cypress/screenshots/**', 'cypress/videos/**'] },
  {
    files: ['**/*.{js,jsx,cjs}'],
    rules: {
      ...js.configs.recommended.rules,
      eqeqeq: 'error',
      'prefer-const': 'error',
    },
  },
  {
    files: ['**/*.jsx'],
    languageOptions: { parserOptions: { ecmaFeatures: { jsx: true } } },
  },
  {
    files: ['src/**/*.{js,jsx}'],
    languageOptions: { globals: globals.browser },
  },
  {
    files: ['server/**/*.js', '*.config.js', '**/*.cjs'],
    languageOptions: { globals: globals.node },
  },
  {
    files: ['tests/**/*.{js,jsx}'],
    languageOptions: { globals: { ...globals.browser, ...globals.jest } },
  },
  {
    files: ['cypress/e2e/**/*.js'],
    languageOptions: { globals: { ...globals.mocha, cy: 'readonly' } },
  },
]
