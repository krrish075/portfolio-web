import { readFile, writeFile } from 'node:fs/promises'
import { createServer } from 'vite'
import React from 'react'
import { renderToString } from 'react-dom/server'

const server = await createServer({ server: { middlewareMode: true }, appType: 'custom' })
try {
  const { default: App } = await server.ssrLoadModule('/src/App.jsx')
  const markup = renderToString(React.createElement(App))
  const outputPath = new URL('../dist/index.html', import.meta.url)
  const html = await readFile(outputPath, 'utf8')
  await writeFile(outputPath, html.replace('<div id="root"></div>', `<div id="root">${markup}</div>`))
} finally {
  await server.close()
}
