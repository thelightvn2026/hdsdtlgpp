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

<VideoHD id="nDF6hy3PjtI" tieu-de="In mã vạch theo phiếu nhập" thoi-luong="1:37" />

<Anh src="/anh/khai-bao/in-ma-vach-01.jpg" alt="In mã vạch: tab Chọn sản phẩm, thiết lập in" />

## Các bước thao tác

<VideoHD id="m8IOxgYPox0" tieu-de="In tem mã vạch" thoi-luong="1:57" />

### Tab "1. Chọn sản phẩm"

1. Lọc **Danh sách**: Tất cả / In sản phẩm theo ngày (chọn **Ngày**) / Danh mục quốc gia / Danh mục khác / Đã chọn. Lọc thêm **Nhóm SP**, **Vị trí**, ô **Tìm** (tên, mã vạch).
2. Tích chọn sản phẩm cần in. Sản phẩm **chưa có mã vạch** không tích được.
3. Sửa **ĐVT** và **Số tem in** ngay trong bảng.

### Tab "2. Sản phẩm đã chọn"

Xem lại, tìm trong danh sách, sửa **Số tem in**, bấm **Xóa** để bỏ dòng.

Danh sách đã chọn vẫn còn nếu trang bị tải lại giữa chừng (vd bấm <kbd>F5</kbd>). **Rời màn In mã vạch** (chuyển sang chức năng khác) hoặc đóng tab trình duyệt thì danh sách được xóa, lần sau bắt đầu lại từ danh sách trống.

### Thiết lập in và in

1. **Loại mã**: chọn **Mã vạch** hoặc **Mã QR** (xem [Tem mã QR](#tem-qr)).
2. **Khổ tem**: chọn đúng loại giấy tem đang lắp trên máy in.
   - Mã vạch: In 2 mã vạch (ngày in) / 2 / 3 / 4 / 5 mã vạch (80 tem) / 5 mã vạch (65 tem).
   - Mã QR: In 2 mã QR (ngày in) / 2 / 3 / 4 mã QR.
3. Tích các ô cần in:
   - **In giá bán**: in giá lên tem.
   - **In số mã vạch**: in dãy số dưới mã. Mặc định **không** tích. Khổ 4 mã vạch không có ô này (tem thấp, không đủ chỗ).
   - **In 2 đơn vị tính**: chỉ có ở tem QR (xem bên dưới).
4. Bấm **In tem (N SP · M tem)**. Phần mềm tạo **file PDF tem** ngay trên máy (không qua máy chủ) và mở ở **tab mới**. Khổ **In 2 mã vạch (ngày in)** sẽ hỏi ngày in trước rồi mới tạo file.
5. Trong khung xem PDF, bấm nút **In** (biểu tượng máy in). Trong hộp in:
   - Chọn **máy in tem**.
   - **Tỉ lệ**: để **Mặc định** hoặc **Kích thước thực** (100%). **Không** chọn "Vừa trang".
   - Bấm **In**.

Phần mềm **nhớ trên máy** các lựa chọn: **Loại mã**, **Khổ tem**, **In giá bán**, **In 2 đơn vị tính**, **In số mã vạch**. Lần sau mở lại tự chọn như lần trước.

::: tip Trình duyệt chặn cửa sổ bật lên?
Nếu không thấy tab PDF mở ra, file **tem-ma-vach.pdf** sẽ được tải về máy. Mở file đó rồi in như bước 5. Muốn lần sau mở tab ngay: bấm biểu tượng chặn cửa sổ bật lên ở cuối thanh địa chỉ Chrome › **Luôn cho phép** với gpp.tlgo.vn.
:::

::: tip Nút "In PDF (máy chủ)"
Cách in cũ: máy chủ tạo file PDF tem. Chỉ dùng dự phòng khi cách in trên bị lỗi. Nút này chỉ hiện khi chọn **Mã vạch** (máy chủ chưa có mẫu tem QR).
:::

### Căn lệch khổ này {#can-lech}

Dùng khi tem in ra **bị lệch** vài mm so với con tem (chữ, mã sát mép hoặc tràn sang tem bên cạnh).

1. Trong phần **Thiết lập in**, tìm ô **Căn lệch khổ này**.
2. Chỉnh 2 dòng (đơn vị mm), mỗi lần bấm **−** / **+** dịch 0,1 mm, tối đa ±5 mm:
   - **Ngang**: số dương dịch sang **phải**, số âm dịch sang trái.
   - **Dọc**: số dương dịch **xuống dưới**, số âm dịch lên trên.
3. In thử 1 tem, chỉnh tiếp đến khi vừa.

Mức căn lệch được **nhớ trên máy theo từng khổ tem** (khổ 2 tem mã vạch và 2 tem QR dùng chung một mức). Bấm **Đặt lại** để về 0.

## Tem mã QR {#tem-qr}

Mã QR quét được bằng cả máy quét 2D lẫn camera điện thoại, tem nhỏ vẫn quét tốt. QR chứa **số mã vạch** của sản phẩm, nên bán hàng quét QR hay quét mã vạch đều ra cùng sản phẩm.

Mỗi tem QR gồm:

- Tên ở đầu tem: lấy từ ô **Ký hiệu mã vạch** (**Tiện ích › Thông tin đơn vị sử dụng › Thông tin khác**). Để trống thì in tên chi nhánh.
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
| Tem in bị co nhỏ | Chọn đúng khổ tem với giấy đang dùng; trong hộp in để **Tỉ lệ** là **Mặc định** hoặc **Kích thước thực** (100%), không chọn "Vừa trang". |
| Tem lệch vài mm | Chỉnh ô [Căn lệch khổ này](#can-lech) (Ngang / Dọc), in thử rồi chỉnh tiếp. |
| In nhiều tem thì tem sau đè dần lên khe giữa các tem | Lỗi cài đặt máy in, không phải phần mềm. Kiểm tra driver máy in, vd **Xprinter**: **Printing preferences › Stock › Edit**, chọn **Type = Labels With Gaps**, **Gap Height** đúng khe giấy (khoảng 2–3 mm). Sau đó chạy **Calibrate** (tự dò khổ giấy) trên máy in. |
| Bấm In tem mà không thấy tab PDF | Trình duyệt chặn cửa sổ bật lên: file **tem-ma-vach.pdf** đã được tải về, mở file để in. Cho phép cửa sổ bật lên với gpp.tlgo.vn để lần sau mở ngay. |
| Tên trên đầu tem không đúng | Sửa ô **Ký hiệu mã vạch** ở **Tiện ích › Thông tin đơn vị sử dụng › Thông tin khác**. Để trống thì in tên chi nhánh. |
| Báo "Bỏ qua N sản phẩm chưa có mã vạch hợp lệ" | Các sản phẩm đó không in. Kiểm tra lại mã vạch trong form hàng hóa. |
| Không thấy nút **In PDF (máy chủ)** | Đang chọn **Mã QR**. Chuyển về **Mã vạch** nếu cần in cách cũ. |
| Tem QR chỉ có 1 dòng giá | Bỏ tích **In 2 đơn vị tính**, hoặc sản phẩm chỉ có 1 ĐVT. |
