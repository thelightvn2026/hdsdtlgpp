---
title: "Nhập hàng từ hóa đơn điện tử (XML)"
menu:
  - "Nhập hàng → nút Nhập từ HĐĐT (chân trang, phiếu mới)"
routes:
  - "hop:nhap-tu-hddt"
---

# Nhập hàng từ hóa đơn điện tử (XML)

<MoMenu />

## Dùng để làm gì

Nhà cung cấp gửi hóa đơn điện tử kèm file **XML**. Phần mềm đọc file này để lấy sẵn nhà cung cấp, số hóa đơn, từng dòng hàng, số lượng, đơn giá. Bạn chỉ cần **ghép** mỗi dòng hàng với sản phẩm trong phần mềm, rồi tạo phiếu nhập. Không phải gõ tay từng dòng.

Hộp gồm 2 bước, đánh số rõ ở đầu hộp: **1. Dữ liệu hóa đơn** và **2. Ghép sản phẩm**.

::: tip Hóa đơn đã có trên cơ quan thuế?
Không có file XML thì lấy hóa đơn thẳng từ hệ thống thuế ở [Hóa đơn điện tử từ cơ quan thuế](/thue-hkd/hddt-co-quan-thue). Cách ghép sản phẩm giống hệt trang này. Lưu ý: cách này chỉ dành cho cơ sở **có sử dụng xuất hóa đơn điện tử**.
:::

## Bước 1: Dữ liệu hóa đơn {#buoc-1}

1. Bấm **Chọn file hóa đơn XML**, chọn file nhà cung cấp gửi. (Có link hướng dẫn cách lấy file XML ngay cạnh nút.)
2. Kiểm tra thông tin đọc được: **người bán**, **mã số thuế**, **số hóa đơn**, các dòng hàng.
3. Sửa **Ngày nhập** nếu cần (đây là ngày ghi trên phiếu nhập).
4. Bấm **Tiếp: Ghép sản phẩm**.

<Anh src="/anh/nhap-hang/nhap-tu-hddt-01.jpg" alt="Bước 1 Dữ liệu hóa đơn: nút Chọn file hóa đơn XML, thông tin người bán, bảng dòng hàng" />

## Bước 2: Ghép sản phẩm {#buoc-2}

1. **Nhà cung cấp**: tích **Chọn nhà cung cấp** để chọn nhà cung cấp có sẵn. Không tích thì phần mềm **tự tạo nhà cung cấp** theo mã số thuế trên hóa đơn.
2. Mỗi dòng hàng của hóa đơn: gõ tìm **sản phẩm trong phần mềm** để ghép, rồi chọn **ĐVT nhập**.
3. ĐVT trên hóa đơn (vd Hộp) chưa có trong sản phẩm: bấm **+** để thêm đơn vị lớn hơn.
4. Theo dõi trạng thái từng dòng: **Đã ghép**, **Chưa chọn ĐVT**, **Chưa ghép** (nền vàng). Đầu bảng đếm **Đã ghép x/y**.
5. Sản phẩm chưa có trong phần mềm: **Thêm sản phẩm mới ▾** (thêm mới / từ thư viện).
6. Bấm **Tạo phiếu nhập**. Các dòng **đã ghép** đổ sang màn phiếu nhập (**chưa lưu**). Dòng nào còn **chưa ghép sẽ bị bỏ qua**, không vào phiếu, nên kiểm tra đếm **Đã ghép x/y** trước khi bấm.
7. Ở phiếu nhập, nhập **Số lô**, **Hạn dùng** (hóa đơn thường không có), kiểm tra lại rồi **Lưu** (<kbd>F6</kbd>).

<Anh src="/anh/nhap-hang/nhap-tu-hddt-02.jpg" alt="Bước 2 Ghép sản phẩm: ô Chọn sản phẩm và Chọn ĐVT ở mỗi dòng, đếm Đã ghép 0/4, nút Tạo phiếu nhập (chụp từ hộp hóa đơn cơ quan thuế, giao diện giống hộp XML)" />

Bấm **Quay lại** để về bước 1.

## Lỗi hay gặp

| Hiện tượng | Cách xử lý |
|---|---|
| Chọn file không đọc được | File phải là **.xml** của hóa đơn điện tử, không phải file PDF hay ảnh. Nút "Chọn hóa đơn PDF" đang ghi "Sắp có". |
| Báo "Sản phẩm chưa được chọn" | Chưa ghép dòng nào. Ghép ít nhất một dòng với sản phẩm trong phần mềm. |
| Báo "Sản phẩm chưa được chọn đơn vị tính" | Có dòng đã chọn sản phẩm nhưng chưa chọn **ĐVT nhập**. |
| Phiếu nhập thiếu mặt hàng so với hóa đơn | Các dòng chưa ghép bị bỏ qua. Quay lại hóa đơn, ghép đủ rồi tạo lại. |
| Số lượng trên phiếu lệch hóa đơn | Kiểm tra ĐVT đã chọn: hóa đơn tính theo Hộp mà chọn Viên sẽ lệch. Thêm ĐVT Hộp bằng nút **+**. |
| Tạo ra nhà cung cấp trùng | Lần sau tích **Chọn nhà cung cấp** và chọn nhà cung cấp có sẵn. |
<!-- KIỂM TRA: phần mềm có nhớ ghép sản phẩm cho lần nhập sau của cùng NCC không. -->
