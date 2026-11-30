---
title: "Lập phiếu nhập hàng"
menu:
  - "Nhập hàng"
  - "Tạo phiếu → Nhập hàng, nhà cung cấp → Danh sách phiếu nhập → + Phiếu nhập"
routes:
  - "/apply/importUpdate"
---

# Lập phiếu nhập hàng

<MoMenu />

## Dùng để làm gì

Ghi hàng mua về từ nhà cung cấp: thuốc gì, số lô, hạn dùng, số lượng, giá nhập. Lưu phiếu xong hàng vào tồn kho, công nợ với nhà cung cấp được cập nhật.

<Anh src="/anh/nhap-hang/lap-phieu-nhap-01.jpg" alt="Màn phiếu nhập hàng: thông tin phiếu, khung thêm hàng, bảng hàng, chân trang" />

## Các bước thao tác

### 1. Thông tin phiếu

| Ô | Ghi chú |
|---|---|
| **Nhà cung cấp** | Chọn trong danh sách. Chưa có thì bấm **+ Thêm nhà cung cấp mới** ở cuối danh sách. |
| **Số phiếu** | Tự sinh. |
| **Số hóa đơn** | Số trên hóa đơn của nhà cung cấp. |
| **Ngày nhập** | Mặc định hôm nay. |
| **HTTT** | Hình thức thanh toán (Tiền mặt, Chuyển khoản…). |
| **Người nhập** | Mặc định tài khoản đang dùng. |

### 2. Thêm hàng vào phiếu

Khung thêm hàng (nền xanh nhạt):

1. **Tìm sản phẩm** (<kbd>F3</kbd>): gõ tên, mã hoặc quét mã vạch, chọn sản phẩm, <kbd>Enter</kbd>.
2. Chọn **ĐVT**, nhập **Số lô**, **Hạn dùng**, **Số lượng**, **Giá nhập**. <kbd>Enter</kbd> để sang ô tiếp.
3. <kbd>Enter</kbd> ở ô cuối để thêm dòng vào bảng. Con trỏ quay về ô tìm, nhập tiếp mặt hàng sau.

Các nút cạnh khung:

- **Thêm sản phẩm mới ▾**: thêm mới bằng [form hàng hóa](/khai-bao/them-sua-hang-hoa) hoặc [từ thư viện](/khai-bao/thu-vien-thuoc). Thêm từ thư viện có thể nhập luôn lô, hạn, số lượng; khi thoát, hàng tự vào phiếu.
- **Lấy phiếu dự trù** (biểu tượng tờ giấy): chọn nhà cung cấp trước, rồi chọn phiếu dự trù để đưa hàng vào phiếu. Xem [Dự trù hàng hóa](/nhap-hang/du-tru-hang-hoa).
- **☰ Chọn cột**: bật thêm cột Mã SP, SĐK (mặc định ẩn).

### 3. Sửa trong bảng

- Sửa ĐVT, số lô, hạn dùng, số lượng, giá, % chiết khấu… ngay trong bảng.
- Thùng rác để xóa dòng.
- **Chuột phải** vào dòng: **Thêm ĐVT** (xem [Thêm đơn vị tính](/kho/them-don-vi-tinh)), **Sửa sản phẩm**, **Xem tồn các kho**.

### 4. Chân trang và lưu

Chân trang luôn nằm dưới đáy màn hình:

- **Ghi chú**, **Tổng tiền**, **Chiết khấu**, **VAT**, **Tiền phải trả**, **Tiền thanh toán** (số đã trả nhà cung cấp; phần còn lại thành công nợ).
- Ô tích **Giá đã có VAT**: tích nếu giá nhập đã gồm thuế.
- Bấm **Lưu** (<kbd>F6</kbd>) hoặc **Lưu & in** (<kbd>F7</kbd>).

Các nút khác: **Nhập từ HĐĐT** (chỉ với phiếu mới, xem [Nhập từ hóa đơn điện tử](/nhap-hang/nhap-tu-hddt)), **Thêm ĐVT**, **In mã vạch**; với phiếu đã lưu có thêm **In BBKN** (biên bản kiểm nhập) và **In phiếu**.

<Anh src="/anh/nhap-hang/lap-phieu-nhap-02.jpg" alt="Chân trang phiếu nhập: tổng tiền, VAT, các nút In và Lưu" />

## Xem và sửa phiếu đã lưu {#sua-phieu}

Mở phiếu từ [Danh sách phiếu nhập](/nhap-hang/danh-sach-phieu-nhap). Đầu trang có nhãn trạng thái:

- **Phiếu mới** (xanh lá): đang tạo.
- **Đang xem** (xám): các ô và khung thêm hàng bị khóa. Bấm **Sửa phiếu** để sửa.
- **Đang sửa** (vàng): sửa xong bấm **Lưu**.

## Phiếu chưa lưu được giữ lại {#luu-tam}

Phiếu đang làm được tự lưu tạm trên máy khoảng 1 giây sau mỗi thay đổi. Lỡ đóng trang, mở lại màn Nhập hàng sẽ có hộp **"Có phiếu nhập chưa được lưu"**: bấm **Đồng ý** để mở lại, **Hủy** để bỏ. Xem thêm [Phiếu làm dở được giữ lại](/bat-dau/giao-dien-chung#luu-tam).

## Phím tắt

| Phím | Tác dụng |
|---|---|
| <kbd>F3</kbd> | Vào ô Tìm sản phẩm |
| <kbd>Enter</kbd> | Chọn sản phẩm, sang ô tiếp, thêm dòng |
| <kbd>F6</kbd> | Lưu |
| <kbd>F7</kbd> | Lưu & in |

## Lỗi hay gặp

| Hiện tượng | Cách xử lý |
|---|---|
| Không gõ được vào khung thêm hàng | Phiếu đang ở trạng thái **Đang xem**. Bấm **Sửa phiếu**. |
| Không thấy nút In phiếu, In BBKN | Hai nút này chỉ hiện sau khi phiếu đã lưu. |
| Không thấy nút Nhập từ HĐĐT | Nút chỉ có ở phiếu mới và tài khoản có quyền hóa đơn điện tử. |
| ĐVT nhập (Hộp) chưa có trong sản phẩm | Chuột phải dòng › **Thêm ĐVT**, chọn **Lớn hơn**, nhập tỉ lệ. |
| Báo "Hạn dụng không đúng định dạng(dd/mm/yyyy)" | Nhập hạn dùng đúng dạng ngày/tháng/năm, vd 31/12/2027. |
| Nhập nhầm hạn dùng đã qua | Phần mềm **không chặn** hàng đã hết hạn. Kiểm tra cột Hạn dùng trước khi lưu, sửa ngay trong bảng nếu sai. |
