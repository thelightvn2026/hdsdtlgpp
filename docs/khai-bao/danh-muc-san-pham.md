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
| **Thêm sản phẩm từ Excel** | Có sẵn danh sách nhiều sản phẩm trong file Excel | [Thêm sản phẩm từ Excel](/khai-bao/them-tu-excel) |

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
4. Kiểm tra thông tin bên phải rồi bấm **Liên thông DQG** để lưu. Nút này chỉ bấm được sau khi đã chọn thuốc DQG.

<Anh src="/anh/khai-bao/danh-muc-san-pham-02.jpg" alt="Hộp Thông tin liên thông sản phẩm Dược Quốc Gia: trái là sản phẩm hệ thống, phải còn trống, nút Chọn sản phẩm DQG" />

Sản phẩm **đã liên thông**: hộp hiện đủ hai bên và có nút **Hủy liên thông** nếu cần ghép lại.

### Ghép hàng loạt: Map liên thông với AI {#map-ai}

Có nhiều sản phẩm chưa ghép thì bấm **Map liên thông với AI** ở hàng nút trên. AI đối chiếu toàn bộ sản phẩm với thư viện Dược quốc gia theo **số đăng ký** và **đơn vị tính**, rồi chia kết quả thành 4 nhóm:

| Nhóm | Việc cần làm |
|---|---|
| **Sản phẩm khớp hoàn toàn** (nhãn Sẵn sàng liên thông) | Bấm **Xem kết quả** → kiểm tra danh sách → bấm **Maps sản phẩm DQG** để ghép hàng loạt. |
| **Cần quy đổi đơn vị tính gốc trên phần mềm** | Khớp số đăng ký nhưng sai ĐVT gốc. Bấm **Kiểm tra** → thêm hoặc sửa ĐVT cho khớp. |
| **Cần kiểm tra đơn vị tính trên thư viện DQG** | Khớp số đăng ký, nhưng thuốc DQG có nhiều quy cách. Bấm **Kiểm tra** để chọn đúng. |
| **Chưa tìm thấy trên CSDL quốc gia** | Bấm **Xem danh sách**, kiểm tra lại số đăng ký hoặc ghép tay như phần trên. |

<Anh src="/anh/khai-bao/map-ai-01.jpg" alt="Map liên thông với AI: AI đã hoàn tất đối chiếu, 4 nhóm kết quả" />

Trong màn **Maps dữ liệu**, mỗi dòng đặt sản phẩm nội bộ cạnh sản phẩm Dược quốc gia, nhãn **Đã khớp** ở giữa. Lọc loại thuốc, **Tìm kiếm**, rồi bấm **Maps sản phẩm DQG**. Bấm **Thoát** rồi **Đóng** để ra.

<Anh src="/anh/khai-bao/map-ai-02.jpg" alt="Màn Maps dữ liệu: sản phẩm nội bộ bên trái, sản phẩm Dược quốc gia bên phải, nút Maps sản phẩm DQG" />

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
| Không thấy **Thêm sản phẩm từ Excel** | Tài khoản chưa có quyền. Có thể vào **Tiện ích › Thiết lập bán hàng › Thêm sản phẩm từ Excel**, hoặc nhờ người quản lý cấp quyền. |
| Tìm không ra sản phẩm vừa thêm | Kiểm tra các ô lọc khác (Nhóm, Vị trí…) có đang chọn giá trị cũ không; đặt lại về **Tất cả**. |
