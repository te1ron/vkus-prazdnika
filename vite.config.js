import { readFileSync } from 'node:fs'
import { defineConfig } from 'vite'
import { viteSingleFile } from 'vite-plugin-singlefile'
import { recipes } from './recipes.js'

function cookbook() {
  const dishes = recipes.map(({ title, servings, ingredients, steps, wish }) => `
    <details>
      <summary>${title}</summary>
      <p>Порций на рецепт: ${servings}</p>
      <ul>${ingredients.map(([name, n, unit = 'г']) => `<li>${name} (${n} ${unit})</li>`).join('')}</ul>
      <ol>${steps.map(([, text]) => `<li>${text}</li>`).join('')}</ol>
      <details><summary>Открыть предсказание</summary>${wish}</details>
    </details>`)
  return '<main class="container"><h1>Новогоднее меню</h1>' + dishes.join('') + '</main>'
}

export default defineConfig({
  plugins: [
    { name: 'printable-recipes', transformIndexHtml: { order: 'pre', handler: html => html.replace('<!--recipes-->', cookbook()).replace('</body>', '<!--\n' + readFileSync('licenses.txt', 'utf8') + '\n-->\n</body>') } },
    viteSingleFile()
  ]
})
