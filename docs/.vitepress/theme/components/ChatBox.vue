<script setup lang="ts">
// Trợ lý hỏi đáp TL GPP – bản KHÔNG dùng AI.
// Tìm trong dữ liệu sinh từ các trang hướng dẫn (hoidap.data.ts), không dấu, chạy trên trình duyệt.
// Gợi ý theo màn hình: ?route=/apply/exportUpdateAdd  hoặc phần mềm gửi
//   window.postMessage({ type: 'tlgpp-route', route: '/declare/product' }, '*')
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRouter, withBase } from 'vitepress'
import MiniSearch from 'minisearch'
import { data as hoiDap } from '../../hoidap.data'
import { data as helpMap } from '../../helpmap.data'
import { timTrang } from '../../helpmap'

type HoiDap = (typeof hoiDap)[number]
// nhan: chữ hiện trên nút gợi ý thay cho tiêu đề bài (dùng ở câu hỏi rẽ nhánh)
type GoiY = HoiDap & { nhan?: string }
type TinNhan = { ai: 'ban' | 'tro-ly'; html?: string; text?: string; goiY?: GoiY[]; link?: string; tenLink?: string }

// Số hỗ trợ mặc định. Phần mềm TL GPP truyền số hỗ trợ của đơn vị qua ?hotline=... hoặc postMessage (trường hotline),
// có thể nhiều số cách nhau bằng "-", "," hoặc "/" (vd "0816.243.999 - 0812.480.999").
const HOTLINE_MAC_DINH = '08.1800.3233'
type SoHoTro = { hien: string; tel: string }
function tachSo(s: string): SoHoTro[] {
  const sach = String(s || '').replace(/[^0-9.+ ,/-]/g, '').slice(0, 80) // chỉ giữ số và dấu ngăn cách
  return sach
    .split(/\s[-–]\s|[,/]/)
    .map((x) => x.trim())
    .map((x) => ({ hien: x, tel: x.replace(/[^0-9+]/g, '') }))
    .filter((x) => x.tel.length >= 8 && x.tel.length <= 13)
    .slice(0, 3)
}
const soHoTro = ref<SoHoTro[]>(tachSo(HOTLINE_MAC_DINH))
function datHotline(s: string) {
  const ds = tachSo(s)
  if (ds.length) soHoTro.value = ds
}
function htmlHotline() {
  return soHoTro.value.map((x) => `<a href="tel:${x.tel}"><b>${x.hien}</b></a>`).join(' hoặc ')
}

// trongSite: chatbox nổi ngay trong site hướng dẫn (không phải trang /chat.html riêng)
//   trang: địa chỉ trang hướng dẫn đang xem (vd /nhap-hang/nhap-ton-dau-ky.html) để gợi ý theo trang
// mo: khung nổi trên site đang mở (Layout truyền vào) → vừa mở thì cuộn xuống gợi ý mới nhất
const props = defineProps<{ trongSite?: boolean; trang?: string; mo?: boolean }>()
const emit = defineEmits<{ (e: 'dong'): void; (e: 'di'): void }>()
const router = useRouter()

function boDau(s: string) {
  return s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
}

// Từ quá phổ biến, bỏ khi tìm để kết quả sát hơn
const TU_BO = new Set(['the', 'nao', 'lam', 'sao', 'o', 'dau', 'cach', 'khi', 'thi', 'co', 'duoc', 'khong', 'cho', 'toi', 'minh', 'em', 'anh', 'chi', 'gi', 'la', 'va', 'de', 'cua', 'mot', 'nhu', 'bang', 'tren', 'vao', 'ra', 'muon', 'can', 'phai', 'hay', 'nhe', 'a', 'oi', 'giup'])

// Khóa GIỮ DẤU của một từ, để phân biệt "nhanh" (nhanh chóng) với "nhánh" (chi nhánh), "nhập" với "nháp".
// Dấu thanh được tách ra ghi thành số ở đầu, nên "hoá" và "hóa" (đặt dấu kiểu cũ/mới) vẫn là một từ.
// Giữ nguyên ă â ê ô ơ ư đ. Bắt đầu bằng "~" để không lẫn với từ không dấu.
const THANH: Record<string, string> = { '̀': '2', '́': '1', '̃': '4', '̉': '3', '̣': '5' }
function khoaDau(s: string) {
  let t = ''
  const x = s.normalize('NFD').replace(/[̣̀́̃̉]/g, (m) => {
    t = THANH[m]
    return ''
  })
  return '~' + t + x.normalize('NFC')
}
const thuong = (s: string) => s.normalize('NFC').toLowerCase()

// Mỗi từ trong bài được lưu 2 dạng: không dấu (cho khách gõ không dấu) và giữ dấu (cho khách gõ có dấu).
const search = new MiniSearch<HoiDap>({
  idField: 'id',
  fields: ['q', 'khac', 'trang', 'aText'],
  storeFields: ['id'],
  processTerm: (t) => {
    const l = thuong(t)
    const d = boDau(l)
    return !d || TU_BO.has(d) ? null : [d, khoaDau(l)]
  },
  // từ giữ dấu: tìm đúng từ (không cho sai chữ, kẻo "nhanh" lại khớp "nhánh"); từ không dấu: cho gõ sai 1 chữ
  searchOptions: { boost: { q: 3, khac: 3, trang: 1.5, aText: 1 }, fuzzy: (t: string) => (t[0] === '~' ? false : 0.2), prefix: true }
})
const byId = new Map<string, HoiDap>()
// Chữ không dấu của tiêu đề và thân bài, để cộng điểm khi có đúng CỤM 2 từ khách gõ (vd "nhap hang")
const chuBai = new Map<string, { tieuDe: string; than: string }>()
const chuoiKhongDau = (s: string) => ' ' + boDau(s).replace(/[^a-z0-9]+/g, ' ') + ' '
search.addAll(
  hoiDap.map((x) => {
    byId.set(x.id, x)
    const aText = x.a.replace(/<[^>]+>/g, ' ')
    chuBai.set(x.id, { tieuDe: chuoiKhongDau([x.q, x.khac, x.trang].join(' · ')), than: chuoiKhongDau(aText) })
    return { ...x, aText } as any
  })
)

// Tìm bài: khách gõ có dấu thì so từ có dấu, không dấu thì so không dấu.
// Bài có ĐỦ các từ đứng trước, bài chỉ có một phần đứng sau. Bài có đúng cụm từ khách gõ được cộng điểm.
function timBaiTheoCau(q: string, p: string) {
  const tu = boDau(q)
    .split(/[^a-z0-9]+/)
    .filter((t) => t && !TU_BO.has(t))
  const cum: string[] = []
  for (let i = 0; i < tu.length - 1; i++) cum.push(' ' + tu[i] + ' ' + tu[i + 1] + ' ')
  const coDau = thuong(q) !== boDau(q)
  const processTerm = (t: string) => {
    const l = thuong(t)
    const d = boDau(l)
    if (!d || TU_BO.has(d)) return null
    return coDau ? khoaDau(l) : d
  }
  const boostDocument = (id: any) => {
    const x = byId.get(String(id))
    if (!x) return 1
    let b = x.loai === 'hoi' ? 1.3 : x.loai === 'loi' ? 1.1 : 1
    if (p && x.url.split('#')[0] === p) b *= 1.4
    const c = chuBai.get(x.id)
    if (c) for (const k of cum) b *= c.tieuDe.includes(k) ? 3 : c.than.includes(k) ? 1.5 : 1
    return b
  }
  const du = search.search(q, { processTerm, boostDocument, combineWith: 'AND' })
  const motPhan = search.search(q, { processTerm, boostDocument, combineWith: 'OR' })
  const da = new Set(du.map((r) => r.id))
  return [...du, ...motPhan.filter((r) => !da.has(r.id))]
}

const route = ref('')
const tinNhan = ref<TinNhan[]>([])
const nhap = ref('')
const khungTin = ref<HTMLElement | null>(null)
const oNhap = ref<HTMLInputElement | null>(null)

const trangHienTai = computed(() => {
  if (props.trang) return props.trang.replace(/[?#].*$/, '')
  if (!route.value) return ''
  const u = timTrang(helpMap, route.value)
  return u ? u.split('#')[0] : ''
})

const tenManHinh = computed(() => {
  const t = hoiDap.find((x) => x.loai === 'trang' && x.url === trangHienTai.value)
  return t ? t.trang : ''
})

// GỢI Ý ƯU TIÊN THEO MÀN: đưa lên đầu danh sách gợi ý khi khách đang ở màn đó
// (khóa = trang hướng dẫn của màn; url có #mục thì lấy đúng mục)
const GOI_Y_HDDT = [
  { nhan: '⚡ Nhập nhanh từ hóa đơn điện tử (file XML)', url: '/nhap-hang/nhap-tu-hddt.html' },
  { nhan: '📄 Nhập từ hóa đơn PDF (Bản PRO)', url: '/nhap-hang/nhap-tu-hddt.html#pdf' }
]
const GOI_Y_KHONG_DQG = [{ nhan: '❓ Sản phẩm không có trên Dược quốc gia thì sao?', url: '/hoi-dap/#khong-co-tren-dqg' }]
const GOI_Y_DAU: Record<string, { nhan: string; url: string }[]> = {
  '/nhap-hang/lap-phieu-nhap.html': GOI_Y_HDDT,
  '/nhap-hang/danh-sach-phieu-nhap.html': GOI_Y_HDDT,
  '/nhap-hang/nhap-tu-hddt.html': [{ nhan: '📄 Nhập từ hóa đơn PDF (Bản PRO)', url: '/nhap-hang/nhap-tu-hddt.html#pdf' }],
  '/khai-bao/danh-muc-san-pham.html': GOI_Y_KHONG_DQG,
  '/khai-bao/them-sua-hang-hoa.html': GOI_Y_KHONG_DQG,
  '/khai-bao/thu-vien-thuoc.html': GOI_Y_KHONG_DQG
}
function timBai(url: string) {
  return hoiDap.find((h) => h.loai === 'trang' && h.url === url) || hoiDap.find((h) => (h.loai === 'muc' || h.loai === 'hoi') && h.url === url)
}
function goiYTheoMan(): GoiY[] {
  const p = trangHienTai.value
  if (p) {
    const dau = (GOI_Y_DAU[p] || [])
      .map((l) => {
        const x = timBai(l.url)
        return x ? { ...x, nhan: l.nhan } : null
      })
      .filter(Boolean) as GoiY[]
    const cuaTrang = hoiDap.filter((x) => x.url.split('#')[0] === p)
    const muc = cuaTrang.filter((x) => x.loai === 'muc' && !dau.some((d) => d.url === x.url)).slice(0, Math.max(2, 4 - dau.length))
    const loi = cuaTrang.filter((x) => x.loai === 'loi').slice(0, 2)
    const kq = [...dau, ...muc, ...loi]
    if (kq.length) return kq
  }
  return hoiDap.filter((x) => x.loai === 'hoi').slice(0, 6)
}

// Mỗi lần khung chat được bật lên thì cuộn xuống dưới cùng để thấy gợi ý mới nhất:
//   - nhúng trong phần mềm (iframe): theo tin 'tlgpp-route' phần mềm gửi khi bật khung (xem nhanTin)
//   - khung nổi trên site HDSD: theo prop "mo" Layout truyền vào
function cuon() {
  nextTick(() => {
    const el = khungTin.value
    if (el && el.clientHeight > 0) el.scrollTop = el.scrollHeight
  })
}

// Bản giao diện mới: lời chào luôn có 2 gợi ý đầu, mở mục của trang "Có gì mới"
const GOI_Y_BAN_MOI = [
  { nhan: '🆕 Bản này có thay đổi gì?', url: '/bat-dau/co-gi-moi.html#thay-doi' },
  { nhan: '✨ Bản này có chức năng gì mới?', url: '/bat-dau/co-gi-moi.html#chuc-nang-moi' }
]
function goiYBanMoi(): GoiY[] {
  return GOI_Y_BAN_MOI.map((l) => {
    const x = timBai(l.url)
    return x ? { ...x, nhan: l.nhan } : null
  }).filter(Boolean) as GoiY[]
}
function loiChao() {
  const ten = tenManHinh.value
  tinNhan.value.push({
    ai: 'tro-ly',
    html: ten
      ? `<p>Chào anh/chị 👋 Anh/chị đang ở màn <b>${ten}</b>. Có thể hỏi em, hoặc bấm một câu gợi ý:</p>`
      : '<p>Chào anh/chị 👋 Em là Trợ lý The Light, hướng dẫn dùng phần mềm TL GPP. Gõ câu hỏi (có dấu hay không dấu đều được), hoặc bấm một câu gợi ý:</p>',
    goiY: [...goiYBanMoi(), ...goiYTheoMan()]
  })
  cuon()
}

function traLoi(x: HoiDap, cauHoi?: string) {
  tinNhan.value.push({ ai: 'ban', text: cauHoi || x.q })
  const tieuDe = x.loai === 'loi' ? `<p class="cb-tieu-de">⚠️ ${x.q}</p>` : x.loai === 'hoi' ? '' : `<p class="cb-tieu-de">${x.q}</p>`
  tinNhan.value.push({ ai: 'tro-ly', html: tieuDe + x.a, link: x.url, tenLink: x.trang })
  cuon()
}

// CÂU HỎI RẼ NHÁNH: câu hỏi chung chung (vd "nhập hàng") thì hỏi lại khách muốn làm gì,
// đưa các lựa chọn lên đầu thay vì đoán một bài.
//   tu: các từ (không dấu) được phép có trong câu; phai: từ bắt buộc phải có.
//   Câu khách gõ (bỏ từ phổ biến) chỉ gồm các từ trong "tu" thì khớp. Gõ cụ thể hơn (vd "nhập hàng XML") thì tìm như bình thường.
type LuaChon = { nhan: string; url: string }
const RE_NHANH: { tu: string[]; phai: string[]; hoi: string; lua: LuaChon[] }[] = [
  {
    // "nhập hàng thế nào cho nhanh", "cách nhập hàng nhanh nhất"…
    tu: ['nhap', 'hang', 'kho', 'thuoc', 'phieu', 'nhanh', 'hon', 'nhat', 'huong', 'dan', 'su', 'dung'],
    phai: ['nhap', 'nhanh'],
    hoi:
      '<p>Các cách nhập hàng nhanh:</p><ul>' +
      '<li><b>Nhà cung cấp gửi hóa đơn điện tử (file XML)</b>: ở màn Nhập hàng bấm <b>Nhập từ HĐĐT</b>, phần mềm tự điền cả phiếu, chỉ cần ghép sản phẩm.</li>' +
      '<li><b>Chỉ có file PDF hóa đơn</b>: cũng trong hộp đó, bấm <b>Chọn hóa đơn PDF</b> (Bản PRO).</li>' +
      '<li><b>Không có hóa đơn điện tử</b>: lập phiếu nhập, bấm <kbd>F3</kbd> tìm thuốc hoặc quét mã vạch, <kbd>Enter</kbd> để sang ô tiếp theo, <kbd>F6</kbd> để lưu.</li>' +
      '</ul><p>Bấm một lựa chọn bên dưới:</p>',
    lua: [
      { nhan: '⚡ Nhập từ hóa đơn điện tử (file XML)', url: '/nhap-hang/nhap-tu-hddt.html' },
      { nhan: '📄 Nhập từ hóa đơn PDF (Bản PRO)', url: '/nhap-hang/nhap-tu-hddt.html#pdf' },
      { nhan: 'Không có hóa đơn: lập phiếu nhập, thêm hàng nhanh', url: '/nhap-hang/lap-phieu-nhap.html#_2-them-hang-vao-phieu' }
    ]
  },
  {
    tu: ['nhap', 'hang', 'kho', 'thuoc', 'huong', 'dan', 'hd', 'hdsd', 'su', 'dung'],
    phai: ['nhap'],
    hoi:
      '<p>Anh/chị muốn nhập hàng trong trường hợp nào?</p><ul>' +
      '<li><b>Nhập tồn khi bắt đầu dùng phần mềm</b>: hàng đã có sẵn trên kệ → <b>Nhập tồn đầu kỳ</b>.</li>' +
      '<li><b>Nhập hàng mua từ nhà cung cấp</b>: nhập <b>thủ công</b> từng thuốc, hoặc nhập nhanh <b>từ file XML</b> hóa đơn điện tử.</li>' +
      '</ul><p>Bấm một lựa chọn bên dưới:</p>',
    lua: [
      { nhan: 'Nhập tồn khi bắt đầu dùng phần mềm (Nhập tồn đầu kỳ)', url: '/nhap-hang/nhap-ton-dau-ky.html' },
      { nhan: 'Nhập hàng từ nhà cung cấp: nhập thủ công', url: '/nhap-hang/lap-phieu-nhap.html' },
      { nhan: 'Nhập hàng từ nhà cung cấp: từ file XML, PDF hóa đơn điện tử', url: '/nhap-hang/nhap-tu-hddt.html' }
    ]
  },
  {
    tu: ['ban', 'hang', 'thuoc', 'huong', 'dan', 'hd', 'hdsd', 'su', 'dung', 'cach', 'lam', 'sao', 'nao', 'the', 'nhanh', 'hon', 'nhat'],
    phai: ['ban'],
    hoi:
      '<p>Anh/chị muốn bán hàng theo cách nào?</p><ul>' +
      '<li><b>Bán lẻ thông thường</b>: khách mua tự do → <b>Lập hóa đơn bán hàng</b> (tìm thuốc, nhập số lượng, thu tiền).</li>' +
      '<li><b>Bán thuốc theo đơn</b>: khách mang <b>đơn thuốc giấy</b> của bác sĩ, hoặc có <b>mã đơn thuốc quốc gia</b> để lấy đơn về tự động.</li>' +
      '<li><b>Bán theo đơn mẫu</b>: chọn đơn thuốc mẫu nhà thuốc đã soạn sẵn để đưa nhanh cả đơn vào hóa đơn.</li>' +
      '<li><b>Bán theo đơn phòng khám</b>: lấy đơn bác sĩ phòng khám liên kết đã kê và gửi sang.</li>' +
      '</ul><p>Bấm một lựa chọn bên dưới:</p>',
    lua: [
      { nhan: 'Bán lẻ thông thường (Lập hóa đơn bán hàng)', url: '/ban-hang/lap-hoa-don.html' },
      { nhan: 'Bán thuốc theo đơn (đơn giấy, đơn thuốc quốc gia)', url: '/ban-hang/ban-theo-don.html' },
      { nhan: 'Bán theo đơn mẫu của nhà thuốc', url: '/ban-hang/don-mau-doi-diem-phong-kham.html#don-mau' },
      { nhan: 'Bán theo đơn phòng khám gửi sang', url: '/ban-hang/don-mau-doi-diem-phong-kham.html#don-phong-kham' }
    ]
  }
]
function timReNhanh(q: string) {
  const tu = boDau(q)
    .split(/[^a-z0-9]+/)
    .filter((t) => t && !TU_BO.has(t))
  if (!tu.length) return null
  return (
    RE_NHANH.find((r) => r.phai.every((p) => tu.includes(p)) && tu.every((t) => r.tu.includes(t))) || null
  )
}

function gui() {
  const q = nhap.value.trim()
  if (!q) return
  nhap.value = ''
  const rn = timReNhanh(q)
  if (rn) {
    const goiY = rn.lua
      .map((l) => {
        // url có #mục thì lấy đúng mục đó; url trang thì lấy phần "Dùng để làm gì"
        const x = timBai(l.url)
        return x ? { ...x, nhan: l.nhan } : null
      })
      .filter(Boolean) as GoiY[]
    tinNhan.value.push({ ai: 'ban', text: q })
    tinNhan.value.push({ ai: 'tro-ly', html: rn.hoi, goiY })
    cuon()
    return
  }
  const kq = timBaiTheoCau(q, trangHienTai.value)
  if (!kq.length) {
    tinNhan.value.push({ ai: 'ban', text: q })
    tinNhan.value.push({
      ai: 'tro-ly',
      html: `<p>Em chưa tìm thấy hướng dẫn cho câu này 😥. Anh/chị thử gõ ngắn hơn (vd "nhập tồn đầu kỳ", "khách nợ"), hoặc gọi hỗ trợ ${htmlHotline()}.</p>`,
      goiY: goiYTheoMan().slice(0, 3)
    })
    cuon()
    return
  }
  const dau = byId.get(String(kq[0].id))!
  traLoi(dau, q)
  const khac = kq
    .slice(1)
    .map((r) => byId.get(String(r.id))!)
    .filter((x) => x && x.url !== dau.url)
    .slice(0, 3)
  if (khac.length) {
    tinNhan.value.push({ ai: 'tro-ly', html: '<p>Có thể anh/chị cũng cần:</p>', goiY: khac })
    cuon()
  }
}

function lamMoi() {
  tinNhan.value = []
  loiChao()
  oNhap.value?.focus()
}

// Link trong câu trả lời: mở trang hướng dẫn đầy đủ ở tab mới
function moLink(e: MouseEvent) {
  const a = (e.target as HTMLElement).closest('a') as HTMLAnchorElement | null
  if (!a) return
  const href = a.getAttribute('href') || ''
  if (href.startsWith('tel:')) return
  e.preventDefault()
  // Link ngoài (video YouTube): mở thẳng tab mới
  if (/^https?:\/\//.test(href)) {
    window.open(href, '_blank', 'noopener')
    return
  }
  if (props.trongSite) {
    router.go(withBase(href))
    emit('di')
    return
  }
  window.open(withBase(href.includes('?') ? href : href.replace(/(#|$)/, '?nhung=0$1')), '_blank', 'noopener')
}

function linkDayDu(u: string) {
  if (props.trongSite) return withBase(u)
  return withBase(u.replace(/(#|$)/, '?nhung=0$1'))
}

function nhanTin(e: MessageEvent) {
  const d = e.data
  if (!d || d.type !== 'tlgpp-route' || typeof d.route !== 'string') return
  if (typeof d.hotline === 'string') datHotline(d.hotline)
  if (d.route !== route.value) {
    const cu = trangHienTai.value
    route.value = d.route
    if (trangHienTai.value && trangHienTai.value !== cu) {
      tinNhan.value.push({ ai: 'tro-ly', html: `<p>Anh/chị vừa chuyển sang màn <b>${tenManHinh.value}</b>. Gợi ý:</p>`, goiY: goiYTheoMan() })
    }
  }
  // Phần mềm gửi tin này mỗi lần bật khung Trợ lý và khi đổi màn: luôn cuộn xuống gợi ý mới nhất.
  // (trang trong iframe không tự biết lúc khung được bật lại, nên dựa vào tin này)
  cuonSauKhiHien()
}
function cuonSauKhiHien() {
  // trình duyệt có thể khôi phục vị trí cuộn cũ ngay sau khi khung hiện lại: cuộn ngay, rồi cuộn lại vài lần ngắn
  const xuong = () => {
    const el = khungTin.value
    if (el) el.scrollTop = el.scrollHeight
  }
  nextTick(() => {
    xuong()
    setTimeout(xuong, 60)
    setTimeout(xuong, 250)
  })
}

onMounted(() => {
  const qs = new URLSearchParams(window.location.search)
  route.value = qs.get('route') || ''
  datHotline(qs.get('hotline') || '')
  window.addEventListener('message', nhanTin)
  loiChao()
})
onBeforeUnmount(() => window.removeEventListener('message', nhanTin))
watch(
  () => props.mo,
  (v) => {
    if (v) cuonSauKhiHien()
  }
)
</script>

<template>
  <div class="cb" :class="{ 'cb--noi': trongSite }">
    <header class="cb-dau">
      <div class="cb-dau__ten">
        <span class="cb-dau__icon">💬</span>
        <div>
          <b>Trợ lý The Light</b>
        </div>
      </div>
      <div class="cb-dau__nut">
        <button class="cb-nut-nho" title="Bắt đầu lại" @click="lamMoi">↻</button>
        <button v-if="trongSite" class="cb-nut-nho" title="Đóng" aria-label="Đóng trợ lý" @click="emit('dong')">✕</button>
      </div>
    </header>

    <div ref="khungTin" class="cb-tin" @click="moLink">
      <div v-for="(m, i) in tinNhan" :key="i" class="cb-dong" :class="m.ai === 'ban' ? 'cb-dong--ban' : 'cb-dong--tl'">
        <div class="cb-bong">
          <template v-if="m.text">{{ m.text }}</template>
          <div v-else v-html="m.html" />
          <a v-if="m.link && trongSite" class="cb-xem" :href="linkDayDu(m.link)" @click.stop.prevent="router.go(linkDayDu(m.link)); emit('di')">Xem hướng dẫn: {{ m.tenLink }} →</a>
          <a v-else-if="m.link" class="cb-xem" :href="linkDayDu(m.link)" target="_blank" rel="noopener" @click.stop>Xem hướng dẫn: {{ m.tenLink }} ↗</a>
          <div v-if="m.goiY && m.goiY.length" class="cb-goi-y">
            <button v-for="g in m.goiY" :key="g.id" class="cb-chip" @click.stop="traLoi(g, g.nhan)">{{ g.loai === 'loi' ? '⚠️ ' : '' }}{{ g.nhan || g.q }}</button>
          </div>
        </div>
      </div>
    </div>

    <form class="cb-nhap" @submit.prevent="gui">
      <input ref="oNhap" v-model="nhap" placeholder="Gõ câu hỏi, vd: nhập tồn đầu kỳ" aria-label="Câu hỏi" />
      <button type="submit" :disabled="!nhap.trim()">Gửi</button>
    </form>
    <div class="cb-chan">
      Cần người hỗ trợ? Gọi
      <template v-for="(x, i) in soHoTro" :key="x.tel"><span v-if="i > 0"> hoặc </span><a :href="'tel:' + x.tel">{{ x.hien }}</a></template>
      <!-- Hotline ngoài giờ cố định; ẩn nếu dòng trên đã là số này (khi không có số của đơn vị) -->
      <div v-if="!soHoTro.some((x) => x.tel === '0818003233')">Hotline ngoài giờ: <a href="tel:0818003233">08.1800.3233</a></div>
    </div>
  </div>
</template>

<style scoped>
.cb {
  --xanh: #2f63ed;
  display: flex;
  flex-direction: column;
  height: 100vh;
  max-height: 100vh;
  font-family: Roboto, 'Segoe UI', Arial, sans-serif;
  font-size: 14px;
  color: #172033;
  background: #f4f6fb;
}
.cb--noi {
  height: 100%;
  max-height: 100%;
}
.cb-dau__nut {
  display: flex;
  gap: 6px;
}
.cb-dau {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 12px;
  background: var(--xanh);
  color: #fff;
}
.cb-dau__ten {
  display: flex;
  gap: 10px;
  align-items: center;
}
.cb-dau__ten small {
  display: block;
  opacity: 0.85;
  font-size: 11px;
}
.cb-dau__icon {
  font-size: 22px;
}
.cb-nut-nho {
  background: rgba(255, 255, 255, 0.18);
  border: 0;
  color: #fff;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  cursor: pointer;
  font-size: 16px;
}
.cb-tin {
  flex: 1;
  overflow-y: auto;
  padding: 12px;
}
.cb-dong {
  display: flex;
  margin-bottom: 10px;
}
.cb-dong--ban {
  justify-content: flex-end;
}
.cb-bong {
  max-width: 88%;
  padding: 8px 11px;
  border-radius: 12px;
  line-height: 1.5;
  background: #fff;
  box-shadow: 0 1px 2px rgba(23, 32, 51, 0.08);
}
.cb-dong--ban .cb-bong {
  background: var(--xanh);
  color: #fff;
  border-bottom-right-radius: 4px;
}
.cb-dong--tl .cb-bong {
  border-bottom-left-radius: 4px;
}
.cb-bong :deep(p) {
  margin: 0 0 6px;
}
.cb-bong :deep(p:last-child) {
  margin-bottom: 0;
}
.cb-bong :deep(ol),
.cb-bong :deep(ul) {
  margin: 4px 0 6px;
  padding-left: 20px;
}
.cb-bong :deep(ol) {
  list-style: decimal;
}
.cb-bong :deep(ul) {
  list-style: disc;
}
.cb-bong :deep(li) {
  margin: 2px 0;
}
.cb-bong :deep(a) {
  color: var(--xanh);
}
.cb-bong :deep(kbd) {
  border: 1px solid #c9d2e3;
  border-bottom-width: 2px;
  border-radius: 4px;
  padding: 0 5px;
  font-size: 12px;
  background: #f4f6fb;
}
.cb-bong :deep(.cb-tieu-de) {
  font-weight: 600;
}
.cb-bong :deep(.cb-con) {
  color: #6b7280;
}
.cb-bong :deep(.the) {
  font-size: 11px;
  padding: 0 6px;
  border-radius: 8px;
  background: #fff3cd;
}
.cb-xem {
  display: inline-block;
  margin-top: 6px;
  font-size: 13px;
  font-weight: 500;
  color: var(--xanh);
  text-decoration: none;
}
.cb-goi-y {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 8px;
}
.cb-chip {
  border: 1px solid #c9d7fb;
  background: #eef3fe;
  color: #1f4fd1;
  border-radius: 14px;
  padding: 4px 10px;
  font-size: 13px;
  cursor: pointer;
  text-align: left;
}
.cb-chip:hover {
  background: #dfe8fd;
}
.cb-nhap {
  display: flex;
  gap: 8px;
  padding: 10px 12px 6px;
  background: #fff;
  border-top: 1px solid #e3e8f2;
}
.cb-nhap input {
  flex: 1;
  border: 1px solid #c9d2e3;
  border-radius: 18px;
  padding: 8px 14px;
  font-size: 14px;
  outline: none;
}
.cb-nhap input:focus {
  border-color: var(--xanh);
}
.cb-nhap button {
  border: 0;
  background: var(--xanh);
  color: #fff;
  border-radius: 18px;
  padding: 0 16px;
  font-weight: 500;
  cursor: pointer;
}
.cb-nhap button:disabled {
  opacity: 0.5;
  cursor: default;
}
.cb-chan {
  background: #fff;
  padding: 0 12px 8px;
  font-size: 12px;
  color: #6b7280;
  text-align: center;
}
.cb-chan a {
  color: var(--xanh);
  font-weight: 600;
}
</style>
