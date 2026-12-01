---
title: In mã vạch
menu:
  - "Khai báo → Hàng hóa → In mã vạch"
routes:
  - "/declare/barcode"
---

# In mã vạch

<MoMenu />

## Dùng để làm gì

In tem **mã vạch** hoặc tem **mã QR** (có thể kèm giá bán) dán lên hộp thuốc để bán bằng máy quét. Tạo mã vạch tự động cho sản phẩm chưa có mã.

Mở nhanh từ **Phiếu nhập** hoặc **Phiếu điều chuyển** (nút **In mã vạch**): màn này mở sẵn tab 2 với các sản phẩm của phiếu.

<Anh src="/anh/khai-bao/in-ma-vach-01.jpg" alt="In mã vạch: tab Chọn sản phẩm, thiết lập in" />

## Các bước thao tác

### Tab "1. Chọn sản phẩm"

1. Lọc **Danh sách**: Tất cả / In sản phẩm theo ngày (chọn **Ngày**) / Danh mục quốc gia / Danh mục khác / Đã chọn. Lọc thêm **Nhóm SP**, **Vị trí**, ô **Tìm** (tên, mã vạch).
2. Tích chọn sản phẩm cần in. Sản phẩm **chưa có mã vạch** không tích được.
3. Sửa **ĐVT** và **Số tem in** ngay trong bảng.

### Tab "2. Sản phẩm đã chọn"

Xem lại, tìm trong danh sách, sửa **Số tem in**, bấm **Xóa** để bỏ dòng.

Danh sách đã chọn được giữ lại nếu trang bị tải lại giữa chừng (vd sau khi đóng hộp in). Đóng tab trình duyệt thì danh sách mất.

### Thiết lập in và in

1. **Loại mã**: chọn **Mã vạch** hoặc **Mã QR** (xem [Tem mã QR](#tem-qr)).
2. **Khổ tem**: chọn đúng loại giấy tem đang lắp trên máy in.
   - Mã vạch: In 2 mã vạch (ngày in) / 2 / 3 / 4 / 5 mã vạch (80 tem) / 5 mã vạch (65 tem).
   - Mã QR: In 2 mã QR (ngày in) / 2 / 3 / 4 mã QR.

   Khổ đã chọn được nhớ trên máy, lần sau mở lại tự chọn đúng loại mã và khổ.
3. Tích các ô cần in:
   - **In giá bán**: in giá lên tem.
   - **In số mã vạch**: in dãy số dưới mã. Mặc định **không** tích. Khổ 4 mã vạch không có ô này (tem thấp, không đủ chỗ).
   - **In 2 đơn vị tính**: chỉ có ở tem QR (xem bên dưới).
4. Bấm **In tem (N SP · M tem)**. Hộp in của trình duyệt mở ngay, không cần tải file. Khổ có **ngày in** sẽ hỏi ngày trước.
5. Trong hộp in: chọn máy in tem, **Tỉ lệ 100%** (không chọn "Vừa trang"), lề **Không có**, rồi bấm **In**.

::: tip Nút "In PDF (máy chủ)"
Cách in cũ: máy chủ tạo file PDF tem. Chỉ dùng khi in trên trình duyệt bị lỗi. Nút này ẩn khi chọn **Mã QR** (máy chủ chưa có mẫu tem QR).
:::

## Tem mã QR {#tem-qr}

Mã QR quét được bằng cả máy quét 2D lẫn camera điện thoại, tem nhỏ vẫn quét tốt. QR chứa **số mã vạch** của sản phẩm, nên bán hàng quét QR hay quét mã vạch đều ra cùng sản phẩm.

Mỗi tem QR gồm:

- Tên nhà thuốc ở đầu tem.
- Mã QR bên trái.
- Bên phải: giá theo đơn vị tính (khi tích **In giá bán**), số mã vạch (khi tích **In số mã vạch**), ngày in (khổ có ngày in).
- Tên thuốc ở dưới, tối đa 2 dòng.

**In 2 đơn vị tính** (mặc định tích): tem in thêm giá của đơn vị **lớn nhất** đang bán, vd *Viên 2.000 · Hộp 180.000*. Bỏ tích thì chỉ in giá của ĐVT đang chọn trong bảng. Sản phẩm chỉ có 1 ĐVT thì in 1 dòng giá.

::: info Máy in tem 203 dpi
Nét vạch và ô QR được căn theo điểm in của máy in nhiệt 203 dpi (loại phổ biến), nên tem in ra sắc, máy quét đọc nhanh. Tên dài tự thu nhỏ chữ cho vừa tem.
:::

## Tạo mã vạch tự động {#tao-ma-vach}

Bấm **Tạo mã vạch tự động** › xác nhận. Phần mềm tạo mã cho **mọi** sản phẩm chưa có mã vạch.

## Lỗi hay gặp

| Hiện tượng | Cách xử lý |
|---|---|
| Không tích được sản phẩm | Sản phẩm chưa có mã vạch. Dùng **Tạo mã vạch tự động** hoặc nhập mã trong form hàng hóa. |
| Tem in lệch, bị co nhỏ | Chọn đúng khổ tem với giấy đang dùng; trong hộp in đặt **Tỉ lệ 100%** (không chọn "Vừa trang"), lề **Không có**. |
| Báo "Bỏ qua N sản phẩm chưa có mã vạch hợp lệ" | Các sản phẩm đó không in. Kiểm tra lại mã vạch trong form hàng hóa. |
| Không thấy nút **In PDF (máy chủ)** | Đang chọn **Mã QR**. Chuyển về **Mã vạch** nếu cần in cách cũ. |
| Tem QR chỉ có 1 dòng giá | Bỏ tích **In 2 đơn vị tính**, hoặc sản phẩm chỉ có 1 ĐVT. |
