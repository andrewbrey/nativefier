import tseslint from 'typescript-eslint';
import eslintConfigPrettier from 'eslint-config-prettier';
import eslintPluginPrettier from 'eslint-plugin-prettier';

export default tseslint.config(
  // Global ignores
  {
    ignores: [
      'node_modules/**',
      'app/node_modules/**',
      'app/lib/**',
      'app/dist/**',
      'lib/**',
      'shared/lib/**',
      'built-tests/**',
      'coverage/**',
      'app/src/static/**',
      '**/*.js',
      '**/*.mjs',
      '**/*.cjs',
      'jest/**',
    ],
  },

  // Base config for all TypeScript files
  ...tseslint.configs.recommendedTypeChecked,
  eslintConfigPrettier,

  {
    files: ['**/*.ts'],
    plugins: {
      prettier: eslintPluginPrettier,
    },
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    rules: {
      'no-console': 'error',
      'prettier/prettier': [
        'error',
        {
          endOfLine: 'auto',
        },
      ],
      '@typescript-eslint/explicit-function-return-type': 'error',
      '@typescript-eslint/no-confusing-non-null-assertion': 'error',
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/no-extraneous-class': 'error',
      '@typescript-eslint/no-invalid-void-type': 'error',
      // prefer-ts-expect-error is now covered by ban-ts-comment in v8
      '@typescript-eslint/ban-ts-comment': [
        'error',
        {
          'ts-expect-error': 'allow-with-description',
          'ts-ignore': true,
          'ts-nocheck': true,
          'ts-check': false,
        },
      ],
      '@typescript-eslint/typedef': 'error',
      '@typescript-eslint/unified-signatures': 'error',
      // This is a CJS project that uses require() intentionally
      '@typescript-eslint/no-require-imports': 'off',
    },
  },
);
