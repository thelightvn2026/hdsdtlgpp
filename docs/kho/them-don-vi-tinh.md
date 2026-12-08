---
title: "Thêm đơn vị tính khi lập phiếu"
menu:
  - "Chuột phải dòng hàng → Thêm ĐVT (Nhập hàng, Bán hàng, Điều chuyển…)"
  - "Nút Thêm ĐVT ở chân phiếu"
routes:
  - "hop:them-dvt"
---

# Thêm đơn vị tính khi lập phiếu

<MoMenu />

## Dùng để làm gì

Đang nhập hàng theo **Hộp** mà sản phẩm mới khai **Viên**? Thêm ngay đơn vị mới và tỉ lệ quy đổi, không phải thoát ra sửa sản phẩm.

<Anh src="/anh/kho/them-dvt-01.jpg" alt="Hộp Thêm đơn vị tính: bước 1 chọn Lớn hơn hoặc Nhỏ hơn, bước 2 chọn ĐVT và tỉ lệ" />

## Các bước thao tác

<VideoHD id="GBqvf8nbmSk" tieu-de="Thêm đơn vị tính ngay khi bán hàng" thoi-luong="1:02" />

Đầu hộp có thẻ xanh ghi tên sản phẩm và các ĐVT đang có (ĐVT gốc được đánh dấu).

1. **Bước 1**: chọn loại đơn vị mới:
   - **Lớn hơn** (Vỉ, Hộp…): gồm nhiều đơn vị đang có. Hay dùng nhất.
   - **Nhỏ hơn** (Viên, ml…): nhỏ hơn ĐVT gốc hiện tại. Đơn vị mới sẽ thành **ĐVT gốc**.
2. **Bước 2**: chọn **ĐVT mới** và nhập **tỉ lệ**.
3. Đọc dòng xem trước, ví dụ **1 Hộp = 10 Viên**. Kiểm tra cho đúng.
4. Bấm **Lưu đơn vị tính**.

## Nhập sai tỉ lệ quy đổi thì sửa thế nào? {#sai-ti-le}

| Đã thêm | Sửa được không | Cách làm |
|---|---|---|
| Đơn vị **lớn hơn** (Vỉ, Hộp…) | **Được** | Vào [form hàng hóa](/khai-bao/them-sua-hang-hoa#don-vi-tinh), **xóa dòng ĐVT** nhập sai rồi thêm lại với tỉ lệ đúng. Tồn kho tính theo ĐVT gốc nên không bị ảnh hưởng. |
| Đơn vị **nhỏ hơn** (Viên, ml…) | **Không hoàn tác được** | Lúc lưu, phần mềm đã **quy đổi toàn bộ tồn kho** sang đơn vị nhỏ mới (vd 5 Hộp × 10 → 50 Viên). Không xóa hay sửa tỉ lệ được nữa. Gọi hỗ trợ **08.1800.3233** nếu đã lỡ lưu sai. |

::: danger Kiểm tra thật kỹ trước khi thêm đơn vị nhỏ hơn
Chọn **Nhỏ hơn** sẽ đổi ĐVT gốc và quy đổi ngay số tồn của sản phẩm. Hộp có dải vàng và hỏi lại trước khi lưu: đọc dòng xem trước (vd **1 Hộp = 10 Viên**), đếm lại số viên trong một hộp thật rồi mới bấm đồng ý.
:::


## Lỗi hay gặp

| Hiện tượng | Cách xử lý |
|---|---|
| Không thấy mục Thêm ĐVT khi chuột phải | Phiếu đang ở trạng thái **Đang xem**. Bấm **Sửa phiếu**. |
| Nhập nhầm tỉ lệ đơn vị lớn hơn | Xóa dòng ĐVT đó trong [form hàng hóa](/khai-bao/them-sua-hang-hoa#don-vi-tinh) rồi thêm lại. |
| Nhập nhầm tỉ lệ đơn vị nhỏ hơn | Không hoàn tác được vì tồn kho đã quy đổi. Xem [mục này](#sai-ti-le), gọi hỗ trợ. |
