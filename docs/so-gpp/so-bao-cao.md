---
title: "Sổ tự lập từ dữ liệu nhập, bán"
menu:
  - "Sổ GPP → Nhập và bảo quản thuốc → Kiểm nhập / Kiểm soát chất lượng"
  - "Sổ GPP → Bán thuốc, khách hàng → Bán theo đơn / Thuốc KS đặc biệt / Bệnh nhân"
routes:
  - "/reportGpp/reportMedicineEntryBook#kiem-nhap-thuoc"
  - "/reportGpp/reportQuanlityControl#kiem-soat-chat-luong"
  - "/reportGpp/reportTrackingPatient#theo-doi-benh-nhan"
  - "/reportGpp/reportTrackPrescripDrug#ban-theo-don"
  - "/reportGpp/trackingSpecialPharma#thuoc-kiem-soat-dac-biet"
---

# Sổ tự lập từ dữ liệu nhập, bán

<MoMenu />

## Dùng để làm gì

Các sổ này **không phải ghi tay**: phần mềm tự lập từ phiếu nhập, hóa đơn bán. Chỉ cần chọn thời gian, xem và xuất Excel để in.

Cách lọc, xuất Excel giống các báo cáo: xem [Cách xem một báo cáo](/bao-cao/cach-xem-bao-cao).

::: tip Muốn sổ đầy đủ?
Sổ chỉ đúng khi dữ liệu nhập, bán đầy đủ: phiếu nhập có số lô, hạn dùng, nhà cung cấp; hóa đơn bán theo đơn có chọn bác sĩ, khách hàng (xem [Bán theo đơn thuốc](/ban-hang/ban-theo-don)).
:::

## Sổ kiểm nhập thuốc {#kiem-nhap-thuoc}

Liệt kê thuốc đã nhập: số lô, hạn dùng, nhà cung cấp, nhận xét cảm quan…

- Lọc: **Thời gian**, **Kho**, **Sản phẩm**, **Nhà cung cấp**, **Nhóm**, **Vị trí**, **Nhân viên**, **HTTT**.
- Các ô lọc bật / tắt được trong **☰ Chọn cột**.

<Anh src="/anh/so-gpp/kiem-nhap-01.jpg" alt="Sổ kiểm nhập thuốc" />

## Kiểm soát chất lượng định kỳ {#kiem-soat-chat-luong}

Danh sách thuốc tồn kho để kiểm tra chất lượng định kỳ.

- Lọc: **Thời gian**, **Kho**, **Nhóm SP**, **Sản phẩm**.
- **Liên thông tồn kho** (tài khoản liên thông DQG).
- Chọn cột giá trong **☰ Chọn cột**.

## Theo dõi bệnh nhân {#theo-doi-benh-nhan}

Các lần khách hàng mua thuốc, để theo dõi người bệnh.

- Lọc: **Thời gian**, **Kho**, **Sản phẩm**, **Khách hàng**.

## Bán thuốc theo đơn / không theo đơn {#ban-theo-don}

- Lọc như sổ Theo dõi bệnh nhân, thêm **Loại bán**:
  - **Bán theo đơn**: chọn thêm **Bác sĩ kê đơn** nếu cần.
  - **Bán không theo đơn**.

## Thuốc kiểm soát đặc biệt {#thuoc-kiem-soat-dac-biet}

Sổ nhập – xuất – tồn cho thuốc phải kiểm soát đặc biệt. Cách dùng giống [Thẻ kho](/bao-cao/kho-hang#the-kho): chọn sản phẩm (<kbd>F3</kbd>), có thể chọn lô, **Xem báo cáo**, **Xuất Excel**.

## Lỗi hay gặp

| Hiện tượng | Cách xử lý |
|---|---|
| Sổ bán theo đơn thiếu hóa đơn | Hóa đơn đó chưa ghi bác sĩ / đơn thuốc. Mở hóa đơn, bấm **Bán theo đơn** để bổ sung. |
| Sổ kiểm nhập thiếu số lô, hạn | Phiếu nhập thiếu thông tin. Sửa phiếu nhập. |
