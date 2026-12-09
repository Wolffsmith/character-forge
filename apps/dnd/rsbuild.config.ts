import { pluginModuleFederation } from '@module-federation/rsbuild-plugin'
import { defineConfig } from '@rsbuild/core'
import { pluginReact } from '@rsbuild/plugin-react'
import { withZephyr } from 'zephyr-rsbuild-plugin'

export default defineConfig({
  server: { port: 3001 },
  dev: { assetPrefix: true },
  html: { title: 'Dungeons & Dragons builder' },
  source: {
    include: [/[\\/]packages[\\/](contract|ui)[\\/]src[\\/]/],
  },
  plugins: [
    pluginReact(),
    pluginModuleFederation({
      name: 'dnd',
      filename: 'remoteEntry.js',
      exposes: { './Builder': './src/Builder.tsx' },
      shared: {
        react: { singleton: true },
        'react-dom': { singleton: true },
      },
      dts: false,
    }),
    withZephyr(),
  ],
})
