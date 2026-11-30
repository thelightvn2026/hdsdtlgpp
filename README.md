# Hướng dẫn sử dụng TL GPP (VitePress)

Site tĩnh hướng dẫn sử dụng phần mềm quản lý nhà thuốc TL GPP. Kho riêng, tách khỏi kho giao diện `WEB_PHARMACY_NT`.

## Chạy trên máy

```powershell
npm install
npm run dev        # http://localhost:5173 (sửa nội dung là thấy ngay)
npm run build      # ra docs/.vitepress/dist
npm run preview    # xem bản build ở http://localhost:4173
```

Cần Node 18 trở lên.

## Cấu trúc

```
docs/
  index.md                trang chủ
  tro-giup.md             trang trung chuyển cho nút "Hướng dẫn" trong phần mềm
  bat-dau/ khai-bao/ nhap-hang/ ban-hang/ kho/ thu-chi/
  bao-cao/ so-gpp/ thue-hkd/ tien-ich/ don-online/ hoi-dap/
  public/anh/<nhóm>/      ảnh chụp màn hình (.jpg, chụp 1568×772)
  public/web.config       cấu hình IIS (đi kèm bản build)
  .vitepress/
    config.mts            cấu hình (tiếng Việt, tìm kiếm không dấu)
    sidebar.ts            TỰ SINH từ scripts/trang.mjs
    helpmap.ts            dựng bảng route phần mềm → trang hướng dẫn
    theme/                giao diện: chế độ nhúng, khung ảnh, hộp "Mở màn hình"
scripts/
  trang.mjs               DÀN Ý: danh sách trang, đường menu, route
  tao-khung.mjs           sinh sidebar.ts + trang khung còn thiếu (không ghi đè trang đã viết)
```

### Thêm hoặc đổi một trang

1. Sửa `scripts/trang.mjs`.
2. Chạy `node scripts/tao-khung.mjs`. Lệnh này sinh lại mục lục trái và tạo file `.md` khung cho trang mới.
3. Viết nội dung vào file `.md`. Mẫu mỗi trang: **Dùng để làm gì → Các bước thao tác (kèm ảnh) → Phím tắt → Lỗi hay gặp**.

### Frontmatter của một trang

```yaml
---
title: "Danh mục sản phẩm"
menu:                       # đường menu, hiện ở hộp "Mở màn hình" (<MoMenu />)
  - "Khai báo → Hàng hóa → Sản phẩm"
routes:                     # màn hình nào trong phần mềm mở tới trang này
  - "/declare/product"              # route trong src/router.js
  - "/report/reportProfit#lai-lo"   # mở thẳng tới mục có id "lai-lo"
  - "hop:them-sua-hang-hoa"         # hộp thoại không có route riêng
pro: true                   # nhãn "Bản PRO"
dqg: true                   # nhãn "Tài khoản liên thông DQG"
---
```

- Mục con cần id cố định: `## Lãi lỗ {#lai-lo}`. **Không đổi id** khi phần mềm đã gọi tới.
- Ảnh: `<Anh src="/anh/khai-bao/danh-muc-san-pham-01.jpg" alt="Mô tả" />`. Chưa có file ảnh thì hiện khung "Ảnh chờ chụp".
- Chỗ cần kiểm tra lại trên phần mềm thật: ghi `<!-- KIỂM TRA: ... -->`.

## Chatbox (trợ lý hỏi đáp, không dùng AI)

- Trang: `/chat.html` (khung gọn ~380×560 để nhúng vào góc phần mềm). Nút "Trợ lý The Light" trên thanh menu (mở khung chat nổi) của site.
- **Dữ liệu lấy từ chính các trang hướng dẫn**, sinh lúc build (`docs/.vitepress/hoidap.ts`):
  câu trong Câu hỏi thường gặp (`### ... {#id}`), từng dòng bảng **Lỗi hay gặp**, các mục `##`/`###`, đoạn "Dùng để làm gì".
  Bản build có thêm `hoi-dap.json` (dùng lại được cho chatbox AI sau này).
- Tìm kiếm không dấu (MiniSearch) chạy trên trình duyệt, không cần máy chủ.
- Thêm cách hỏi khác cho một trang: frontmatter `hoi: ["nhập hàng tồn", "khai báo tồn ban đầu"]`.
- Gợi ý theo màn hình: `/chat.html?route=/apply/exportUpdateAdd`, hoặc khi người dùng đổi màn, phần mềm gửi vào iframe:

```js
iframe.contentWindow.postMessage({ type: 'tlgpp-route', route: this.$route.path }, '*')
```

### Gắn vào góc phần mềm (kho giao diện, cần duyệt riêng)

Nút tròn cố định ở **góc dưới bên trái** (góc phải có nút Lưu F6/F7 của các màn phiếu), bấm mở khung `iframe` tới `chat.html`:

```vue
<!-- App.vue -->
<div class="chat-bubble" :class="{ mo: moChat }">
  <iframe v-if="daMoChat" v-show="moChat" ref="chatFrame" :src="linkChat" title="Trợ lý The Light" />
  <button @click="moChat = !moChat; daMoChat = true" v-tooltip.right="'Trợ lý The Light'">
    <i :class="moChat ? 'pi pi-times' : 'pi pi-comments'" />
  </button>
</div>
```

```js
data: () => ({ moChat: false, daMoChat: false }),
computed: { linkChat() { return process.env.VUE_APP_URL_HDSD + '/chat.html?route=' + encodeURIComponent(this.$route.path) } },
watch: { '$route.path'(r) { this.$refs.chatFrame?.contentWindow?.postMessage({ type: 'tlgpp-route', route: r }, '*') } }
```

```css
.chat-bubble { position: fixed; left: 16px; bottom: 16px; z-index: 1000; }
.chat-bubble iframe { width: 380px; height: 560px; border: 0; border-radius: 12px; box-shadow: 0 8px 28px rgba(0,0,0,.18); margin-bottom: 8px; display: block; }
.chat-bubble button { width: 48px; height: 48px; border-radius: 50%; border: 0; background: #2f63ed; color: #fff; font-size: 20px; cursor: pointer; }
```

## Nhúng vào phần mềm (mở đúng hướng dẫn của từng màn hình)

### Địa chỉ gọi

```
<địa chỉ site>/tro-giup.html?route=<route đang mở>[&muc=<mã>][&nhung=1]
```

| Tham số | Ý nghĩa |
|---|---|
| `route` | `this.$route.path` của màn hình đang mở, vd `/apply/importUpdate/123`. Không phân biệt hoa thường; có tham số đuôi (`/123`) thì tự bỏ dần cho tới khi khớp. |
| `muc` | Không bắt buộc. Mã hộp thoại (vd `hop:nhap-tu-hddt`) khi đang mở một hộp thoại, hoặc id mục trong trang. |
| `nhung=1` | Chế độ nhúng: ẩn mục lục trái, chân trang, menu trên; có nút "Mở đầy đủ ↗". Tự bật khi trang nằm trong iframe. `nhung=0` để tắt. |

Không tìm thấy route → trang báo "Chưa có hướng dẫn riêng" kèm ô tìm kiếm.

Bản build có thêm `help-map.json` (bảng route → trang) nếu phần mềm muốn biết màn nào đã có hướng dẫn để hiện/ẩn nút.

### Ví dụ phía phần mềm (Vue 3 + PrimeVue, chỉ là đề xuất)

```vue
<!-- Nút chung, đặt ở AppTopbar hoặc App.vue -->
<Button icon="pi pi-question-circle" class="p-button-rounded p-button-text"
        v-tooltip.bottom="'Hướng dẫn màn hình này'" @click="moHuongDan()" />

<Dialog v-model:visible="hienHuongDan" header="Hướng dẫn" :style="{ width: '900px' }"
        :breakpoints="{ '960px': '95vw' }" maximizable>
  <iframe :src="linkHuongDan" style="width:100%;height:70vh;border:0"></iframe>
</Dialog>
```

```js
data() { return { hienHuongDan: false, linkHuongDan: '' } },
methods: {
  moHuongDan(muc) {
    const goc = 'https://hdsd.tlgo.vn' // địa chỉ site sau khi đưa lên IIS
    const q = new URLSearchParams({ route: this.$route.path, nhung: '1' })
    if (muc) q.set('muc', muc)      // vd 'hop:nhap-tu-hddt' khi gọi từ trong hộp thoại
    this.linkHuongDan = `${goc}/tro-giup.html?${q}`
    this.hienHuongDan = true
  }
}
```

Việc thêm nút vào phần mềm là thay đổi `<script>` của kho giao diện, cần duyệt riêng bên đó.

## Đưa lên IIS

1. `npm run build`, chép toàn bộ `docs/.vitepress/dist` vào thư mục site IIS.
2. `web.config` đi kèm đã khai báo kiểu file `.json`, `.woff2` và header cho phép **gpp.tlgo.vn** nhúng site trong iframe (`Content-Security-Policy: frame-ancestors`). Đổi tên miền trong `docs/public/web.config` nếu khác.
3. Site dùng đường dẫn có đuôi `.html`, không cần URL Rewrite.
