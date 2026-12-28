import { fileURLToPath } from 'node:url';
import { defineConfig, lazyPlugins } from 'vite-plus';
import vue from '@vitejs/plugin-vue';
import lightningcss from 'vite-plugin-lightningcss';

// https://vitejs.dev/config/
export default defineConfig({
  staged: {
    '*': 'vp check --fix',
  },
  lint: {
    rules: { 'vite-plus/prefer-vite-plus-imports': 'error', 'vite-plus/vitest-matcher-types': 'error' },
    jsPlugins: [{ name: 'vite-plus', specifier: 'vite-plus/oxlint-plugin' }],
    options: { typeAware: true, typeCheck: true },
  },
  fmt: {
    singleQuote: true,
    semi: true,
    trailingComma: 'es5',
    tabWidth: 2,
    printWidth: 120,
    arrowParens: 'always',
    bracketSpacing: true,
    endOfLine: 'lf',
    htmlWhitespaceSensitivity: 'css',
    useTabs: false,
    vueIndentScriptAndStyle: false,
    singleAttributePerLine: true,
    sortPackageJson: false,
    ignorePatterns: ['/dist'],
  },
  base: '/',
  plugins: lazyPlugins(() => [
    vue(),
    lightningcss({
      errorRecovery: false,
      browserslist: ['> 1%', 'last 2 versions', 'not dead'],
    }),
  ]),

  css: {
    transformer: 'lightningcss',
  },

  build: {
    cssMinify: 'lightningcss',
    chunkSizeWarningLimit: 1600,
    rollupOptions: {
      input: 'index.html',
    },
  },

  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    allowedHosts: ['.github.io', 'localhost', '.trycloudflare.com'],
  },
});
