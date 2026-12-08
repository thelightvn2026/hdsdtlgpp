// Sinh dữ liệu hỏi đáp cho chatbox từ chính các trang hướng dẫn (.md).
// Một nguồn duy nhất: sửa trang hướng dẫn là chatbox tự cập nhật ở lần build sau.
//
// Mỗi mục (HoiDap):
//   - 'hoi'  : câu trong trang Câu hỏi thường gặp (### Câu hỏi {#id})
//   - 'loi'  : một dòng trong bảng "Lỗi hay gặp" (hiện tượng → cách xử lý)
//   - 'muc'  : một mục ## / ### của trang (tóm tắt đoạn đầu)
//   - 'trang': cả trang (phần "Dùng để làm gì")
// Thêm cách hỏi khác cho một trang: frontmatter `hoi:` (danh sách chuỗi).

import { chuanHoaKhoa } from './helpmap'

export interface HoiDap {
  id: string
  loai: 'hoi' | 'loi' | 'muc' | 'trang'
  q: string // câu hỏi / tiêu đề hiển thị
  a: string // câu trả lời (HTML đơn giản)
  url: string // link tới trang / mục
  trang: string // tên trang
  khac: string // cách hỏi khác (để tìm)
  routes: string[] // route phần mềm của trang (để gợi ý theo màn hình)
}

interface Page {
  url: string
  src?: string
  frontmatter: Record<string, any>
}

// Giống slugify của VitePress (@mdit-vue/shared) để id mục khớp với trang thật
export function slugify(str: string): string {
  return str
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[\u0000-\u001f]/g, '')
    .replace(/[\s~`!@#$%^&*()\-_+=[\]{}|\\;:"'“”‘’<>,.?/]+/g, '-')
    .replace(/-{2,}/g, '-')
    .replace(/^-+|-+$/g, '')
    .replace(/^(\d)/, '_$1')
    .toLowerCase()
}

// Link trong .md (/khai-bao/khach-hang#no-dau-ky) → địa chỉ thật (/khai-bao/khach-hang.html#no-dau-ky)
export function toUrl(link: string): string {
  if (!link.startsWith('/')) return link
  const [p, h] = link.split('#')
  let path = p
  if (path !== '/' && !path.endsWith('/') && !path.endsWith('.html')) path += '.html'
  return path + (h ? '#' + h : '')
}

// Markdown một dòng → HTML đơn giản (nội dung do mình viết nên tin cậy)
export function mdInline(s: string): string {
  return s
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_m, t, l) => `<a href="${toUrl(l)}">${t}</a>`)
}

function stripTags(s: string): string {
  return s.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()
}

// Đoạn markdown nhiều dòng → HTML: đoạn văn, danh sách; bỏ ảnh, bảng, khối :::, chú thích
function mdBlock(lines: string[], maxChars = 420): string {
  const out: string[] = []
  let len = 0
  let inList: 'ul' | 'ol' | null = null
  const closeList = () => {
    if (inList) out.push(`</${inList}>`)
    inList = null
  }
  for (const raw of lines) {
    const line = raw.trim()
    if (!line || line.startsWith('<Anh') || line.startsWith('<VideoHD') ||line.startsWith('<MoMenu') || line.startsWith('<!--') || line.startsWith(':::') || line.startsWith('|') || line.startsWith('<span id=')) {
      if (!line) closeList()
      continue
    }
    if (len > maxChars) break
    const ol = line.match(/^\d+\.\s+(.*)$/)
    const ul = line.match(/^[-*]\s+(.*)$/)
    if (ol || ul) {
      const kind = ol ? 'ol' : 'ul'
      if (inList !== kind) {
        closeList()
        out.push(`<${kind}>`)
        inList = kind
      }
      const t = (ol || ul)![1]
      out.push(`<li>${mdInline(t)}</li>`)
      len += t.length
    } else {
      closeList()
      out.push(`<p>${mdInline(line)}</p>`)
      len += line.length
    }
  }
  closeList()
  let html = out.join('')
  if (len > maxChars) html += '<p class="cb-con">…</p>'
  return html
}

function tieuDe(line: string): { text: string; id: string } {
  const m = line.replace(/^#+\s*/, '').match(/^(.*?)\s*\{#([^}]+)\}\s*$/)
  if (m) return { text: m[1].trim(), id: m[2] }
  const text = line.replace(/^#+\s*/, '').trim()
  return { text, id: slugify(text) }
}

// Dòng <VideoHD id="..." tieu-de="..." thoi-luong="..." /> trong trang → link "Xem video" kèm câu trả lời
function videoTrong(lines: string[]): string {
  const ds: string[] = []
  for (const l of lines) {
    const m = l.trim().match(/^<VideoHD\s([^>]*)\/?>/)
    if (!m) continue
    const thuoc = (k: string) => (m[1].match(new RegExp(k + '="([^"]*)"')) || [])[1] || ''
    const id = thuoc('id')
    if (!/^[\w-]{6,20}$/.test(id)) continue
    const tg = thuoc('thoi-luong')
    ds.push(`<p class="cb-video">🎬 <a href="https://youtu.be/${id}">Xem video: ${thuoc('tieu-de')}${tg ? ' (' + tg + ')' : ''}</a></p>`)
  }
  return ds.join('')
}

export function buildHoiDap(pages: Page[]): HoiDap[] {
  const list: HoiDap[] = []
  for (const p of pages) {
    if (!p.src || p.url === '/' || p.url.startsWith('/tro-giup') || p.url.startsWith('/chat')) continue
    const fm = p.frontmatter || {}
    const pageUrl = toUrl(p.url.replace(/\.html$/, '') || '/')
    const tenTrang = String(fm.title || '')
    const routes = (Array.isArray(fm.routes) ? fm.routes : []).map((r: string) => chuanHoaKhoa(String(r).split('#')[0])).filter(Boolean)
    const khacTrang = (Array.isArray(fm.hoi) ? fm.hoi : []).join(' · ')
    const body = p.src.replace(/^---[\s\S]*?\n---\n/, '')
    const lines = body.split(/\r?\n/)
    const laTrangHoiDap = p.url.startsWith('/hoi-dap')
    const videoCuaTrang = lines.filter((l) => /^<VideoHD\s/.test(l.trim()))
    const videoTrang = new Set(videoCuaTrang.map((l) => (l.match(/id="([^"]*)"/) || [])[1])).size === 1 ? videoTrong(videoCuaTrang.slice(0, 1)) : ''

    // Chia theo tiêu đề ## / ###
    type Sec = { level: number; text: string; id: string; lines: string[] }
    const secs: Sec[] = []
    let cur: Sec = { level: 1, text: tenTrang, id: '', lines: [] }
    for (const line of lines) {
      const h = line.match(/^(#{1,3})\s/)
      if (h) {
        secs.push(cur)
        const t = tieuDe(line)
        cur = { level: h[1].length, text: t.text, id: t.id, lines: [] }
      } else cur.lines.push(line)
    }
    secs.push(cur)

    for (const s of secs) {
      if (laTrangHoiDap) {
        if (s.level === 3) {
          list.push({ id: 'hoi-' + s.id, loai: 'hoi', q: s.text, a: mdBlock(s.lines, 900) + videoTrong(s.lines), url: pageUrl + '#' + s.id, trang: tenTrang, khac: '', routes: [] })
        }
        continue
      }
      if (s.level === 1) continue
      if (/^lỗi hay gặp$/i.test(s.text)) {
        for (const row of s.lines) {
          const cells = row.split('|').map((c) => c.trim())
          // | hiện tượng | cách xử lý |
          if (cells.length < 4 || !cells[1] || /^-+$/.test(cells[1]) || cells[1] === 'Hiện tượng') continue
          list.push({
            id: 'loi-' + slugify(p.url + '-' + cells[1]).slice(0, 80),
            loai: 'loi',
            q: stripTags(mdInline(cells[1])),
            a: `<p>${mdInline(cells[2])}</p>` + videoTrang,
            url: pageUrl,
            trang: tenTrang,
            khac: '',
            routes,
          })
        }
        continue
      }
      if (/^(phím tắt|dùng để làm gì)$/i.test(s.text)) {
        if (/dùng để làm gì/i.test(s.text)) {
          list.push({ id: 'trang-' + slugify(p.url), loai: 'trang', q: tenTrang, a: mdBlock(s.lines) + videoTrong(lines), url: pageUrl, trang: tenTrang, khac: khacTrang, routes })
        }
        continue
      }
      // Trang "Có gì mới": Trợ lý hiện đủ danh sách, không cắt ngắn
      // Mục (và dòng "Lỗi hay gặp") không có video riêng: dùng video của trang nếu trang chỉ có một video (vd hỏi "nhập hóa đơn PDF" vẫn có link video)
      const a = mdBlock(s.lines, pageUrl.startsWith('/bat-dau/co-gi-moi') ? 4000 : 420) + (videoTrong(s.lines) || videoTrang)
      if (!stripTags(a)) continue
      // Mục kiểu "1. Khách hàng", "Bước 2: Ghép sản phẩm" → ghi kèm tên trang cho dễ hiểu
      const goc = s.text.replace(/^(\d+\.\s*|Bước\s*\d+\s*:\s*)/i, '')
      const q = goc !== s.text || goc.length < 12 ? `${tenTrang}: ${goc}` : s.text
      list.push({ id: 'muc-' + slugify(p.url) + '-' + s.id, loai: 'muc', q, a, url: pageUrl + '#' + s.id, trang: tenTrang, khac: khacTrang, routes })
    }

    // Trang không có mục "Dùng để làm gì": dùng đoạn đầu trang
    if (!laTrangHoiDap && !list.some((x) => x.loai === 'trang' && x.url === pageUrl)) {
      const dau = secs[0]?.lines.filter((l) => !l.startsWith('#')) || []
      const a = mdBlock(dau) + videoTrong(lines)
      if (stripTags(a)) list.push({ id: 'trang-' + slugify(p.url), loai: 'trang', q: tenTrang, a, url: pageUrl, trang: tenTrang, khac: khacTrang, routes })
    }
  }
  return list
}
