import { pluginModuleFederation } from '@module-federation/rsbuild-plugin'
import { defineConfig } from '@rsbuild/core'
import { pluginReact } from '@rsbuild/plugin-react'
import { withZephyr } from 'zephyr-rsbuild-plugin'

export default defineConfig({
  server: { port: 3003 },
  dev: { assetPrefix: true },
  output: { assetPrefix: 'auto' },
  html: { title: 'Mausritter builder' },
  plugins: [
    pluginReact(),
    pluginModuleFederation({
      name: 'mausritter',
      filename: 'remoteEntry.js',
      exposes: { './Builder': './src/Builder.tsx' },
      remotes: { ui: 'ui@http://localhost:3004/remoteEntry.js' },
      shared: {
        react: { singleton: true },
        'react-dom': { singleton: true },
        '@forge/contract': { singleton: true, requiredVersion: false },
      },
      shareStrategy: 'loaded-first',
      dts: false,
    }),
    withZephyr(),
  ],
})
