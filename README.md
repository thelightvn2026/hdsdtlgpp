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
