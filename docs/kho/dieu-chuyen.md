---
title: "Điều chuyển hàng giữa các kho"
menu:
  - "Tạo phiếu → Kho hàng, thu chi → Điều chuyển hàng hóa"
routes:
  - "/apply/transferManage#danh-sach"
  - "/apply/transferUpdate#lap-phieu"
---

# Điều chuyển hàng giữa các kho

<MoMenu />

## Dùng để làm gì

Chuyển hàng từ chi nhánh (kho) này sang chi nhánh khác của cùng nhà thuốc. Phiếu cần được **duyệt** thì hàng mới sang kho nhận.

## Danh sách phiếu điều chuyển {#danh-sach}

<Anh src="/anh/kho/dieu-chuyen-01.jpg" alt="Danh sách phiếu điều chuyển" />

- Lọc **Thời gian**, **Kho chuyển**, **Kho nhận**, **Trạng thái**, **Sản phẩm**; ô tìm số phiếu.
- Mỗi dòng: **Xem**, **Hủy** (phiếu chưa duyệt). Bấm nhãn **Chờ duyệt** để mở phiếu.
- **☰ Chọn cột**.

## Lập phiếu điều chuyển {#lap-phieu}

1. **Số phiếu** tự sinh. **Chuyển từ kho** là kho đang đăng nhập; chọn **Chuyển đến kho** và **Ngày**.
2. Thêm hàng: <kbd>F3</kbd> tìm sản phẩm → **ĐVT** → **Số lô / HSD** (xem tồn từng lô) → **Số lượng** → <kbd>Enter</kbd>.
3. Sửa ĐVT, lô, số lượng, giá trong bảng. **Chuột phải** dòng: **Thêm ĐVT**, **Sửa sản phẩm**.
4. Bấm **Lưu** (<kbd>F6</kbd>) hoặc **Lưu & in** (<kbd>F7</kbd>). Phiếu ở trạng thái **Chờ duyệt**.

Nút khác: **In phiếu**, **In mã vạch** (in tem cho hàng của phiếu, xem [In mã vạch](/khai-bao/in-ma-vach)).

<Anh src="/anh/kho/dieu-chuyen-02.jpg" alt="Phiếu điều chuyển: kho chuyển, kho nhận, bảng hàng" />

## Duyệt phiếu {#duyet}

Người có quyền mở phiếu **Chờ duyệt** và bấm **Duyệt phiếu**. Hàng được trừ ở kho chuyển và cộng vào kho nhận. Phiếu đã duyệt **không sửa được**.

## Phím tắt

| Phím | Tác dụng |
|---|---|
| <kbd>F3</kbd> | Tìm sản phẩm |
| <kbd>Enter</kbd> | Thêm dòng |
| <kbd>F6</kbd> | Lưu |
| <kbd>F7</kbd> | Lưu & in |

## Lỗi hay gặp

| Hiện tượng | Cách xử lý |
|---|---|
| Kho nhận chưa thấy hàng | Phiếu chưa được duyệt. |
| Không thấy nút Duyệt phiếu | Tài khoản chưa có quyền duyệt điều chuyển. |
| Không sửa được phiếu | Phiếu đã duyệt. Lập phiếu điều chuyển ngược lại nếu chuyển nhầm. |
| Không thấy kho cần chuyển đến | Tài khoản chưa được gán chi nhánh đó, xem [Người dùng và phân quyền](/tien-ich/don-vi-tai-khoan#nguoi-dung). |
