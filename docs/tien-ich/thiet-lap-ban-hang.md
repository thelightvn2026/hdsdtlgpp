---
title: "Thiết lập bán hàng"
menu:
  - "Tiện ích → Thiết lập bán hàng"
routes:
  - "/sercurity/setting#thiet-lap-chung"
  - "/extention/bankPartner#thanh-toan"
  - "/declare/settingPoint#tich-diem"
  - "/declare/teamplatePrint#mau-in"
  - "/declare/instruction#in-hdsd"
---

# Thiết lập bán hàng

<MoMenu />

Mục **Thêm sản phẩm từ Excel** trong nhóm này: xem [Thêm sản phẩm từ Excel](/khai-bao/them-tu-excel).

## Thiết lập chung {#thiet-lap-chung}

Các tùy chọn áp dụng cho cả nhà thuốc. Bảng có 2 cột **Cài đặt** và **Giá trị cài đặt**; ô tìm ở đầu trang (<kbd>Enter</kbd>), nút thêm, **Sửa** / **Xóa** trên từng dòng.

Một số thiết lập hay dùng:

| Cài đặt | Tác dụng |
|---|---|
| **Bán tồn kho không vượt số lượng tổng** | Không cho bán quá số đang tồn |
| **Tự động tính giá bán lẻ theo tỉ lệ quy đổi của ĐVT gốc** | Giá các ĐVT lớn tự tính từ giá ĐVT gốc |
| **Ẩn các cột trên phiếu nhập** | Ẩn cột (vd Giá bán buôn) ở màn Nhập hàng |
| **Thiết lập số tiền thanh toán** | Cách điền sẵn số tiền khách trả |
| **In phiếu điều chuyển dạng A6** | Khổ in phiếu điều chuyển |
| **Tạo hóa đơn điện tử cho mobile** | Cho phép tạo HĐĐT từ App điện thoại |
| **SĐT nhà thuốc**, **Địa chỉ nhà thuốc** | Thông tin in trên phiếu |

Muốn đổi: bấm **Sửa** ở dòng, chọn hoặc nhập giá trị, lưu.
<!-- KIỂM TRA: ý nghĩa chính xác "Thiết lập số tiền thanh toán" (viết theo tên cài đặt). -->

## Thiết lập thanh toán (QR ngân hàng) {#thanh-toan}

Liên kết tài khoản ngân hàng để màn Bán hàng hiện **mã QR** đúng số tiền.

1. Bấm **Đăng ký tài khoản** (BIDV): số tài khoản, tên chủ tài khoản **không dấu**, CCCD, SĐT nhận OTP, tích **Mặc định**, tích đồng ý điều khoản → **Đăng ký**.
2. Ở dòng tài khoản, bấm **Liên kết ngân hàng**, nhập mã **OTP** ngân hàng gửi về điện thoại.
3. Dùng **Hủy liên kết**, **Sửa**, **Xóa** khi cần.

::: warning
Mã OTP do chủ tài khoản tự nhận và tự nhập. Không đọc OTP cho người khác.
:::

## Thiết lập tích điểm {#tich-diem}

Mở ở tab mới, gồm 2 tab:

- **Quy đổi điểm**: **Thêm quy đổi**: bao nhiêu tiền mua hàng được 1 điểm, 1 điểm đổi được bao nhiêu tiền. Quy đổi đang dùng có nhãn **Đang áp dụng**.
- **Sản phẩm đổi điểm**: lọc, tích sản phẩm, nhập **số điểm**, chọn **ĐVT** → **Lưu lại**. Khách đổi ở Bán hàng bằng nút [giỏ hàng](/ban-hang/don-mau-doi-diem-phong-kham#doi-diem).

<Anh src="/anh/tien-ich/tich-diem-01.jpg" alt="Thiết lập tích điểm: quy đổi điểm, sản phẩm đổi điểm" />

## Mẫu in {#mau-in}

Danh sách mẫu in hóa đơn, phiếu nhập… Ô tìm ở đầu trang, **Thêm mẫu in**, **Sửa** / **Xóa**.

**Sửa mẫu in**: tên mẫu, loại phiếu, **Mặc định in**, có **QR thanh toán** không, soạn nội dung. Giữ nguyên các chỗ dạng <code v-pre>{{...}}</code> (phần mềm thay bằng dữ liệu thật khi in).

Mẫu **Mặc định in** áp dụng cho mọi chi nhánh. Muốn một chi nhánh in phiếu bán theo mẫu khác: vào **Bán hàng** của chi nhánh đó, bấm nút **Mẫu in** trên dải tab (xem [Chọn mẫu in cho chi nhánh](/ban-hang/lap-hoa-don#mau-in)).

**Chép mẫu sang chi nhánh / nhà thuốc khác**:

1. Ở mẫu nguồn, bấm **Sao chép mẫu**.
2. Sang cơ sở B, bấm **Thêm mẫu in** → **Dán mẫu** (cho phép Chrome đọc bộ nhớ tạm khi được hỏi).
3. **Lưu lại**.

## In hướng dẫn sử dụng thuốc {#in-hdsd}

In tem hướng dẫn dùng thuốc dán lên túi thuốc: chọn **mẫu tem**, **số bản** → **In**.

## Lỗi hay gặp

| Hiện tượng | Cách xử lý |
|---|---|
| Bán hàng không hiện QR | Chưa liên kết ngân hàng, hoặc mẫu in chưa bật QR thanh toán. |
| Hóa đơn in ra mất số tiền, tên khách | Nội dung mẫu bị sửa mất các chỗ <code v-pre>{{...}}</code>. Chép lại từ mẫu mặc định. |
| Dán mẫu không được | Chrome chặn đọc bộ nhớ tạm; bấm biểu tượng ổ khóa trên thanh địa chỉ và cho phép Clipboard. |
