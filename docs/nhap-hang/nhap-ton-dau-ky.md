---
title: "Nhập tồn đầu kỳ"
menu:
  - "Tạo phiếu → Nhập hàng, nhà cung cấp → Nhập tồn đầu kỳ"
routes:
  - "/declare/inventory"
---

# Nhập tồn đầu kỳ

<MoMenu />

## Dùng để làm gì

Lúc mới dùng phần mềm, nhà thuốc đã có sẵn hàng trên kệ. Màn này dùng để nhập **số lượng, số lô, hạn dùng, giá** của hàng đang có, rồi đưa tất cả vào tồn kho bằng một lần bấm.

Làm xong, phần mềm tạo một phiếu nhập mã **NTKxxxxx**, nhà cung cấp ghi **"Kiểm kê tồn đầu"**.

<Anh src="/anh/nhap-hang/nhap-ton-dau-ky-01.jpg" alt="Màn Nhập tồn đầu kỳ: ô tìm, cột trái, bảng nhập số lượng" />

## Các bước thao tác

<VideoHD id="LrdCyEJW_Gw" tieu-de="Nhập tồn đầu kỳ" thoi-luong="1:27" />

### 1. Chọn danh mục và ngày

Ở cột bên trái:

- **Danh mục** (1): nơi lấy sản phẩm để nhập.
  - Tài khoản liên thông DQG: **Danh mục quốc gia** (mặc định), **Danh mục nội bộ** (nếu có quyền), **SP thêm mới**.
  - Tài khoản không liên thông: **Danh mục nội bộ**, **SP thêm mới**.
- **Ngày nhập tồn** (2): ngày ghi trên phiếu tồn đầu. Mặc định là lúc mở màn; nếu muốn tồn đầu tính từ đầu tháng thì chọn lại ngày trước khi chuyển vào kho.

<Anh src="/anh/nhap-hang/ton-dau-buoc-1.jpg" alt="Bước 1: (1) chọn Danh mục, (2) chọn Ngày nhập tồn" />

### 2. Tìm sản phẩm và nhập số liệu

1. Gõ tên, mã vạch hoặc số đăng ký vào ô tìm ở đầu trang (<kbd>F3</kbd>) rồi <kbd>Enter</kbd> (1).
2. Ở dòng sản phẩm, bấm vào các ô **gạch chân xanh** để nhập (2):
   - **Số lô**: ghi đúng số lô trên vỏ hộp.
   - **Hạn dùng**: gõ liền 8 số ngày-tháng-năm, vd `31122028` → **31-12-2028**.
   - **Số lượng**: tính theo **ĐVT đang chọn** ở dòng đó (vd Viên). Muốn nhập theo Hộp thì đổi ô ĐVT trước.
   - **Giá nhập**, **Giá bán lẻ** (nên nhập để báo cáo lãi lỗ đúng).
   - Nhập xong một ô thì bấm <kbd>Tab</kbd> hoặc <kbd>Enter</kbd> để chốt số.
3. Cùng một thuốc có **nhiều số lô** thì nhập lô đầu tiên, chuyển vào kho, rồi nhập tiếp lô sau ở lần tiếp theo (mỗi dòng chỉ một số lô).
4. Chuyển trang hoặc tìm sản phẩm khác: số đã nhập được **tự lưu tạm**, không mất. Đóng màn hình giữa chừng cũng không mất, lần sau vào làm tiếp.

<Anh src="/anh/nhap-hang/ton-dau-buoc-2.jpg" alt="Bước 2: (1) tìm sản phẩm, (2) nhập số lô, hạn dùng, số lượng, giá ngay trên dòng" />

::: info Tài khoản liên thông DQG
Các cột Số ĐK, Hoạt chất, Hãng SX, Nước SX, Hàm lượng chỉ xem (có biểu tượng ổ khóa). ĐVT lấy theo quy cách của Dược quốc gia. Có thêm cột Loại thuốc.
:::

### 3. Kiểm tra lại

Tích **Chỉ xem sản phẩm đã nhập** (1) để xem các dòng đã nhập tạm, có số thứ tự STT. Dòng nào nhầm thì bấm **Xóa** → **Đồng ý** ("Bạn muốn xóa dữ liệu kiểm kê này?"). Nếu dòng chưa mất, tải lại danh sách và xóa lại.

<Anh src="/anh/nhap-hang/ton-dau-buoc-3.jpg" alt="Bước 3: (1) tích Chỉ xem sản phẩm đã nhập, (2) nút Xóa ở dòng nhập nhầm" />

### 4. Chuyển vào tồn kho

Bấm **Chuyển vào tồn kho** (1). Ô hỏi "Bạn muốn chuyển số lượng kiểm kê vào tồn kho?" hiện ngay cạnh nút: bấm **Đồng ý** (2) để chuyển, **Hủy** để quay lại. Phần mềm chuyển **tất cả** dòng đã nhập tạm thành một phiếu nhập tồn đầu. Tài khoản liên thông thì dữ liệu được gửi lên Dược quốc gia.

<Anh src="/anh/nhap-hang/ton-dau-buoc-4.jpg" alt="Bước 4: (1) bấm Chuyển vào tồn kho, (2) bấm Đồng ý ở ô hỏi" />

::: tip Sau khi chuyển
Phiếu **NTKxxxxx** hiện ở [Danh sách phiếu nhập](/nhap-hang/danh-sach-phieu-nhap). Kiểm tra số tồn ở [Báo cáo kho hàng](/bao-cao/kho-hang) trước khi bắt đầu bán.
:::

## Thêm sản phẩm chưa có trong danh mục {#them-san-pham}

Bấm **Thêm sản phẩm mới**. Hộp thêm có 3 nhóm:

- **Thông tin chính**: tên, nhóm, hoạt chất, số ĐK…
- **Tồn đầu kỳ**: ĐVT, Số lô, Hạn dùng, Số lượng, Giá nhập, Giá bán lẻ, Giá bán buôn.
- **Thông tin khác**.

Ô ĐVT, Nhóm, Vị trí có dòng **+ Thêm … mới** ở cuối danh sách. Lưu bằng **Lưu và sao chép** / **Lưu và thêm mới** / **Lưu và đóng**. Sản phẩm vừa lưu nằm ở danh mục **SP thêm mới** và đã có sẵn dòng tồn đầu tạm.

## Phím tắt

| Phím | Tác dụng |
|---|---|
| <kbd>F3</kbd> | Vào ô tìm sản phẩm |
| <kbd>Tab</kbd> / <kbd>Enter</kbd> | Sang ô tiếp theo trong bảng |

## Lỗi hay gặp

| Hiện tượng | Cách xử lý |
|---|---|
| Bấm Chuyển vào tồn kho báo lỗi, không dòng nào vào kho | Chỉ cần **một dòng lỗi** (thiếu số lô, hạn dùng sai, số lượng 0…) là cả lần chuyển thất bại. Tích **Chỉ xem sản phẩm đã nhập**, sửa hoặc xóa dòng lỗi rồi chuyển lại. |
| Vừa nhập xong, tích **Chỉ xem sản phẩm đã nhập** thì bảng trống | Phần mềm đang lưu tạm, bảng tải trước khi lưu xong. **Bỏ tích rồi tích lại** là thấy dòng vừa nhập. |
| Sản phẩm vừa thêm không thấy trong danh sách | Chọn **Danh mục** là **SP thêm mới**. |
| Đã chuyển vào kho mà nhập sai | Sửa phiếu NTK ở [Danh sách phiếu nhập](/nhap-hang/danh-sach-phieu-nhap), hoặc điều chỉnh bằng [Kiểm kê](/kho/kiem-ke). |
