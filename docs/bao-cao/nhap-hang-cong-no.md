---
title: "Nhập hàng, công nợ"
menu:
  - "Báo cáo → Nhập hàng, công nợ"
routes:
  - "/report/reportImportDetail#nhap-hang"
  - "/report/reportImportExportReturn#hang-tra-lai"
  - "/report/reportDebtDetail#chi-tiet-cong-no"
  - "/report/reportDebt#tong-hop-doanh-thu-cong-no"
---

# Nhập hàng, công nợ

<MoMenu />

Cách lọc, xuất Excel, chọn cột giống nhau ở mọi báo cáo: xem [Cách xem một báo cáo](/bao-cao/cach-xem-bao-cao).

## Nhập hàng {#nhap-hang}

**Dùng để**: xem hàng đã nhập trong kỳ.

- **Kiểu xem**: **Tổng hợp** (gộp theo sản phẩm) hoặc **Chi tiết phiếu (HĐ)** (từng phiếu; dòng đầu phiếu tô xanh, cột Ngày và Nhà cung cấp cố định khi cuộn ngang).
- Cột Số phiếu mặc định ẩn, bật trong **☰ Chọn cột**.

<Anh src="/anh/bao-cao/nhap-hang-01.jpg" alt="Báo cáo nhập hàng, kiểu chi tiết phiếu" />

## Hàng trả lại {#hang-tra-lai}

**Dùng để**: xem hàng khách trả lại và hàng trả nhà cung cấp.

- Nút **Khách trả lại** / **Trả hàng NCC**.
- Lọc: **Thời gian**, **Kho**, **Từ khóa**, **Nhân viên**.

## Chi tiết công nợ {#chi-tiet-cong-no}

**Dùng để**: đối chiếu công nợ với **một** khách hàng hoặc nhà cung cấp.

1. Chọn **Nhà cung cấp** hoặc **Khách hàng** (bắt buộc).
2. Chọn thời gian, bấm **Xem báo cáo**.
3. Bảng: dòng **Tồn đầu**, từng phiếu phát sinh nợ và phiếu thanh toán, dòng **Tổng cộng**, **Tồn cuối**.

<Anh src="/anh/bao-cao/chi-tiet-cong-no-01.jpg" alt="Chi tiết công nợ của một khách hàng" />

## Tổng hợp doanh thu – công nợ {#tong-hop-doanh-thu-cong-no}

**Dùng để**: xem toàn bộ khách hàng / nhà cung cấp đang nợ bao nhiêu.

- Nút **Nhà cung cấp** / **Khách hàng**.
- Cột: **Dư đầu kỳ**, **Phát sinh** (với khách là Doanh thu), **Thanh toán**, **Nợ trong kỳ** (khách), **Nợ cuối kỳ**, điểm tích lũy.
- Với khách hàng có thêm lọc: doanh thu từ – đến, kho, **Đã tải App**, **Chỉ khách còn nợ**.
- Tích chọn khách đã tải App → **Gửi thông báo (n)** để nhắc nợ hoặc chăm sóc khách.

## Lỗi hay gặp

| Hiện tượng | Cách xử lý |
|---|---|
| Chi tiết công nợ trống | Chưa chọn khách / nhà cung cấp. |
| Nợ đầu kỳ sai | Kiểm tra [nợ đầu kỳ](/khai-bao/nha-cung-cap#no-dau-ky) đã nhập ở danh mục. |
| Khách đã trả mà vẫn còn nợ | Tiền trả chưa lập phiếu [thu chi công nợ](/thu-chi/quan-ly-thu-chi#thu-chi-cong-no). |
