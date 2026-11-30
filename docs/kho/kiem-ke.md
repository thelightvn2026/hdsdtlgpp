---
title: "Kiểm kê tồn kho"
menu:
  - "Tạo phiếu → Kho hàng, thu chi → Kiểm kê tồn kho"
routes:
  - "/apply/inventoryManage#danh-sach-dot"
  - "/apply/inventoryPeriodicAdd#dem-hang"
  - "/apply/inventoryPeriodic#dem-hang"
---

# Kiểm kê tồn kho

<MoMenu />

## Dùng để làm gì

Đếm hàng thực tế trên kệ, so với số trên phần mềm, rồi **áp dụng** để phần mềm sửa tồn kho theo số đếm. Nên kiểm kê định kỳ (tháng, quý) hoặc khi nghi lệch kho.

## Danh sách đợt kiểm kê {#danh-sach-dot}

<Anh src="/anh/kho/kiem-ke-01.jpg" alt="Danh sách đợt kiểm kê" />

- Lọc thời gian ở cột trái.
- Bảng có cột **Trước kiểm kê**, **Chênh lệch**, **Sau kiểm kê**.
- Bấm nhãn **Kiểm kê** ở một dòng để mở lại màn đếm của đợt đó.

**Tạo đợt mới**: bấm **Đợt kiểm kê mới** → nhập **Tên đợt**, **Ngày**, **Ghi chú** → **Lưu & bắt đầu kiểm kê**. Màn đếm mở ở tab mới.

## Màn đếm hàng {#dem-hang}

Đầu màn có dải xanh ghi **Kiểm kê tồn kho · tên đợt · ngày**, và 2 tab: **1. Đang kiểm kê**, **2. Đã áp dụng kiểm kê**. Dải vàng dưới tiêu đề nhắc: **đang kiểm kê thì không thêm ĐVT nhỏ hơn** cho sản phẩm ở thiết bị khác, để tránh sai số.

<Anh src="/anh/kho/kiem-ke-02.jpg" alt="Màn đếm hàng, tab Đang kiểm kê" />

### 1. Đưa sản phẩm vào đợt kiểm kê

| Cách | Dùng khi |
|---|---|
| Ô **Tìm** (<kbd>F3</kbd>) | Đếm từng sản phẩm |
| **Chọn nhiều SP** | Đếm cả nhóm, cả vị trí: lọc loại SP, nhóm, vị trí… → **Tìm** → **Thêm N sản phẩm vào kiểm kê** (chỉ thêm các sản phẩm ở trang đang hiện) |
| **Thêm lô** | Tìm thấy lô chưa có trên phần mềm |
| **Thêm sản phẩm mới ▾** | Hàng chưa có trong danh mục (thêm mới / từ thư viện) |

### 2. Nhập số đếm

1. Nhập **SL thực tế** ở từng dòng lô. Dòng màu xám là **chưa đếm**.
2. Góc trên hiện **N thay đổi chưa lưu**. Bấm **Lưu tạm** thường xuyên để không mất số.
3. Hàng không còn trên kệ: bấm **Chưa đếm → 0** để đưa mọi lô chưa đếm về 0 (dùng khi đã đếm hết, chắc chắn phần còn lại là hết hàng).

### 3. Áp dụng kiểm kê

Bấm **Áp dụng kiểm kê** › xác nhận.

- Chỉ sản phẩm **đã đếm** được áp dụng và chuyển sang tab **2. Đã áp dụng kiểm kê**.
- Sản phẩm **chưa đếm** vẫn ở tab 1, đếm tiếp và áp dụng lần sau.

### Tab "2. Đã áp dụng kiểm kê"

Lọc sản phẩm, nhóm, vị trí, Liên thông DQG. Dòng **Tổng cộng** cố định; cột **Áp dụng lúc** cho biết thời điểm áp dụng.

### Excel và tiện ích

- **Excel** (cả 2 tab): file có tên nhà thuốc, tiêu đề, cột tiếng Việt; lô chưa đếm để trống. Có thể in ra để đếm trên giấy.
- **☰ Chọn cột**, **Tải lại**.

## Phím tắt

| Phím | Tác dụng |
|---|---|
| <kbd>F3</kbd> | Vào ô Tìm sản phẩm |

## Lỗi hay gặp

| Hiện tượng | Cách xử lý |
|---|---|
| Đóng tab mất số đã đếm | Số chỉ được giữ sau khi bấm **Lưu tạm**. Lưu tạm thường xuyên. |
| "Chọn nhiều SP" không thêm hết | Chỉ thêm sản phẩm ở trang đang hiện. Chuyển trang rồi bấm thêm tiếp. |
| Áp dụng xong tồn kho bị về 0 hàng loạt | Có thể đã bấm **Chưa đếm → 0** khi chưa đếm xong. Kiểm tra tab 2 và báo người quản lý. |
| Muốn xem chênh lệch đã điều chỉnh | Xem [Báo cáo điều chỉnh kiểm kê](/bao-cao/kho-hang#dieu-chinh-kiem-ke). |
