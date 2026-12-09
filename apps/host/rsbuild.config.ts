import { pluginModuleFederation } from '@module-federation/rsbuild-plugin'
import { defineConfig } from '@rsbuild/core'
import { pluginReact } from '@rsbuild/plugin-react'
import { withZephyr } from 'zephyr-rsbuild-plugin'

export default defineConfig({
  server: { port: 3000 },
  html: { title: 'Character Forge' },
  plugins: [
    pluginReact(),
    pluginModuleFederation({
      name: 'host',
      remotes: {
        dnd: 'dnd@http://localhost:3001/remoteEntry.js',
        cosmere: 'cosmere@http://localhost:3002/remoteEntry.js',
        mausritter: 'mausritter@http://localhost:3003/remoteEntry.js',
        ui: 'ui@http://localhost:3004/remoteEntry.js',
      },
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
