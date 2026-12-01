---
title: "Hóa đơn điện tử từ cơ quan thuế"
menu:
  - "Thuế HKD → Quản lý hóa đơn điện tử từ CQ Thuế"
routes:
  - "/infoDataThue"
---

# Hóa đơn điện tử từ cơ quan thuế

<MoMenu />

## Dùng để làm gì

Lấy danh sách hóa đơn **mua vào** (nhà cung cấp xuất cho nhà thuốc) và **bán ra** từ hệ thống hóa đơn của cơ quan thuế. Từ hóa đơn mua vào, tạo luôn phiếu nhập hàng mà không cần file XML.

::: warning Chỉ dành cho cơ sở có xuất hóa đơn điện tử
Tính năng này chỉ dùng được ở cơ sở **có sử dụng xuất hóa đơn điện tử** (đã có tài khoản hệ thống hóa đơn của cơ quan thuế). Cơ sở chưa xuất hóa đơn điện tử thì nhập hàng bằng [file XML nhà cung cấp gửi](/nhap-hang/nhap-tu-hddt) hoặc [nhập thủ công](/nhap-hang/lap-phieu-nhap).
:::

<Anh src="/anh/thue-hkd/hddt-cqt-01.jpg" alt="Màn hóa đơn từ cơ quan thuế: bộ lọc bên trái, hộp Đăng nhập hệ thống thuế đòi mã captcha" />

## Tìm hóa đơn {#tim}

1. Chọn **Mua vào** hoặc **Bán ra**, kiểu hóa đơn, trạng thái, **thời gian**; có thể nhập **MST** người bán, **số hóa đơn**.
2. Bấm **Tìm hóa đơn**.
3. Phần mềm hỏi **mã captcha** của hệ thống thuế ngay khi mở màn (hộp **Đăng nhập hệ thống thuế**) và khi hết phiên: nhập đúng chữ trên ảnh rồi bấm **Tiếp tục**.

Tài khoản đăng nhập hệ thống hóa đơn của cơ quan thuế khai ở [Thông tin đơn vị](/tien-ich/don-vi-tai-khoan#thong-tin-don-vi).

## Tạo phiếu nhập từ hóa đơn {#tao-phieu-nhap}

Bấm **Xem chi tiết** ở hóa đơn mua vào. Hộp có 2 bước:

1. **Chi tiết hóa đơn**: người bán, các dòng hàng, dòng tổng theo hóa đơn. Sửa **Ngày nhập** (= ngày của phiếu nhập) nếu cần → **Tiếp**.
2. **Ghép sản phẩm**: chọn nhà cung cấp (hoặc để phần mềm tự tạo theo MST), gõ tìm sản phẩm cho từng dòng, chọn ĐVT, **+** thêm ĐVT lớn hơn; theo dõi **Đã ghép x/y**, dòng chưa ghép nền vàng → **Tạo phiếu nhập**.

Cách ghép giống hệt [Nhập từ hóa đơn điện tử (XML)](/nhap-hang/nhap-tu-hddt#buoc-2). Phiếu nhập tạo ra **chưa lưu**: bổ sung số lô, hạn dùng rồi **Lưu**. Dòng nào chưa ghép sẽ không vào phiếu.

<Anh src="/anh/thue-hkd/hddt-cqt-03.jpg" alt="Bước 2 Ghép sản phẩm: chọn sản phẩm và ĐVT cho từng dòng hóa đơn, đếm Đã ghép x/y" />

<Anh src="/anh/thue-hkd/hddt-cqt-02.jpg" alt="Hộp Chi tiết hóa đơn, bước 1: người bán, MST, số hóa đơn, Ngày nhập, các dòng hàng, nút Tiếp: Ghép sản phẩm" />

## Lỗi hay gặp

| Hiện tượng | Cách xử lý |
|---|---|
| Báo sai captcha | Nhập lại đúng chữ trên ảnh (phân biệt hoa thường); bấm làm mới ảnh nếu khó đọc. |
| Không lấy được hóa đơn | Kiểm tra tài khoản hệ thống thuế ở Thông tin đơn vị; hệ thống thuế có thể đang bận, thử lại sau. |
| Hóa đơn mới xuất chưa thấy | Hệ thống thuế cần thời gian cập nhật; thử lại sau hoặc dùng file XML. |
