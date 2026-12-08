---
title: Thêm, sửa hàng hóa
menu:
  - "Khai báo → Hàng hóa → Danh mục sản phẩm → Thêm sản phẩm mới"
routes:
  - "hop:them-sua-hang-hoa"
---

# Thêm, sửa hàng hóa

<MoMenu />

## Dùng để làm gì

Nhập đầy đủ thông tin một mặt hàng: tên, nhóm, hoạt chất, nhà cung cấp, các **đơn vị tính** (Viên, Vỉ, Hộp) và **giá** theo từng đơn vị.

Form này cũng mở được từ: Phiếu nhập, Nhập tồn đầu kỳ, Dự trù hàng hóa, Hóa đơn điện tử, Nhóm sản phẩm (nút **Thêm sản phẩm mới**).

## Các bước thao tác

### 1. Tab "1. Thông tin sản phẩm" {#thong-tin}

<Anh src="/anh/khai-bao/them-sua-hang-hoa-01.jpg" alt="Form hàng hóa, tab 1: Thông tin chính, Nhà cung cấp và kho, Đơn vị tính và giá" />

**Thông tin chính**

| Ô | Ghi chú |
|---|---|
| **Mã hàng hóa** * | Phần mềm tự điền mã mới (vd SP000956), sửa được. |
| **Tên hàng hóa** * | Bắt buộc. |
| **Số ĐK / GPNK** | Số đăng ký hoặc giấy phép nhập khẩu. |
| **Nhóm hàng hóa** * | Bắt buộc. Chưa có nhóm thì chọn **+ Thêm nhóm mới** ở cuối danh sách. |
| Hoạt chất, Hãng sản xuất, Hàm lượng, Quy cách, Cách dùng, Nước sản xuất, Nhà nhập khẩu | Không bắt buộc, nên nhập để in trên phiếu và tra cứu. |

**Nhà cung cấp và kho**: Nhà cung cấp, Vị trí (kệ, tủ), Tồn kho tối thiểu, Mã vạch 1 (tự điền sẵn một mã, sửa được), Mã vạch 2, Số ngày dùng.

**Thuế và chiết khấu**: % VAT, % Chiết khấu, % Chiết khấu bác sĩ, % Chiết khấu nhân viên.

::: tip Thêm nhanh Nhà cung cấp, Nhóm, Vị trí, ĐVT
Ở các ô chọn này, cuối danh sách có dòng **+ Thêm … mới**. Gõ tìm không thấy thì bấm dòng đó, nhập thông tin, lưu. Mục vừa thêm **được chọn sẵn** vào ô.
:::

### 2. Đơn vị tính và giá {#don-vi-tinh}

<VideoHD id="DHGnIYbICvo" tieu-de="Thêm nhiều đơn vị tính cho sản phẩm (Viên, Vỉ, Hộp)" thoi-luong="1:11" />

Dòng đầu tiên là **ĐVT gốc** (đơn vị nhỏ nhất, tỉ lệ = 1), ví dụ **Viên**.

1. Ở dòng đầu, chọn ĐVT gốc và nhập **Giá nhập**, **Giá bán lẻ**, **Giá bán buôn**.
2. Bấm **+ Thêm đơn vị lớn hơn (Vỉ, Hộp…)** để thêm dòng mới.
3. Ở dòng mới, chọn ĐVT (ví dụ **Vỉ**) và nhập **Tỉ lệ quy đổi** = số đơn vị gốc trong 1 đơn vị này (1 Vỉ = 10 Viên → nhập **10**).
4. Nhập giá cho dòng đó. Tích **Mặc định bán** ở đơn vị hay bán nhất.
5. Dưới bảng hiện dòng tóm tắt, ví dụ **Quy đổi: 1 Hộp = 10 Vỉ = 100 Viên**. Kiểm tra lại cho đúng.

<Anh src="/anh/khai-bao/them-sua-hang-hoa-02.jpg" alt="Bảng đơn vị tính: ĐVT gốc Viên, Lọ = 10, Chai = 100, dòng Quy đổi: 1 Chai = 10 Lọ = 100 Viên" />

Các ô tích cạnh nút: **Tích điểm**, **Thuốc kê đơn**, **Quản trị**, **Ngừng kinh doanh** (chỉ hiện khi sửa).

### 3. Tab "2. Hình ảnh và bán online" {#ban-online}

Dùng khi nhà thuốc bán qua App / website:

- **ĐVT bán trên app**, **Giá bán**, **Thứ tự hiển thị**, **Số ngày dùng**.
- Ô tích **Ngừng bán sản phẩm này trên app**.
- **Ảnh sản phẩm**: tải ảnh lên, bấm ✕ ở góc ảnh để xóa.
- **Mô tả sản phẩm**.

### 4. Lưu {#luu}

Các nút ở chân hộp (dùng chung cho cả 2 tab):

- **Thoát**: đóng, không lưu.
- **Lưu và sao chép**: lưu, rồi mở form mới đã điền sẵn thông tin vừa nhập (tiện cho các sản phẩm giống nhau).
- **Lưu và thêm mới**: lưu, rồi mở form trống.
- **Lưu và đóng**.

Khi **sửa** sản phẩm đã có, hộp có tên **Sửa thông tin sản phẩm** và chỉ có 2 nút **Thoát**, **Lưu và đóng**.

## Lỗi hay gặp

| Hiện tượng | Cách xử lý |
|---|---|
| Không lưu được, ô Tên / Nhóm viền đỏ | Nhập đủ các ô có dấu *. |
| Bán ra giá sai theo đơn vị | Kiểm tra **Tỉ lệ quy đổi** và giá ở từng dòng ĐVT; xem dòng tóm tắt quy đổi dưới bảng. |
| Nhập sai tỉ lệ ở đơn vị **lớn hơn** (Vỉ, Hộp) | **Xóa dòng ĐVT** đó rồi thêm lại với tỉ lệ đúng. |
| Muốn đổi ĐVT gốc sang đơn vị nhỏ hơn | Dùng hộp [Thêm đơn vị tính](/kho/them-don-vi-tinh), chọn **Nhỏ hơn**. Lúc lưu, tồn kho được **quy đổi ngay** sang đơn vị mới nên **không hoàn tác được** nếu sai tỉ lệ ([xem thêm](/kho/them-don-vi-tinh#sai-ti-le)). |
