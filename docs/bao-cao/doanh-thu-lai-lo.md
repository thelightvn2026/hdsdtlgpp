---
title: "Doanh thu, lãi lỗ"
menu:
  - "Báo cáo → Doanh thu, lãi lỗ"
routes:
  - "/report/reportProfit#lai-lo"
  - "/report/ReportResultBussiness#ket-qua-kinh-doanh"
  - "/report/reportExportDetail#xuat-hang"
  - "/report/ReportBalanceIncurred#can-doi-phat-sinh"
---

# Doanh thu, lãi lỗ

<MoMenu />

Cách lọc, xuất Excel, chọn cột giống nhau ở mọi báo cáo: xem [Cách xem một báo cáo](/bao-cao/cach-xem-bao-cao).

## Lãi lỗ {#lai-lo}

**Dùng để**: xem lãi (lỗ) theo từng mặt hàng bán ra = doanh thu − giá vốn.

- Lọc: **Thời gian**, **Kho**, **Khách hàng**, **Sản phẩm**, **NV bán**, **Nhóm**, **Vị trí**.
- Tích **Tính cả hàng khách trả lại** để trừ hàng trả lại khỏi doanh thu.
- Số lãi chữ **xanh**, lỗ chữ **đỏ**.

<Anh src="/anh/bao-cao/lai-lo-01.jpg" alt="Báo cáo lãi lỗ" />

## Kết quả kinh doanh {#ket-qua-kinh-doanh}

**Dùng để**: xem bức tranh kinh doanh của kỳ.

- Lọc: **Thời gian**, **Kho**.
- Bảng chỉ tiêu: doanh thu, chiết khấu, giá vốn, **lợi nhuận gộp**, chi phí, thu nhập khác, **lợi nhuận ròng**.
- Ô tổng: Doanh thu / LN gộp / LN ròng.
- Chi phí, thu nhập khác lấy từ các phiếu [thu chi khác](/thu-chi/quan-ly-thu-chi#thu-chi-khac) có tích **Đưa vào báo cáo KQKD**.

<Anh src="/anh/bao-cao/ket-qua-kinh-doanh-01.jpg" alt="Báo cáo kết quả kinh doanh" />

## Xuất hàng {#xuat-hang}

**Dùng để**: xem hàng đã bán ra.

- **Kiểu xem**: **Tổng hợp** (gộp theo sản phẩm) hoặc **Chi tiết phiếu (HĐ)** (từng hóa đơn; dòng đầu phiếu tô xanh, cột Ngày và Khách cố định khi cuộn ngang).
- <span class="the the--pro">Bản PRO</span> nút **Mẫu sổ thuế**: Sổ chi tiết doanh thu.

## Cân đối phát sinh {#can-doi-phat-sinh}

**Dùng để**: đối chiếu tiền vào, tiền ra trong kỳ (như sổ quỹ tổng hợp).

- Lọc: **Thời gian**, **Kho**, **Nhân viên**, **HTTT**.
- Cột: Doanh thu, Thu bán hàng, Thu khác, **Tổng thu**, Nhập hàng, Khách trả lại, Chi nhập hàng, Chi khác, **Tổng chi**, **Còn lại**.
- Dùng cuối ca để đối chiếu tiền mặt theo nhân viên.

## Lỗi hay gặp

| Hiện tượng | Cách xử lý |
|---|---|
| Lãi âm bất thường | Giá nhập của sản phẩm sai, hoặc bán nhầm đơn vị. Kiểm tra phiếu nhập và [tỉ lệ quy đổi](/khai-bao/them-sua-hang-hoa#don-vi-tinh). |
| KQKD không có chi phí | Các phiếu chi chưa tích **Đưa vào báo cáo KQKD**. |
| Doanh thu lệch giữa các báo cáo | Kiểm tra cùng thời gian, cùng kho và ô **Tính cả hàng khách trả lại**. |
