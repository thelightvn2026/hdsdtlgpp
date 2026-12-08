---
title: "Nhập hàng từ hóa đơn điện tử (XML, PDF)"
menu:
  - "Nhập hàng → nút Nhập từ HĐĐT (chân trang, phiếu mới)"
routes:
  - "hop:nhap-tu-hddt"
---

# Nhập hàng từ hóa đơn điện tử (XML, PDF)

<MoMenu />

## Dùng để làm gì

<VideoHD id="MTX3ukJqZCo" tieu-de="Nhập hàng từ hóa đơn điện tử (XML, PDF)" thoi-luong="1:57" />

Nhà cung cấp gửi hóa đơn điện tử kèm file **XML** (hoặc file **PDF** <span class="the the--pro">Bản PRO</span>). Phần mềm đọc file này để lấy sẵn nhà cung cấp, số hóa đơn, từng dòng hàng, số lượng, đơn giá. Bạn chỉ cần **ghép** mỗi dòng hàng với sản phẩm trong phần mềm, rồi tạo phiếu nhập. Không phải gõ tay từng dòng.

Hộp gồm 2 bước, đánh số rõ ở đầu hộp: **1. Dữ liệu hóa đơn** và **2. Ghép sản phẩm**.

::: tip Hóa đơn đã có trên cơ quan thuế?
Không có file XML thì lấy hóa đơn thẳng từ hệ thống thuế ở [Hóa đơn điện tử từ cơ quan thuế](/thue-hkd/hddt-co-quan-thue). Cách ghép sản phẩm giống hệt trang này. Lưu ý: cách này chỉ dành cho cơ sở **có sử dụng xuất hóa đơn điện tử**.
:::

## Bước 1: Dữ liệu hóa đơn {#buoc-1}

1. Bấm **Chọn file hóa đơn XML**, chọn file nhà cung cấp gửi. (Có link hướng dẫn cách lấy file XML ngay cạnh nút.)
2. Kiểm tra thông tin đọc được: **người bán**, **mã số thuế**, **số hóa đơn**, các dòng hàng.
3. Sửa **Ngày nhập** nếu cần (đây là ngày ghi trên phiếu nhập).
4. Bấm **Tiếp: Ghép sản phẩm**.

Chỉ có file PDF? Xem [Nhập từ hóa đơn PDF](#pdf) bên dưới.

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

## Nhập từ hóa đơn PDF {#pdf}

<span class="the the--pro">Bản PRO</span>

Nhà cung cấp chỉ gửi file **PDF** của hóa đơn điện tử? Phần mềm đọc file PDF và đổi sang dữ liệu giống file XML, sau đó làm tiếp như trên.

<Anh src="/anh/nhap-hang/nhap-tu-hddt-03.jpg" alt="Bước 1 Dữ liệu hóa đơn: nút Chọn hóa đơn PDF viền đỏ có nhãn PRO cạnh nút Chọn file hóa đơn XML" />

1. Ở bước **1. Dữ liệu hóa đơn**, bấm **Chọn hóa đơn PDF** (nút viền đỏ có nhãn **★ PRO**, cạnh nút Chọn file hóa đơn XML).
2. Chọn file PDF của hóa đơn. Mỗi lần một file, tối đa **10 MB**.
3. Chờ phần mềm đọc. Thông tin hiện ra giống khi chọn XML: **người bán** (tên, mã số thuế, địa chỉ, điện thoại), **số hóa đơn**, **ngày**, bảng dòng hàng (tên, ĐVT, số lô, hạn dùng, số lượng, đơn giá, chiết khấu, thành tiền, thuế).
4. **Đối chiếu từng dòng hàng với hóa đơn**: tên, số lượng, đơn giá, số lô, hạn dùng.
5. Bấm **Tiếp: Ghép sản phẩm** và làm như [Bước 2](#buoc-2).

::: warning Lưu ý khi dùng PDF
- Dùng **file PDF gốc** của hóa đơn điện tử (tải từ email nhà cung cấp hoặc cổng tra cứu hóa đơn), không dùng ảnh chụp hay bản scan.
- Có file **XML** thì nên dùng XML: chính xác nhất.
- Chỉ **Bản PRO** dùng được. Bản thường bấm nút sẽ nhận thông báo từ máy chủ; muốn nâng cấp, gọi số **Hỗ trợ** ở dải trên cùng của phần mềm.
:::

## Lỗi hay gặp

| Hiện tượng | Cách xử lý |
|---|---|
| Chọn file không đọc được | Nút **Chọn file hóa đơn XML** chỉ nhận file **.xml**. File PDF thì dùng nút **Chọn hóa đơn PDF** (Bản PRO). Ảnh chụp không đọc được. |
| Báo "Không đọc được hóa đơn PDF" | File không phải PDF gốc của hóa đơn điện tử (ảnh chụp, bản scan) hoặc bị hỏng. Lấy lại file gốc, hoặc dùng file XML. |
| Bấm Chọn hóa đơn PDF thì báo lỗi bản | Phần mềm chưa phải Bản PRO. Gọi số **Hỗ trợ** để nâng cấp. |
| Dòng hàng đọc từ PDF sai số | Sửa lại sau khi tạo phiếu nhập, trước khi **Lưu**. Có file XML thì dùng XML. |
| Báo "Sản phẩm chưa được chọn" | Chưa ghép dòng nào. Ghép ít nhất một dòng với sản phẩm trong phần mềm. |
| Báo "Sản phẩm chưa được chọn đơn vị tính" | Có dòng đã chọn sản phẩm nhưng chưa chọn **ĐVT nhập**. |
| Phiếu nhập thiếu mặt hàng so với hóa đơn | Các dòng chưa ghép bị bỏ qua. Quay lại hóa đơn, ghép đủ rồi tạo lại. |
| Số lượng trên phiếu lệch hóa đơn | Kiểm tra ĐVT đã chọn: hóa đơn tính theo Hộp mà chọn Viên sẽ lệch. Thêm ĐVT Hộp bằng nút **+**. |
| Tạo ra nhà cung cấp trùng | Lần sau tích **Chọn nhà cung cấp** và chọn nhà cung cấp có sẵn. |
<!-- KIỂM TRA: phần mềm có nhớ ghép sản phẩm cho lần nhập sau của cùng NCC không. -->
