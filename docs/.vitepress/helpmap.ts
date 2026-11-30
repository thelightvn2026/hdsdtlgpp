// Dựng bảng: khóa (route phần mềm hoặc mã hộp thoại) → trang hướng dẫn (+ #mục)
// Mỗi trang .md khai báo trong frontmatter:
//   routes:
//     - /declare/product                 → mở đầu trang
//     - /report/reportProfit#lai-lo      → mở tới mục có id "lai-lo"
//     - hop:thong-tin-don-vi             → hộp thoại không có route riêng
export interface HelpPage {
  url: string
  frontmatter: Record<string, any>
}

export function chuanHoaKhoa(k: string): string {
  let s = (k || '').trim()
  if (!s) return ''
  s = s.replace(/[?].*$/, '') // bỏ query
  s = s.replace(/\/:[^/]+\??/g, '') // bỏ tham số kiểu /:id?
  if (s.length > 1) s = s.replace(/\/+$/, '')
  return s.toLowerCase()
}

export function buildHelpMap(pages: HelpPage[]): Record<string, string> {
  const map: Record<string, string> = {}
  for (const p of pages) {
    const routes = p.frontmatter?.routes
    if (!Array.isArray(routes)) continue
    for (const r of routes) {
      const [path, hash] = String(r).split('#')
      const key = chuanHoaKhoa(path)
      if (!key) continue
      if (map[key]) console.warn(`[help-map] Khóa "${key}" bị khai báo 2 lần: ${map[key]} và ${p.url}`)
      map[key] = p.url + (hash ? '#' + hash : '')
    }
  }
  return map
}

// Tìm trang cho route đang mở: thử nguyên route, rồi bỏ dần đoạn cuối (vd /apply/importUpdate/123)
export function timTrang(map: Record<string, string>, route: string): string | null {
  let k = chuanHoaKhoa(route)
  while (k) {
    if (map[k]) return map[k]
    if (k === '/' || !k.includes('/')) break
    const cut = k.lastIndexOf('/')
    k = cut <= 0 ? '' : k.slice(0, cut)
  }
  return null
}
