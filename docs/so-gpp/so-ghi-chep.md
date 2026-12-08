---
title: "Sổ ghi chép (khiếu nại, tác dụng phụ, thu hồi, bảo quản)"
menu:
  - "Sổ GPP → Bán thuốc, khách hàng → Khiếu nại / Tác dụng phụ"
  - "Sổ GPP → Nhập và bảo quản thuốc → Thu hồi – đình chỉ / Vi phạm bảo quản"
routes:
  - "/reportGpp/reportComplaintCustomer#khieu-nai"
  - "/reportGpp/reportDrugSideEffect#tac-dung-phu"
  - "/reportGpp/reportWithDrawSuspensionCirculationDrug#thu-hoi-dinh-chi"
  - "/reportGpp/reportErrorCondition#vi-pham-bao-quan"
---

# Sổ ghi chép

<MoMenu />

## Dùng để làm gì

Bốn sổ theo chuẩn GPP mà nhà thuốc **tự ghi** khi có sự việc. Phần mềm lưu lại; khi đoàn kiểm tra đến, bấm **In sổ** để in ra giấy (hoặc **Xuất Excel**).

## Cách dùng chung cho 4 sổ {#cach-dung}

1. Chọn **Thời gian**, nhập **Từ khóa** nếu cần → **Xem sổ**.
2. Bấm **Thêm mới**. Hộp nhập chia nhóm; ô có dấu * là bắt buộc. Bấm **Lưu** (hoặc **Thoát**, ✕, <kbd>Esc</kbd> để đóng).
3. Sửa: bấm **Sửa** ở cột trái. Xóa: bấm thùng rác.
4. **In sổ**: in toàn bộ sổ theo bộ lọc, theo các cột đang hiện (bỏ cột không cần ở nút **☰ Chọn cột**). Xem [cách in sổ](/so-gpp/so-bao-cao#in-so).
5. **Xuất Excel**: tải toàn bộ sổ theo bộ lọc ra file Excel.

<Anh src="/anh/so-gpp/so-ghi-chep-01.jpg" alt="Sổ ghi chép: bộ lọc, nút Thêm mới, bảng" />

## Sổ theo dõi khiếu nại của khách hàng {#khieu-nai}

Ghi lại khiếu nại của khách (về thuốc, giá, thái độ phục vụ…) và cách nhà thuốc đã xử lý.

Các ô trong hộp Thêm mới: **Ngày** *, **Họ tên khách hàng** *, Địa chỉ, điện thoại, Nội dung khiếu nại, Người nhận thông tin, Hướng xử trí.

## Sổ theo dõi tác dụng phụ của thuốc {#tac-dung-phu}

Ghi lại phản ứng có hại của thuốc mà khách báo lại: người bệnh, thuốc nghi ngờ, biểu hiện, cách xử trí.

Các ô: **Ngày phản ánh** *, **Họ tên bệnh nhân, tuổi** *, Địa chỉ, điện thoại, **Tên thuốc, nồng độ, hàm lượng** *, Số lô – hạn dùng, Nhà sản xuất, Dấu hiệu phản ứng, Người nhận, Hướng xử lý.

## Sổ theo dõi thu hồi – đình chỉ lưu hành {#thu-hoi-dinh-chi}

Ghi các công văn thu hồi, đình chỉ thuốc và việc nhà thuốc đã kiểm tra, thu hồi.

Sổ này có thêm:

- **Tra cứu công văn**: mở trang tra cứu công văn thu hồi (trang ngoài).
- **Tải mẫu nhập** → điền → **Nhập từ Excel**: nhập nhiều dòng một lúc.
- Cột **Số – Cơ quan ban hành văn bản**.

Các ô: **Ngày** *, **Số – Cơ quan ban hành văn bản** *, **Tên thuốc, nồng độ, hàm lượng, SĐK** *, Số lô, hạn dùng, Hãng SX, nhập khẩu, Đã mua, Đã bán, Còn tồn, Thu hồi từ khách, Tên khách hàng, Địa chỉ, Người nhận, Hướng xử lý, Lý do.

## Sổ theo dõi vi phạm điều kiện bảo quản {#vi-pham-bao-quan}

Ghi những lần nhiệt độ, độ ẩm vượt mức cho phép và cách xử lý.

Các ô: **Thời gian** *, Nhiệt độ, Độ ẩm, Cách xử lý, Kết quả.

## Lỗi hay gặp

| Hiện tượng | Cách xử lý |
|---|---|
| Không lưu được | Còn ô có dấu * chưa nhập. |
| Excel, bản in thiếu dòng | Kiểm tra **Thời gian** và **Từ khóa** đang lọc. |
| Bản in thiếu cột | Cột đó đang ẩn. Bấm **☰ Chọn cột**, tích lại cột cần in. |
