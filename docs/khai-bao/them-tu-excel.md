---
title: Thêm sản phẩm từ Excel
menu:
  - "Khai báo → Hàng hóa → Danh mục sản phẩm → Thêm sản phẩm mới ▾ → Thêm sản phẩm từ Excel"
  - "Tiện ích → Thiết lập bán hàng → Thêm sản phẩm từ Excel"
routes:
  - "/import/ImportProduct"
---

# Thêm sản phẩm từ Excel

<MoMenu />

## Dùng để làm gì

Đưa một lúc nhiều sản phẩm vào phần mềm từ file Excel, ví dụ khi chuyển từ phần mềm cũ sang. File có thể kèm số lô, hạn dùng, số lượng để vào luôn tồn kho.

<Anh src="/anh/khai-bao/them-tu-excel-01.jpg" alt="Màn Thêm sản phẩm từ Excel: 3 bước" />

## Các bước thao tác

1. Bấm **Tải mẫu excel** để tải file mẫu `PRODUCT_TEAMPLATE.xlsx`. Điền dữ liệu, mỗi dòng một sản phẩm.
2. Bấm **Chọn excel dữ liệu**, chọn file (.xlsx, tối đa 3 MB). Phần mềm đọc ngay và hiện bảng xem trước kèm dòng **Đã đọc N sản phẩm**. Kiểm tra lại dữ liệu trong bảng.
3. Chọn **Nhóm sản phẩm** (bắt buộc, áp cho cả file). Tích **Quản trị** nếu cần.
4. Bấm **Lưu lại**.

## Các cột trong file mẫu

| Cột | Nội dung |
|---|---|
| MA | Mã sản phẩm |
| TEN_SAN_PHAM | Tên sản phẩm |
| DVT | Đơn vị tính |
| SO_LO, HAN_DUNG, SL | Số lô (tự viết hoa), hạn dùng (dd/mm/yyyy), số lượng tồn |
| GIA_NHAP, GIA_BL, GIA_BB | Giá nhập, giá bán lẻ, giá bán buôn |
| MA_VACH, MA_VACH_2 | Mã vạch |
| TTTT | Tồn tối thiểu |
| HOAT_CHAT, NOI_SAN_XUAT, QUY_CACH, SO_DANG_KY, MA_DQG, NHA_NHAP_KHAU | Thông tin thuốc |
| CACH_DUNG, NGAY_DUNG | Cách dùng, số ngày dùng |
| PT_CK_NV, PT_CK_BS, PT_VAT, PT_CK | % chiết khấu nhân viên, bác sĩ, % VAT, % chiết khấu |
| LOAI_THUOC | Ghi **1** nếu là thuốc kê đơn |

::: info Tài khoản liên thông DQG
Sản phẩm thêm từ Excel luôn được gửi lên Dược quốc gia.
:::

## Lỗi hay gặp

| Hiện tượng | Cách xử lý |
|---|---|
| Không chọn được file | File phải là .xlsx và nhỏ hơn 3 MB. Lưu lại bằng Excel dạng "Excel Workbook". |
| Hạn dùng bị sai | Nhập theo dạng dd/mm/yyyy, hoặc để ô kiểu Ngày của Excel. |
| Báo lỗi khi Lưu lại | Kiểm tra các cột bắt buộc (MA, TEN_SAN_PHAM, DVT) và đã chọn Nhóm sản phẩm. |
