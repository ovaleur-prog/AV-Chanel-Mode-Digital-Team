// Contrôle indicatif du build : ne remplace ni une revue humaine ni une autorisation de publication.
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { extname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const dist = fileURLToPath(new URL('../dist/', import.meta.url))
const forbiddenFiles = [/\.map$/, /\.pptx?$/i, /\.msg$/i, /\.eml$/i, /\.md$/i, /\.env/]
const forbiddenText = [
  /sharepoint/i, /onepoint365/i, /\bAccor\b/, /\bFDJ\b/, /\bBNPP\b/, /C2 - Restreint/i,
  /\/Users\//, /Notes orales locales/, /Thèse : passer/, /\b\d+\s?SP\b/, /RACI/,
]

const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]))
let errors = 0
for (const file of walk(dist)) {
  const rel = file.slice(dist.length)
  if (forbiddenFiles.some((r) => r.test(rel))) {
    console.error(`✗ Fichier interdit : ${rel}`)
    errors++
  }
  if (['.js', '.html', '.css', '.json', '.txt', '.svg'].includes(extname(file))) {
    const text = readFileSync(file, 'utf8')
    for (const r of forbiddenText) {
      if (r.test(text)) {
        console.error(`✗ Motif ${r} trouvé dans ${rel}`)
        errors++
      }
    }
  }
}
if (errors) {
  console.error(`${errors} problème(s) détecté(s) dans dist/.`)
  process.exit(1)
}
console.log('✓ dist/ : aucun motif sensible détecté (contrôle indicatif, revue humaine requise).')
