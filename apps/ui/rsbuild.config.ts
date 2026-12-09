import { pluginModuleFederation } from '@module-federation/rsbuild-plugin'
import { defineConfig } from '@rsbuild/core'
import { pluginReact } from '@rsbuild/plugin-react'
import { withZephyr } from 'zephyr-rsbuild-plugin'

export default defineConfig({
  server: { port: 3004 },
  dev: { assetPrefix: true },
  output: { assetPrefix: 'auto' },
  html: { title: 'UI kit' },
  plugins: [
    pluginReact(),
    pluginModuleFederation({
      name: 'ui',
      filename: 'remoteEntry.js',
      exposes: { './kit': './src/kit.ts' },
      shared: {
        react: { singleton: true },
        'react-dom': { singleton: true },
        '@forge/contract': { singleton: true, requiredVersion: false },
      },
      dts: false,
    }),
    withZephyr(),
  ],
})
