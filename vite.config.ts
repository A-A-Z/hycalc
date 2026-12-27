import { defineConfig, configDefaults } from 'vitest/config'
import babel from '@rolldown/plugin-babel'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'
import webfontDownload from 'vite-plugin-webfont-dl'
import path from 'path'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] }),
    webfontDownload(),
    VitePWA({ 
      registerType: 'autoUpdate',
      devOptions: {
        enabled: true
      },
      injectRegister: 'auto',
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,svg,woff2}']
      },
      includeAssets: ['favicon.ico', 'apple-touch-icon.png', 'mask-icon.svg'],
      manifest: {
        name: 'HyCalc',
        short_name: 'HyCalc',
        description: 'Hybrid workplace calculator',
        theme_color: '#1a1625',
        icons: [
          {
            src: 'favicon-64x64.png',
            sizes: '64x64',
            type: 'image/png',
          },
          {
            src: 'favicon-192x192.png',
            sizes: '192x192',
            type: 'image/png',
          },
          {
            src: 'favicon-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any'
          },
          {
            src: 'favicon-maskable-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable'
          }
        ],
        // https://learn.microsoft.com/en-us/microsoft-edge/progressive-web-apps/how-to/handle-files
        file_handlers: [
          {
              action: '/openFile',
              accept: {
                'text/*': [
                  '.json'
                ]
              }
          }
        ]
      }
    }),
  ],
  base: '/hycalc/',
  define: {
    APP_VERSION: JSON.stringify(process.env.npm_package_version),
  },
  resolve: {
    alias: {
      features: path.resolve(import.meta.dirname, './src/features'),
      global: path.resolve(import.meta.dirname, './src/global'),
      lib: path.resolve(import.meta.dirname, './src/lib')
    }
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/setupTests.ts',
    coverage: {
      provider: 'istanbul',
      reporter: ['cobertura', 'html'],
      exclude: [
        '**/dev-dist/**',
        '**/*.cjs',
        '**/index.ts',
        '**/constants.ts',
        ...configDefaults.exclude
      ]
    }
  }
})
