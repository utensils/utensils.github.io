/** @type {import('eslint').Linter.Config[]} */
export default [
  {
    linterOptions: {
      reportUnusedDisableDirectives: true,
    },
  },
  {
    ignores: ['node_modules/**', '.astro/**', 'out/**', 'public/**'],
  },
  {
    // Plain JavaScript only: config, scripts, data and markdown plugins.
    // .astro files are checked by `astro build`.
    files: ['**/*.js', '**/*.mjs'],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: 'module',
      globals: {
        console: 'readonly',
        process: 'readonly',
        URL: 'readonly',
        Intl: 'readonly',
      },
    },
    rules: {
      'no-unused-vars': 'warn',
      'no-debugger': 'warn',
    },
  },
];
