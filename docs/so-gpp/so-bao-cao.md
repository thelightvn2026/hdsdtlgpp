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
hoi:
  - "In sổ GPP"
  - "In sổ kiểm nhập, sổ bán thuốc theo đơn ra giấy"
---

# Sổ tự lập từ dữ liệu nhập, bán

<MoMenu />

## Dùng để làm gì

Các sổ này **không phải ghi tay**: phần mềm tự lập từ phiếu nhập, hóa đơn bán. Chỉ cần chọn thời gian, xem, rồi bấm **In sổ** để in ra giấy (hoặc **Xuất Excel**).

Cách lọc, xuất Excel giống các báo cáo: xem [Cách xem một báo cáo](/bao-cao/cach-xem-bao-cao).

::: tip Muốn sổ đầy đủ?
Sổ chỉ đúng khi dữ liệu nhập, bán đầy đủ: phiếu nhập có số lô, hạn dùng, nhà cung cấp; hóa đơn bán theo đơn có chọn bác sĩ, khách hàng (xem [Bán theo đơn thuốc](/ban-hang/ban-theo-don)).
:::

## In sổ {#in-so}

Nút **In sổ** (biểu tượng máy in, cạnh **Xuất Excel**) in sổ ngay trên trình duyệt, không cần mở Excel. Có ở mọi sổ trong menu **Sổ GPP** và ở **Thẻ kho**.

1. Chọn bộ lọc (thời gian, kho…), bấm **Xem sổ** để kiểm tra.
2. Bấm **☰ Chọn cột**, bỏ tích các cột không cần in. **Cột đang ẩn thì không in.** Lựa chọn cột được nhớ trên máy này cho lần sau.
3. Bấm **In sổ**. Hộp in của trình duyệt mở ra: chọn máy in (hoặc **Lưu dưới dạng PDF**), rồi bấm **In**.

<Anh src="/anh/so-gpp/in-so-chon-cot.jpg" alt="Nút In sổ và hộp Chọn cột: nhóm Cột hiển thị / cột in" />

Bản in gồm:

- Tên, địa chỉ nhà thuốc; tên sổ; khoảng thời gian đang lọc.
- **Toàn bộ** các dòng theo bộ lọc, không chỉ trang đang xem trên màn hình.
- Ngày in và chỗ ký **Người lập**, **Dược sĩ phụ trách chuyên môn**.
- Khổ A4 ngang. Sổ nhiều cột thì chữ tự nhỏ lại cho vừa trang; muốn chữ to hơn, bỏ bớt cột trong **☰ Chọn cột**.

<Anh src="/anh/so-gpp/in-so-mau.jpg" alt="Bản in mẫu Sổ nhập thuốc (dữ liệu minh họa)" />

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

**In sổ** in sổ của sản phẩm đang chọn, khổ **A4 dọc**. Đầu sổ ghi tên hàng (chữ đậm), đơn vị tính, hoạt chất, số đăng ký, nhà sản xuất; dòng **Tồn đầu kỳ** in đậm.

## Lỗi hay gặp

| Hiện tượng | Cách xử lý |
|---|---|
| Sổ bán theo đơn thiếu hóa đơn | Hóa đơn đó chưa ghi bác sĩ / đơn thuốc. Mở hóa đơn, bấm **Bán theo đơn** để bổ sung. |
| Sổ kiểm nhập thiếu số lô, hạn | Phiếu nhập thiếu thông tin. Sửa phiếu nhập. |
| Bấm **In sổ** báo "Không có dữ liệu để in" | Bộ lọc không có dòng nào. Đổi **Thời gian** hoặc bỏ bớt ô lọc, bấm **Xem sổ** lại. |
| Bản in thiếu cột | Cột đó đang ẩn. Bấm **☰ Chọn cột**, tích lại cột cần in. |
| Bản in chữ quá nhỏ | Sổ đang hiện nhiều cột. Bỏ bớt cột không cần trong **☰ Chọn cột** rồi in lại. |
