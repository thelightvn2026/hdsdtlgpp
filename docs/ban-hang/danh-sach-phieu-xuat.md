---
title: "Danh sách phiếu xuất"
menu:
  - "Tạo phiếu → Bán hàng, khách hàng → Danh sách phiếu xuất"
routes:
  - "/apply/exportManage"
---

# Danh sách phiếu xuất

<MoMenu />

## Dùng để làm gì

Tìm lại hóa đơn bán, phiếu trả hàng nhà cung cấp, phiếu xuất hủy để xem, in, sửa, xóa. Theo dõi hóa đơn điện tử và trạng thái gửi lên Dược quốc gia.

<Anh src="/anh/ban-hang/danh-sach-phieu-xuat-01.jpg" alt="Danh sách phiếu xuất" />

## Tìm phiếu {#tim}

<VideoHD id="dOlqpt3pmq0" tieu-de="Xem lại danh sách phiếu bán hàng" thoi-luong="1:24" />

- Ô **Tìm phiếu** ở hàng nút: theo khách hàng, số phiếu, số điện thoại, bác sĩ.
- Cột lọc bên trái:
  - **Thời gian**.
  - **Sản phẩm trong phiếu** (<kbd>F3</kbd>).
  - **Loại phiếu**: Phiếu xuất / Trả NCC / Xuất hủy.
  - **Người thực hiện**; **Hóa đơn điện tử**: Tất cả / Đã xuất hóa đơn / Hóa đơn xuất lỗi / Chưa xuất hóa đơn.
  - Ô tích **Chỉ phiếu chưa liên thông**, **Đơn hàng online**, **Bán theo đơn**.
- Bấm **Tìm kiếm** (ghim ở đáy cột lọc). Dòng **TỔNG CỘNG** cố định đầu bảng.

## Trên mỗi dòng {#dong}

<VideoHD id="iCpTh1Hh9v0" tieu-de="Sửa phiếu bán hàng đã lưu" thoi-luong="1:12" />

<VideoHD id="0TgFUOkUgq8" tieu-de="Xóa phiếu bán hàng" thoi-luong="0:59" />

| Mục | Dùng để |
|---|---|
| **Xem** | Hộp xem nhanh: thông tin phiếu, các thuốc, tổng tiền; nút **Mở phiếu**, **Xem hóa đơn ĐT** |
| **Xóa** | Xóa phiếu (có xác nhận, cần quyền) |
| Nhãn **Đã tiếp nhận** | Hỏi lại DQG trạng thái phiếu ([cập nhật trạng thái](#cap-nhat-trang-thai-dqg)) |
| Nhãn **HĐĐT** | **Đã xuất** (bấm xem hóa đơn) / **Kiểm tra lỗi** / **Chưa xuất** |
| **Liên thông DL** | Gửi lại dữ liệu phiếu lên Dược quốc gia |
| **Đổi TT HĐĐT**, **Ký HĐĐT** | Đổi trạng thái, ký hóa đơn điện tử |
| Mã đơn thuốc | Bấm để xem ảnh đơn hoặc đơn thuốc quốc gia |

<Anh src="/anh/ban-hang/danh-sach-phieu-xuat-02.jpg" alt="Hộp xem nhanh phiếu xuất" />

## Cập nhật trạng thái Dược quốc gia {#cap-nhat-trang-thai-dqg}

<span class="the the--dqg">Tài khoản liên thông DQG</span>

Sau khi gửi lên Dược quốc gia, phiếu xuất thường hiện nhãn vàng **Đã tiếp nhận**: DQG đã nhận nhưng chưa xử lý xong. Phần mềm không tự đổi nhãn này, cần hỏi lại DQG.

<Anh src="/anh/ban-hang/danh-sach-phieu-xuat-03.jpg" alt="Nút Cập nhật trạng thái DQG (15) và cột Liên thông với nhãn Đã tiếp nhận" />

- **Một phiếu**: bấm nhãn **Đã tiếp nhận** trên dòng › xác nhận.
- **Cả trang đang xem**: bấm nút **Cập nhật trạng thái DQG (N)** trên bảng, N là số phiếu xuất Đã tiếp nhận trong trang.
  1. Hộp **Cập nhật trạng thái DQG** báo số phiếu và thời gian ước tính. Bấm **Bắt đầu**.
  2. Phần mềm hỏi DQG lần lượt từng phiếu, nghỉ 1 giây giữa các phiếu. Thanh tiến độ đếm **Đã liên thông**, **DQG vẫn đang xử lý**, **Lỗi** (kèm số phiếu và lý do).
  3. Muốn ngừng giữa chừng: bấm **Dừng**.
  4. Bấm **Đóng**: danh sách tải lại với trạng thái mới.

::: tip
Nút chỉ tính các phiếu trên **trang đang xem**. Nhiều trang thì chuyển trang rồi bấm tiếp, hoặc lọc **Thời gian** hẹp lại. Phiếu còn ở mục "DQG vẫn đang xử lý" thì để một lúc rồi chạy lại.
:::

## Nút trên bảng

- **+ Bán hàng**: mở màn bán hàng ở tab mới.
- **Cập nhật trạng thái DQG (N)**: hỏi lại DQG cho các phiếu Đã tiếp nhận trên trang ([xem trên](#cap-nhat-trang-thai-dqg)).
- **Xuất Excel**: toàn bộ phiếu trong kỳ.
- **Sổ doanh thu HKD ▾** <span class="the the--pro">Bản PRO</span>: mẫu S1a / S2a / S2b.
- **☰ Chọn cột**, ẩn/hiện bộ lọc.

## Lỗi hay gặp

| Hiện tượng | Cách xử lý |
|---|---|
| Nhãn HĐĐT "Kiểm tra lỗi" | Bấm nhãn để xem lỗi; thường do thông tin người mua (MST, email) hoặc tài khoản HĐĐT ở [Thông tin đơn vị](/tien-ich/don-vi-tai-khoan#thong-tin-don-vi). |
| Phiếu chưa liên thông | Bấm **Liên thông DL** để gửi lại. Kiểm tra sản phẩm đã ghép DQG chưa. |
| Không xóa được phiếu | Tài khoản không có quyền, hoặc ngày đã [khóa sổ](/tien-ich/don-vi-tai-khoan#khoa-so). |
| Nút **Cập nhật trạng thái DQG** bị mờ | Trang đang xem không có phiếu **Đã tiếp nhận**. |
| Hộp cập nhật báo chưa đăng nhập liên thông | Đăng nhập liên thông Dược quốc gia trên máy này rồi thử lại. |
| Đang chạy thì dừng, báo hết phiên | Đăng nhập lại rồi bấm nút lần nữa: chỉ các phiếu còn Đã tiếp nhận được hỏi tiếp. |
