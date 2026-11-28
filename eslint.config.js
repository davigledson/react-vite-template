import js from '@eslint/js'
import importX from 'eslint-plugin-import-x'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import globals from 'globals'
import tseslint from 'typescript-eslint'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores(['dist', 'coverage', 'public/mockServiceWorker.js']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      globals: globals.browser,
    },
  },
  {
    files: ['**/*.{ts,tsx}'],
    plugins: { 'import-x': importX },
    settings: {
      'import-x/resolver': {
        typescript: { project: './tsconfig.app.json' },
      },
    },
    rules: {
      'import-x/order': [
        'error',
        {
          groups: ['builtin', 'external', 'internal', 'parent', 'sibling', 'index'],
          pathGroups: [{ pattern: '@/**', group: 'internal', position: 'before' }],
          pathGroupsExcludedImportTypes: ['builtin'],
          'newlines-between': 'always',
          alphabetize: { order: 'asc', caseInsensitive: true },
        },
      ],
      'import-x/newline-after-import': 'error',
      'import-x/no-cycle': ['error', { ignoreExternal: true }],
      // Tabela de dependência do AGENTS.md, executável.
      'import-x/no-restricted-paths': [
        'error',
        {
          zones: [
            {
              target: './src/features',
              from: './src/pages',
              message: 'features não importa pages: a página é a camada de composição.',
            },
            {
              target: './src/features/auth',
              from: './src/features',
              except: ['./auth'],
              message: 'features/auth não importa outra feature.',
            },
            {
              target: './src/features/posts',
              from: './src/features',
              except: ['./posts'],
              message: 'features/posts não importa outra feature.',
            },
            {
              target: './src/components/ui',
              from: ['./src/features', './src/pages'],
              message: 'components/ui não conhece domínio.',
            },
            {
              target: './src/components/layout',
              from: './src/features',
              except: ['./auth'],
              message: 'components/layout só pode importar features/auth.',
            },
            {
              target: './src/lib',
              from: ['./src/features', './src/pages', './src/components', './src/mocks'],
              message: 'lib é infraestrutura genérica, sem domínio, UI ou mocks.',
            },
            {
              target: './src/components',
              from: './src/mocks',
              message: 'components não importa mocks.',
            },
            {
              target: './src/routes',
              from: './src/mocks',
              message: 'routes não importa mocks.',
            },
            // modules: novas zonas entram aqui
          ],
        },
      ],
    },
  },
  {
    files: ['src/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          paths: [
            {
              name: 'axios',
              message: 'Use @/lib/api: o axios fica isolado em src/lib/api.ts.',
            },
          ],
        },
      ],
    },
  },
  {
    files: ['src/lib/api.ts'],
    rules: {
      'no-restricted-imports': 'off',
    },
  },
])
