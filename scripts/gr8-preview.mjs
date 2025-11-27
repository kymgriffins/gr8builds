#!/usr/bin/env node

import { spawn } from 'node:child_process'

const [, , ...sections] = process.argv

if (sections.length === 0) {
  console.error('Please provide at least one section name, e.g. yarn gr8:preview hero product-hub')
  process.exit(1)
}

const env = {
  ...process.env,
  NEXT_PUBLIC_GR8_PREVIEW_SECTIONS: sections.join(',')
}

const child = spawn('next', ['dev'], {
  stdio: 'inherit',
  env
})

child.on('exit', code => {
  process.exit(code ?? 0)
})

