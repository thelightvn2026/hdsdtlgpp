---
title: "Danh sách phiếu nhập"
menu:
  - "Tạo phiếu → Nhập hàng, nhà cung cấp → Danh sách phiếu nhập"
routes:
  - "/apply/importManage"
---

# Danh sách phiếu nhập

<MoMenu />

## Dùng để làm gì

Tìm lại phiếu nhập đã lưu để xem, in, sửa hoặc xóa. Xem tổng tiền nhập trong kỳ.

<Anh src="/anh/nhap-hang/danh-sach-phieu-nhap-01.jpg" alt="Danh sách phiếu nhập: cột lọc, bảng phiếu, dòng tổng cộng" />

## Tìm phiếu {#tim}

Cột lọc bên trái:

- **Thời gian**: Ngày / Khoảng ngày / Tháng / Quý / Năm.
- **Nhà cung cấp**.
- **Tìm phiếu**: theo tên nhà cung cấp, số phiếu, số hóa đơn.
- **Sản phẩm trong phiếu** (<kbd>F3</kbd>): tìm các phiếu có một mặt hàng.
- **Loại phiếu**: **Phiếu nhập** (gồm cả phiếu tồn đầu NTK) hoặc **Khách trả lại**. Phần mềm nhớ lựa chọn lần trước, nên kiểm tra ô này nếu danh sách không như mong đợi.
- **Người tạo**.
- Ô tích **Chỉ phiếu chưa liên thông**: phiếu chưa gửi lên Dược quốc gia.

Bấm **Tìm kiếm**. Dòng **TỔNG CỘNG** ở đáy bảng luôn hiện.
<!-- KIỂM TRA: lọc theo Nhà cung cấp đang chờ backend; cập nhật khi đã chạy. -->

## Xem nhanh, in, sửa {#xem-nhanh}

Bấm **Xem** trên dòng. Hộp xem nhanh hiện thông tin phiếu, trạng thái liên thông, các thuốc trong phiếu, tổng tiền. Từ hộp này:

- **In mã vạch**: in tem cho hàng của phiếu.
- **In phiếu**.
- **Sửa phiếu**: mở màn [phiếu nhập](/nhap-hang/lap-phieu-nhap#sua-phieu).

<Anh src="/anh/nhap-hang/danh-sach-phieu-nhap-02.jpg" alt="Hộp xem nhanh phiếu nhập" />

## Cập nhật trạng thái Dược quốc gia {#cap-nhat-trang-thai-dqg}

<span class="the the--dqg">Tài khoản liên thông DQG</span>

Sau khi gửi lên Dược quốc gia, phiếu nhập thường hiện nhãn vàng **Đã tiếp nhận**: DQG đã nhận nhưng chưa xử lý xong. Phần mềm không tự đổi nhãn này, cần hỏi lại DQG.

<Anh src="/anh/nhap-hang/danh-sach-phieu-nhap-03.jpg" alt="Hộp Cập nhật trạng thái DQG: số phiếu Đã tiếp nhận, thời gian ước tính, nút Bắt đầu" />

- **Một phiếu**: bấm nhãn **Đã tiếp nhận** trên dòng › xác nhận.
- **Cả trang đang xem**: bấm nút **Cập nhật trạng thái DQG (N)** trên bảng, N là số phiếu nhập Đã tiếp nhận trong trang.
  1. Hộp **Cập nhật trạng thái DQG** báo số phiếu và thời gian ước tính. Bấm **Bắt đầu**.
  2. Phần mềm hỏi DQG lần lượt từng phiếu, nghỉ 1 giây giữa các phiếu. Thanh tiến độ đếm **Đã liên thông**, **DQG vẫn đang xử lý**, **Lỗi** (kèm số phiếu và lý do).
  3. Muốn ngừng giữa chừng: bấm **Dừng**.
  4. Bấm **Đóng**: danh sách tải lại với trạng thái mới.

::: tip
Nút chỉ tính các phiếu trên **trang đang xem**. Nhiều trang thì chuyển trang rồi bấm tiếp, hoặc lọc **Thời gian** hẹp lại. Phiếu còn ở mục "DQG vẫn đang xử lý" thì để một lúc rồi chạy lại.
:::

## Xóa phiếu {#xoa}

<VideoHD id="91FumGkef1E" tieu-de="Xóa phiếu nhập" thoi-luong="0:56" />

Bấm **Xóa** trên dòng › xác nhận. Cần có quyền xóa. Hàng của phiếu bị trừ khỏi tồn kho. Phiếu đã có hàng **bán ra** thì không xóa được.

## Nút khác

- **+ Phiếu nhập**: lập phiếu mới.
- **Cập nhật trạng thái DQG (N)**: hỏi lại DQG cho các phiếu Đã tiếp nhận trên trang ([xem trên](#cap-nhat-trang-thai-dqg)).
- **Xuất Excel**: tải danh sách theo bộ lọc.
- **☰ Chọn cột**: mặc định ẩn Số phiếu, Ghi chú, Người tạo.

## Lỗi hay gặp

| Hiện tượng | Cách xử lý |
|---|---|
| Không tìm thấy phiếu vừa nhập | Kiểm tra **Thời gian** có gồm ngày nhập của phiếu; đặt các ô lọc khác về Tất cả. |
| Không có nút Xóa | Tài khoản chưa có quyền xóa phiếu nhập. |
| Không sửa được phiếu | Ngày của phiếu đã bị [khóa sổ](/tien-ich/don-vi-tai-khoan#khoa-so). |
| Nút **Cập nhật trạng thái DQG** bị mờ | Trang đang xem không có phiếu **Đã tiếp nhận**. |
| Hộp cập nhật báo chưa đăng nhập liên thông | Đăng nhập liên thông Dược quốc gia trên máy này rồi thử lại. |
| Đang chạy thì dừng, báo hết phiên | Đăng nhập lại rồi bấm nút lần nữa: chỉ các phiếu còn Đã tiếp nhận được hỏi tiếp. |
