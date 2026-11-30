---
title: "Đơn vị, tài khoản"
menu:
  - "Tiện ích → Đơn vị, tài khoản"
routes:
  - "hop:thong-tin-don-vi#thong-tin-don-vi"
  - "/sercurity/userManage#nguoi-dung"
  - "/report/notificationAction#lich-su-hoat-dong"
  - "/extention/DateLock#khoa-so"
---

# Đơn vị, tài khoản

<MoMenu />

## Thông tin đơn vị sử dụng {#thong-tin-don-vi}

**Dùng để**: xem bản quyền phần mềm và khai các tài khoản kết nối (Dược quốc gia, hóa đơn điện tử, ngân hàng), thông tin chi nhánh.

Trên cùng là **thẻ bản quyền**: mã đơn vị, hạn sử dụng, phiên bản và ngày hết hạn, số người dùng, người đại diện (SĐT, email).

| Tab | Nội dung |
|---|---|
| **1. Thiết lập** | Tài khoản **Dược quốc gia** (có link đăng ký); ngân hàng **QR thanh toán** <span class="the the--pro">Bản PRO</span>; tài khoản **hóa đơn điện tử** (loại, serial, key, tài khoản, mật khẩu); tài khoản **HĐĐT cơ quan thuế** |
| **2. Thông tin chi nhánh** | Ký hiệu, SĐT, MST, dược sĩ phụ trách, chứng chỉ hành nghề, đủ điều kiện kinh doanh |
| **3. Thông tin khác** | Ký hiệu mã vạch, thông báo App, **Ảnh và Logo App** (dán link hoặc **Tải ảnh lên** ≤ 1 MB, có xem trước) |

Bấm **Lưu lại** để lưu.

<Anh src="/anh/tien-ich/thong-tin-don-vi-01.jpg" alt="Hộp thông tin đơn vị sử dụng: thẻ bản quyền, 3 tab" />

::: warning Tài khoản, mật khẩu kết nối
Các ô tài khoản Dược quốc gia, hóa đơn điện tử, cơ quan thuế là thông tin đăng nhập của nhà thuốc ở hệ thống khác. Chỉ người quản lý nhập và sửa.
:::

## Người dùng và phân quyền {#nguoi-dung}

**Dùng để**: tạo tài khoản cho nhân viên, cấp quyền dùng từng chức năng, gán chi nhánh.

**Thêm người dùng**: bấm **+ Thêm người dùng** → nhập họ tên, **tài khoản** (không đổi được sau khi lưu), mật khẩu, loại tài khoản, chi nhánh, giờ làm việc <span class="the the--pro">Bản PRO</span>, các tùy chọn (xem phát sinh của tài khoản khác, nhận thông báo), ghi chú → lưu.

Trên mỗi dòng:

- **Cấp quyền**: tìm quyền, lọc **Tất cả / Được / Chưa được**, tích **Áp dụng** từng quyền. Đầu hộp hiện **Có N thay đổi chưa lưu** → **Lưu lại**.
- **Chọn chi nhánh**: chọn nhiều chi nhánh → **Áp dụng**.
- **Sửa thông tin**.
- Bấm **nhãn trạng thái** để khóa / mở tài khoản.

<Anh src="/anh/tien-ich/nguoi-dung-01.jpg" alt="Danh sách người dùng và hộp cấp quyền" />

Mục menu nào không hiện với nhân viên là do chưa cấp quyền đó.

## Lịch sử hoạt động {#lich-su-hoat-dong}

Lọc thời gian → **Xem lịch sử**. Danh sách thao tác trên phiếu nhập, xuất, xuất trả lại (cột **Loại**), ai làm, lúc nào.

Nút **Xóa lịch sử đăng nhập**: xóa các thiết bị đã đăng nhập đang nhận thông báo đơn hàng (dùng khi đổi máy, mất điện thoại).

## Khóa sổ {#khoa-so}

**Dùng để**: chốt số liệu các ngày đã đối chiếu xong; ngày đã khóa **không sửa được phiếu**.

1. Chọn thời gian (Ngày / Từ ngày / Tháng / Quý / Năm) → **Xem ngày**.
2. Tích các ngày cần khóa (hiện **Đã khóa**, **N ngày thay đổi chưa lưu**).
3. Bấm **Lưu khóa sổ**.

Muốn sửa phiếu của ngày đã khóa: bỏ tích ngày đó, lưu, sửa phiếu, rồi khóa lại.

## Lỗi hay gặp

| Hiện tượng | Cách xử lý |
|---|---|
| Nhân viên không thấy menu | Chưa cấp quyền. Vào **Cấp quyền** ở dòng nhân viên. |
| Đặt sai tên tài khoản | Không đổi được; khóa tài khoản cũ và tạo tài khoản mới. |
| Không thêm được người dùng | Đã đủ số người dùng theo bản quyền (xem thẻ bản quyền). |
| Ảnh logo không lưu | Ảnh phải ≤ 1 MB. |
