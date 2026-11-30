---
title: Danh mục sản phẩm
menu:
  - "Khai báo → Hàng hóa → Danh mục sản phẩm"
routes:
  - "/declare/product"
---

# Danh mục sản phẩm

<MoMenu />

## Dùng để làm gì

Xem, tìm, thêm, sửa, xóa các mặt hàng nhà thuốc đang bán. Mọi phiếu nhập, hóa đơn bán đều lấy sản phẩm từ danh mục này.

<Anh src="/anh/khai-bao/danh-muc-san-pham-01.jpg" alt="Danh mục sản phẩm: cột lọc trái, bảng sản phẩm" />

## Tìm sản phẩm {#tim}

- Ô tìm ở đầu trang: gõ mã, tên hàng hóa hoặc hoạt chất rồi bấm 🔍.
- Cột lọc bên trái (mỗi ô có nhãn ở trên):
  - **Tìm nhanh sản phẩm** (<kbd>F3</kbd>): gõ tên hoặc quét mã vạch, chọn trong danh sách gợi ý.
  - **Phân loại**, **Nhóm sản phẩm**, **Vị trí**, **Nhà cung cấp**.
  - **Loại thuốc** (kê đơn / không kê đơn), **Tích điểm**, **App tích điểm**.
  - **Liên thông DQG** <span class="the the--dqg">Tài khoản liên thông DQG</span>: lọc sản phẩm đã / chưa ghép với Dược quốc gia.
  - **Loại dữ liệu**.

## Thêm sản phẩm {#them}

Bấm nút xanh **Thêm sản phẩm mới**. Mũi tên ▾ bên cạnh có các cách thêm:

| Cách | Khi nào dùng | Hướng dẫn |
|---|---|---|
| **Thêm sản phẩm mới** | Tự nhập từng thông tin | [Thêm, sửa hàng hóa](/khai-bao/them-sua-hang-hoa) |
| **Thêm sản phẩm từ thư viện** | Thuốc đã có trong thư viện, chỉ cần chọn và điền giá | [Thêm hàng từ thư viện thuốc](/khai-bao/thu-vien-thuoc) |
| **Thêm sản phẩm từ Excel** | Có sẵn danh sách nhiều sản phẩm trong file Excel (tài khoản không liên thông) | [Thêm sản phẩm từ Excel](/khai-bao/them-tu-excel) |

## Sửa, xóa sản phẩm {#sua-xoa}

- Bấm **Sửa** trên dòng để mở form sửa.
- Bấm **Xóa** và xác nhận để xóa. Sản phẩm đã có phiếu nhập, bán có thể không xóa được; khi đó dùng ô **Ngừng kinh doanh** trong form sửa.
- **Chuột phải** vào dòng › **Xem tồn các kho** để xem [tồn ở các chi nhánh](/kho/ton-cac-chi-nhanh).

## Ghép sản phẩm với Dược quốc gia {#lien-thong-dqg}

<span class="the the--dqg">Tài khoản liên thông DQG</span>

Mỗi sản phẩm cần được ghép với một thuốc trong danh mục Dược quốc gia thì dữ liệu nhập, bán mới gửi lên đúng.

1. Ở cột liên thông, bấm nhãn **Liên thông DQG** (chưa ghép) hoặc **Đã liên thông DQG**.
2. Hộp **Thông tin liên thông sản phẩm Dược Quốc Gia** mở ra: bên trái là sản phẩm của bạn, bên phải là thuốc DQG.
3. Bấm **Chọn sản phẩm DQG**. Thư viện thuốc quốc gia mở ra, ô tìm đã điền sẵn số đăng ký. Bấm **Chọn** ở thuốc đúng.
4. Kiểm tra thông tin bên phải rồi bấm **Liên thông DQG** để lưu.

<Anh src="/anh/khai-bao/danh-muc-san-pham-02.jpg" alt="Hộp ghép sản phẩm với Dược quốc gia" />

### Ghép hàng loạt: Map liên thông với AI {#map-ai}

Có nhiều sản phẩm chưa ghép thì dùng nút **Map liên thông với AI** ở hàng nút trên. Phần mềm so số đăng ký / giấy phép nhập khẩu (GPNK) và đơn vị tính gốc của sản phẩm với Dược quốc gia rồi chia thành 4 loại:

| Loại | Việc cần làm |
|---|---|
| **Maps sản phẩm** (giống GPNK và ĐVT gốc) | Kiểm tra danh sách rồi bấm **Maps sản phẩm DQG** để ghép hàng loạt. |
| **Chưa maps** – giống GPNK, khác ĐVT gốc (1 ĐVT) | Bấm **+** ở dòng để thêm ĐVT cho khớp, hoặc nhãn **Sửa ĐVT**. |
| **Chưa maps** – giống GPNK, khác ĐVT gốc (nhiều ĐVT) | Sửa ĐVT từng sản phẩm như trên. |
| **Không maps** (khác GPNK) | Bấm nhãn **LT Thủ công** để ghép tay như phần trên. |

Chọn loại ở ô lọc, bấm **Tìm kiếm** để xem danh sách. Bấm **Thoát** để đóng.
<!-- KIỂM TRA: chụp ảnh và thử bằng tài khoản liên thông DQG (viết theo mã nguồn, chưa thử trên màn thật). -->

## Xuất Excel, chọn cột {#excel}

- **Xuất Excel**: tải danh sách sản phẩm theo bộ lọc.
- **☰ Chọn cột**: ẩn, hiện cột; lựa chọn nhớ trên trình duyệt.

## Phím tắt

| Phím | Tác dụng |
|---|---|
| <kbd>F3</kbd> | Vào ô tìm tên / mã vạch |
| <kbd>Enter</kbd> | Tìm kiếm |

## Lỗi hay gặp

| Hiện tượng | Cách xử lý |
|---|---|
| Không thấy nút **Map liên thông với AI**, không có bộ lọc DQG | Tài khoản không liên thông DQG. Đây là bình thường. |
| Không thấy **Thêm sản phẩm từ Excel** | Lựa chọn này chỉ có ở tài khoản không liên thông. Tài khoản liên thông vào **Tiện ích › Thêm sản phẩm từ Excel**. |
| Tìm không ra sản phẩm vừa thêm | Kiểm tra các ô lọc khác (Nhóm, Vị trí…) có đang chọn giá trị cũ không; đặt lại về **Tất cả**. |
