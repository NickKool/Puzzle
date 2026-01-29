module.exports = {
  parser: '@typescript-eslint/parser',

  parserOptions: {
    project: './tsconfig.json',
    tsconfigRootDir: __dirname,
    sourceType: 'module',
  },

  env: {
    browser: true,
    es2021: true,
  },

  plugins: ['@typescript-eslint', 'import'],

  extends: ['airbnb-base', 'airbnb-typescript/base', 'prettier'],

  rules: {
    'import/extensions': 'off',

    'import/no-extraneous-dependencies': 'error',

    'max-lines-per-function': [
      'error',
      {
        max: 40,
        skipBlankLines: true,
        skipComments: true,
      },
    ],
  },

  ignorePatterns: ['.eslintrc.cjs', 'dist', 'node_modules', 'vite.config.ts'],
};
