import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'fs'
import path from 'path'

// Console override store (live panel) — survives restarts / port changes.
const EDITS_FILE = path.resolve(process.cwd(), 'monologue', 'console-edits.json')
// The master script — console saves are patched back into this so the PDF / audio / talking-points pick them up.
const MD_FILE = path.resolve(process.cwd(), 'monologue', 'AuditForge_brief_monologue.md')

// Replace ONE deck section's body in the master .md (located by its `##` heading),
// leaving every other section, the cover notes, and the `---` separators untouched.
function patchMaster(deckIndex: number, text: string): boolean {
  if (!fs.existsSync(MD_FILE)) return false
  const lines = fs.readFileSync(MD_FILE, 'utf8').split(/\r?\n/)
  const heads: { line: number; special: boolean }[] = []
  for (let i = 0; i < lines.length; i++) {
    const m = lines[i].match(/^##\s+(.*)$/)
    if (m) {
      const head = m[1].trim()
      const special = !/^(\d+)\s*-\s*/.test(head) && !/^Demo\s*\d+\s*-\s*/i.test(head)
      heads.push({ line: i, special })
    }
  }
  const deck = heads.filter((h) => !h.special)
  if (deckIndex < 0 || deckIndex >= deck.length) return false
  const h = deck[deckIndex]
  const next = heads.map((x) => x.line).find((L) => L > h.line)
  const end = next == null ? lines.length : next
  const seps = lines.slice(h.line + 1, end).filter((l) => /^---\s*$/.test(l)) // usually [] (only Thank-You has one)
  const body = String(text).split('\n')
  while (body.length && !body[0].trim()) body.shift()
  while (body.length && !body[body.length - 1].trim()) body.pop()
  let repl: string[] = [''].concat(body, [''])
  for (const s of seps) repl = repl.concat([s, ''])
  const out = lines.slice(0, h.line + 1).concat(repl, lines.slice(end))
  fs.writeFileSync(MD_FILE, out.join('\n'))
  return true
}

// Dev endpoints so the console can read/write monologue edits to disk.
function monoEditsPlugin(): Plugin {
  return {
    name: 'mono-edits',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const url = (req.url || '').split('?')[0]
        if (url === '/console-edits.json' && req.method === 'GET') {
          res.setHeader('Content-Type', 'application/json')
          try { res.end(fs.existsSync(EDITS_FILE) ? fs.readFileSync(EDITS_FILE) : '{}') } catch { res.end('{}') }
          return
        }
        if (url === '/__save_mono' && req.method === 'POST') {
          let body = ''
          req.on('data', (c: Buffer) => { body += c })
          req.on('end', () => {
            res.setHeader('Content-Type', 'application/json')
            try {
              const data = JSON.parse(body)
              const editsMap = data && data.edits ? data.edits : data
              fs.writeFileSync(EDITS_FILE, JSON.stringify(editsMap))
              let patched = false
              if (data && data.patch && typeof data.patch.index === 'number' && typeof data.patch.text === 'string') {
                patched = patchMaster(data.patch.index, data.patch.text)
              }
              res.end(JSON.stringify({ ok: true, patched }))
            } catch { res.statusCode = 400; res.end('{"ok":false}') }
          })
          return
        }
        next()
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), monoEditsPlugin()],
  // never reload the projector/deck when a save writes into monologue/
  server: { watch: { ignored: ['**/monologue/**'] } },
})
