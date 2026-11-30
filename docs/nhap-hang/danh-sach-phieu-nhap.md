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

## Xóa phiếu {#xoa}

Bấm **Xóa** trên dòng › xác nhận. Cần có quyền xóa. Hàng của phiếu bị trừ khỏi tồn kho.

## Nút khác

- **+ Phiếu nhập**: lập phiếu mới.
- **Xuất Excel**: tải danh sách theo bộ lọc.
- **☰ Chọn cột**: mặc định ẩn Số phiếu, Ghi chú, Người tạo.

## Lỗi hay gặp

| Hiện tượng | Cách xử lý |
|---|---|
| Không tìm thấy phiếu vừa nhập | Kiểm tra **Thời gian** có gồm ngày nhập của phiếu; đặt các ô lọc khác về Tất cả. |
| Không có nút Xóa | Tài khoản chưa có quyền xóa phiếu nhập. |
| Không sửa được phiếu | Ngày của phiếu đã bị [khóa sổ](/tien-ich/don-vi-tai-khoan#khoa-so). |
