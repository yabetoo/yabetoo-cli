import { readFileSync } from 'node:fs'
import { defineConfig } from 'tsup'

const { version } = JSON.parse(readFileSync('./package.json', 'utf8'))

export default defineConfig({
  entry: ['src/bin/yabetoo.ts'],
  format: ['esm'],
  target: 'node18',
  clean: true,
  dts: false,
  splitting: false,
  sourcemap: true,
  minify: false,
  shims: true,
  define: {
    __VERSION__: JSON.stringify(version),
  },
  banner: {
    js: '#!/usr/bin/env node',
  },
})
