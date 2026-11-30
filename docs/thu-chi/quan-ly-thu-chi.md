---
title: "Quản lý thu chi"
menu:
  - "Tạo phiếu → Kho hàng, thu chi → Quản lý thu chi"
routes:
  - "/apply/financialManage"
---

# Quản lý thu chi

<MoMenu />

## Dùng để làm gì

Ghi mọi khoản tiền vào, ra ngoài bán hàng và nhập hàng:

- **Thu nợ** khách hàng, **trả nợ** nhà cung cấp.
- **Chi phí khác**: tiền điện, nước, thuê nhà, lương…; **thu khác**.

Xem số dư đầu kỳ, tổng thu, tổng chi, số dư cuối kỳ và sổ quỹ.

<Anh src="/anh/thu-chi/quan-ly-thu-chi-01.jpg" alt="Màn quản lý thu chi: 4 thẻ số dư, bộ lọc, bảng phiếu" />

## Xem và tìm phiếu {#tim}

- **4 thẻ** đầu trang: **Số dư đầu kỳ**, **Tổng thu**, **Tổng chi**, **Số dư cuối kỳ**.
- **Loại phiếu**: Tất cả / Thu / Chi (bấm là tìm ngay).
- Lọc **Thời gian**, **HTTT**, **Nhóm thu chi**, **Người tạo**; ô tìm số phiếu, đối tượng ở đầu trang.
- Bảng: nhãn **Thu** / **Chi**, dòng **TỔNG CỘNG**. **Xem** mở hộp phiếu để sửa; **Xóa** (cần quyền).

## Thu chi công nợ {#thu-chi-cong-no}

Dùng khi khách trả nợ, hoặc nhà thuốc trả nợ nhà cung cấp.

1. Bấm **Thu chi công nợ**.
2. Chọn **Thu** (thu nợ khách) hoặc **Chi** (trả nợ NCC), chọn khách hàng / nhà cung cấp. Hộp hiện **công nợ hiện tại**.
3. Nhập **số tiền**, **HTTT**, ghi chú.
4. Bấm **Lưu** hoặc **Lưu & in**.

<Anh src="/anh/thu-chi/thu-chi-cong-no-01.jpg" alt="Hộp thu chi công nợ" />

## Thu chi khác {#thu-chi-khac}

Dùng cho tiền điện, thuê nhà, lương, thu thanh lý…

1. Bấm **Thu chi khác**, chọn **Thu** hoặc **Chi** (số phiếu tự sinh).
2. Nhập **đối tượng** (người nhận / người nộp), **địa chỉ**, chọn **nhóm thu chi** (xem [Nhóm thu chi](/khai-bao/nhom-thu-chi)), số tiền, HTTT.
3. Tích **Đưa vào báo cáo KQKD** nếu khoản này tính vào chi phí, thu nhập trong [Kết quả kinh doanh](/bao-cao/doanh-thu-lai-lo#ket-qua-kinh-doanh).
4. Bấm **Lưu** hoặc **Lưu & in**.

## Sổ quỹ (bản PRO) {#so-quy}

<span class="the the--pro">Bản PRO</span>

- **Sổ quỹ tiền mặt** (mẫu S2e-HKD-TM) và **Sổ tiền gửi ngân hàng** (mẫu S2e-HKD-NH).
- Chọn **HTTT** trước (tiền mặt hoặc chuyển khoản), rồi chọn sổ ở ô **Sổ quỹ kế toán**.

**Xuất Excel**: tải danh sách phiếu theo bộ lọc. **☰ Chọn cột** để ẩn, hiện cột.

## Lỗi hay gặp

| Hiện tượng | Cách xử lý |
|---|---|
| Hộp công nợ hiện nợ 0 | Khách / NCC chưa có nợ, hoặc chưa nhập [nợ đầu kỳ](/khai-bao/khach-hang#no-dau-ky). |
| Chi phí không lên báo cáo KQKD | Phiếu chưa tích **Đưa vào báo cáo KQKD**. |
| Sổ quỹ tiền mặt có cả tiền chuyển khoản | Kiểm tra [hình thức thanh toán](/khai-bao/hinh-thuc-thanh-toan) đã chọn đúng loại Tiền mặt / Chuyển khoản. |
| Không xóa được phiếu | Cần quyền xóa, hoặc ngày đã [khóa sổ](/tien-ich/don-vi-tai-khoan#khoa-so). |
