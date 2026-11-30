// Sinh docs/.vitepress/sidebar.ts và các trang .md còn thiếu từ scripts/trang.mjs.
// KHÔNG ghi đè trang đã có (nội dung đã viết được giữ nguyên).
// Chạy: node scripts/tao-khung.mjs
import { writeFileSync, existsSync, mkdirSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { nhom } from './trang.mjs'

const goc = resolve(dirname(fileURLToPath(import.meta.url)), '..', 'docs')
const yamlList = (k, arr) => (arr && arr.length ? `${k}:\n${arr.map((x) => `  - "${x}"`).join('\n')}\n` : '')

const sidebar = []
let taoMoi = 0
for (const n of nhom) {
  const items = []
  let con = null
  for (const t of n.trang) {
    if (t.nhomCon) {
      con = { text: t.nhomCon, items: [] }
      items.push(con)
      continue
    }
    const link = `/${n.thuMuc}/${t.slug === 'index' ? '' : t.slug}`
    ;(con ? con.items : items).push({ text: t.ten, link })
    const file = resolve(goc, n.thuMuc, `${t.slug}.md`)
    if (existsSync(file)) continue
    mkdirSync(dirname(file), { recursive: true })
    const menu = Array.isArray(t.menu) ? t.menu : t.menu ? [t.menu] : []
    const fm =
      `---\ntitle: "${t.ten}"\n` +
      yamlList('menu', menu) +
      yamlList('routes', t.routes) +
      (t.pro ? 'pro: true\n' : '') +
      'trangThai: khung\n---\n'
    const muc = (t.muc || []).map(([id, ten]) => `\n## ${ten} {#${id}}\n\n_Đang viết._\n`).join('')
    const body =
      `\n# ${t.ten}\n\n` +
      (menu.length ? '<MoMenu />\n\n' : '') +
      `::: info Bản nháp\nTrang này đang được viết. ${t.mota || ''}\n:::\n` +
      muc
    writeFileSync(file, fm + body, 'utf8')
    taoMoi++
  }
  sidebar.push({ text: n.ten, collapsed: n.thuMuc !== 'bat-dau', items })
}
writeFileSync(
  resolve(goc, '.vitepress', 'sidebar.ts'),
  "// TỰ SINH bởi scripts/tao-khung.mjs từ scripts/trang.mjs. Đừng sửa tay.\nimport type { DefaultTheme } from 'vitepress'\n\nexport const sidebar: DefaultTheme.Sidebar = " +
    JSON.stringify(sidebar, null, 2) +
    '\n',
  'utf8'
)
console.log(`Đã sinh sidebar.ts; tạo mới ${taoMoi} trang.`)
