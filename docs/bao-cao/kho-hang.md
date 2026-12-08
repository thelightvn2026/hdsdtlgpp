---
title: "Báo cáo kho hàng"
menu:
  - "Báo cáo → Kho hàng"
routes:
  - "/apply/inventoryProduct#ton-kho"
  - "/report/ReportImportExportRest#nhap-xuat-ton"
  - "/report/ReportStockCard#the-kho"
  - "/report/ReportNearDateOutStock#can-date-sap-het"
  - "/report/ReportAdjustmentInventoryImportExport#dieu-chinh-kiem-ke"
  - "/report/reportTransferManage#dieu-chuyen-kho"
---

# Báo cáo kho hàng

<MoMenu />

Cách lọc, xuất Excel, chọn cột giống nhau ở mọi báo cáo: xem [Cách xem một báo cáo](/bao-cao/cach-xem-bao-cao).

## Tồn kho {#ton-kho}

**Dùng để**: xem số lượng, giá trị hàng đang còn.

- Lọc: **Kho**, **Sản phẩm** (<kbd>F3</kbd>), **Từ khóa**, **Nhóm**, **Vị trí**, **Nhà cung cấp**, **Loại dữ liệu** (nếu có quyền).
- Tích **Xem theo lô** để xem từng lô, hạn dùng.

<Anh src="/anh/bao-cao/ton-kho-01.jpg" alt="Báo cáo tồn kho" />

## Nhập – xuất – tồn {#nhap-xuat-ton}

**Dùng để**: xem trong kỳ mỗi mặt hàng tồn đầu bao nhiêu, nhập, xuất bao nhiêu, tồn cuối bao nhiêu.

- Lọc: **Thời gian**, **Kho** (chọn 1 kho), **Sản phẩm**, **Nhóm**, **Vị trí**.
- Bảng 2 tầng: Tồn đầu / Nhập / Xuất / Tồn cuối, mỗi phần có số lượng và tiền.
- **Xuất Excel** theo file mẫu của hệ thống.

## Thẻ kho {#the-kho}

**Dùng để**: xem lịch sử nhập, xuất của **một** sản phẩm (= Sổ theo dõi chi tiết nhập xuất tồn thuốc, cũng có trong Sổ GPP).

1. **Bắt buộc** chọn sản phẩm (<kbd>F3</kbd>); có thể chọn thêm lô.
2. Bấm **Xem báo cáo**.
3. Cột **Chứng từ N/X**: bấm số phiếu để mở phiếu.

- **Xuất Excel** thẻ kho.
- **In sổ**: in thẻ kho của sản phẩm đang chọn (A4 dọc), theo các cột đang hiện trong **☰ Chọn cột**. Xem [cách in sổ](/so-gpp/so-bao-cao#in-so).
- **Mẫu sổ ▾**: Sổ nhập xuất tồn thuốc kiểm soát đặc biệt; S2d-HKD <span class="the the--pro">Bản PRO</span>.

<Anh src="/anh/bao-cao/the-kho-01.jpg" alt="Thẻ kho của một sản phẩm" />

## Hàng cận date – sắp hết {#can-date-sap-het}

**Dùng để**: biết lô nào sắp hết hạn để bán trước hoặc trả nhà cung cấp; hàng nào sắp hết để đặt thêm.

- Nút **Hàng cận date**: nhập số **tháng** hạn dùng còn lại (vd 6). Lô đã hết hạn có nhãn đỏ.
- Nút **Hàng sắp hết**: hàng có tồn ≤ **tồn tối thiểu** hiện chữ đỏ. Tích ô ẩn các sản phẩm chưa đặt tồn tối thiểu.
- Trang chủ có thẻ **Hàng cận date**, bấm vào là mở báo cáo này.

Tồn tối thiểu đặt trong [form hàng hóa](/khai-bao/them-sua-hang-hoa).

## Điều chỉnh kiểm kê – xuất hủy {#dieu-chinh-kiem-ke}

**Dùng để**: xem số lượng đã tăng, giảm sau [kiểm kê](/kho/kiem-ke) và hàng đã xuất hủy.

- Nút **Nhập điều chỉnh** (hàng thừa, theo nhà cung cấp) / **Xuất điều chỉnh** (hàng thiếu, theo khách).
- Tích **Xem xuất hủy** để xem các phiếu xuất hủy.
- Mỗi ngày một dòng tiêu đề, bên dưới là các dòng hàng.

## Điều chuyển kho {#dieu-chuyen-kho}

**Dùng để**: xem hàng đã chuyển giữa các chi nhánh.

- Lọc: **Thời gian**, **Từ kho**, **Đến kho**, **Trạng thái**, **Sản phẩm**, **Số phiếu**.
- Mỗi phiếu có dòng đầu (kho chuyển › kho nhận, nhãn **Chờ duyệt** / **Đã duyệt**), bên dưới là các dòng hàng.

## Lỗi hay gặp

| Hiện tượng | Cách xử lý |
|---|---|
| Thẻ kho trống | Chưa chọn sản phẩm. |
| Tồn kho âm | Bán trước khi nhập, hoặc nhập sai ĐVT. Lập phiếu nhập bổ sung hoặc [kiểm kê](/kho/kiem-ke). |
| Hàng sắp hết không ra sản phẩm nào | Sản phẩm chưa đặt tồn tối thiểu. |
