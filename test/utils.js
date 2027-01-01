import tailwindcss from '@tailwindcss/postcss'
import postcss from 'postcss'
import minify from '@csstools/postcss-minify'
import { join } from 'path'

const TAILWIND_BASE = '@import "tailwindcss" source(none);'
const PLUGIN_IMPORT = `@import "${join(process.cwd(), 'src/index.css')}";`

export function generatePluginCSS (candidates) {
  const source = `@source inline("${candidates.join(' ')}");`

  return postcss([
    tailwindcss(),
    minify()
  ])
    .process(`${TAILWIND_BASE}\n${PLUGIN_IMPORT}\n${source}`, {
      from: join(process.cwd(), 'test/index.test.js')
    })
    .then(result => result.css)
}
