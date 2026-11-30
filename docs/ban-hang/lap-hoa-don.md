---
title: "Lập hóa đơn bán hàng"
menu:
  - "Bán hàng"
  - "Tạo phiếu → Bán hàng, khách hàng → Danh sách phiếu xuất → + Bán hàng"
routes:
  - "/apply/exportUpdateAdd"
  - "/apply/exportUpdate"
---

# Lập hóa đơn bán hàng

<MoMenu />

## Dùng để làm gì

Bán thuốc cho khách: tìm thuốc, chọn lô, nhập số lượng, thu tiền, in hóa đơn. Lưu xong hàng được trừ khỏi kho; tài khoản liên thông thì dữ liệu tự gửi lên Dược quốc gia.

Màn Bán hàng mở ở **tab mới** của trình duyệt, mở được **nhiều hóa đơn cùng lúc** (đang bán cho khách này vẫn mở hóa đơn khác cho khách sau).

<Anh src="/anh/ban-hang/lap-hoa-don-01.jpg" alt="Màn bán hàng: dải tab hóa đơn, thông tin phiếu, khung thêm thuốc, bảng, chân trang" />

## Dải tab hóa đơn {#tab-hoa-don}

Dải xanh trên cùng:

- 🏠 **Về trang chủ**.
- **Hóa đơn 1, Hóa đơn 2…**: bấm **+** để mở thêm hóa đơn (tối đa 10), **×** để đóng.
- Bên phải: chi nhánh và tài khoản đang bán.

## Các bước bán hàng

### 1. Khách hàng

- Gõ tên hoặc số điện thoại vào ô **Khách hàng**. Khách lẻ thì có thể bỏ trống.
- **+**: thêm khách mới (xem [Khách hàng](/khai-bao/khach-hang#them)).
- Biểu tượng đồng hồ: [lịch sử mua hàng](/ban-hang/lich-su-khach) <span class="the the--pro">Bản PRO</span>.
- Chọn khách xong, ô **Điểm** hiện điểm tích lũy; chân trang hiện **Còn nợ** nếu khách đang nợ.

Các ô khác: **Số phiếu** (tự sinh), **Ngày bán**, **HTTT**, **Người bán**.

### 2. Thêm thuốc

Khung thêm thuốc (nền xanh nhạt):

1. **Tìm sản phẩm** (<kbd>F3</kbd>): gõ tên, mã hoặc quét mã vạch → <kbd>Enter</kbd>. Nút ⟳ cạnh ô để **làm mới danh mục** (khi vừa thêm sản phẩm ở máy khác).
2. Chọn **ĐVT**.
3. Chọn **Số lô / HSD**: danh sách hiện tồn của từng lô; lô hạn gần nhất ở trên.
4. Nhập **SL**, kiểm tra **Giá bán**, **VAT** → <kbd>Enter</kbd> để thêm dòng.

Các nút cạnh khung:

| Nút | Dùng để |
|---|---|
| **☰** | Chọn cột hiện trong bảng |
| **Bán theo đơn** | Ghi bác sĩ, chẩn đoán, ảnh đơn; hoặc lấy đơn thuốc quốc gia. Xem [Bán theo đơn thuốc](/ban-hang/ban-theo-don) |
| Bán nhanh (mã vạch) | Quét liên tục, mỗi lần quét thêm một dòng hoặc cộng số lượng |
| Đơn mẫu | [Chọn đơn mẫu](/ban-hang/don-mau-doi-diem-phong-kham#don-mau) |
| Giỏ hàng | [Sản phẩm đổi điểm, khuyến mại](/ban-hang/don-mau-doi-diem-phong-kham#doi-diem) |
| Dấu tích | [Đơn thuốc từ phòng khám](/ban-hang/don-mau-doi-diem-phong-kham#don-phong-kham) |

Rê chuột lên các nút biểu tượng để xem chú thích.

### 3. Sửa trong bảng

- Ô **gạch chân xanh** sửa được: ĐVT, lô, SL, giá bán, % CK, chỉ dẫn (cách dùng in trên hóa đơn).
- Thùng rác để xóa dòng. Dòng khuyến mại, quà tặng có nhãn **KM** / **QT**.
- **Chuột phải** vào dòng: Thêm ĐVT, Sửa sản phẩm, [Xem tồn các kho](/kho/ton-cac-chi-nhanh).

### 4. Thu tiền và lưu

Chân trang dính dưới đáy màn hình:

- **Chẩn đoán – ghi chú**, **Điểm SD** (điểm khách dùng), **Tổng tiền**, **Tiền đổi điểm**, **CK**, **VAT**, **Tiền phải thu**, **Khách trả**.
- Bấm **Lưu** (<kbd>F6</kbd>) hoặc **Lưu & in** (<kbd>F7</kbd>).
- Khách trả thiếu: phần còn lại ghi vào **công nợ** của khách (cần chọn khách).

<Anh src="/anh/ban-hang/lap-hoa-don-02.jpg" alt="Chân trang bán hàng: tiền phải thu, khách trả, các nút lưu" />

Các ô tích và nút ở chân trang:

| Mục | Dùng để |
|---|---|
| **Xuất hủy** | Phiếu xuất hủy hàng (hỏng, hết hạn), không phải bán cho khách |
| **Giá bán buôn** | Bán theo giá bán buôn thay cho giá bán lẻ |
| **Tạo đơn mẫu** | Lưu các thuốc của hóa đơn này thành một [đơn mẫu](/khai-bao/don-thuoc-mau) |
| **Tạo HĐĐT** | Xuất hóa đơn điện tử khi lưu |
| **QR** | Hiện mã QR chuyển khoản số tiền phải thu (cần [thiết lập thanh toán](/tien-ich/thiet-lap-ban-hang#thanh-toan)); kết nối thiết bị hiển thị QR |
| **Thêm ĐVT** | [Thêm đơn vị tính](/kho/them-don-vi-tinh) cho sản phẩm |
| **In phiếu** | In lại (chỉ hiện với phiếu đã lưu) |

## Tính tiền thừa {#tien-thua}

Bấm **Tiền thừa (F5)**:

1. Hộp **Tính tiền trả lại khách** hiện **Số tiền phải thu**.
2. Nhập **Khách đưa**, hoặc bấm nút chọn nhanh: **Đủ tiền**, các mệnh giá tròn (vd 190.000, 200.000, 500.000).
3. Đọc **Trả lại khách** (chữ xanh). Thiếu tiền thì hiện chữ đỏ **Khách còn thiếu …**.
4. Bấm **Lưu (F6)** hoặc **Lưu & in (F7)** ngay trong hộp. Phím <kbd>Enter</kbd> không lưu, để tránh bấm nhầm.

<Anh src="/anh/ban-hang/tien-thua-01.jpg" alt="Hộp tính tiền trả lại khách" />

## Hóa đơn chưa lưu được giữ lại {#luu-tam}

- Mỗi hóa đơn có ít nhất 1 thuốc được tự lưu tạm trên máy khoảng 1 giây sau mỗi thay đổi.
- Lỡ đóng trang, tải lại, mất điện: mở lại màn Bán hàng sẽ có hộp **"Có hóa đơn chưa lưu"** liệt kê từng hóa đơn (khách, số thuốc, tổng tiền, giờ lưu, người tạo).
  - **Mở lại**: mỗi hóa đơn mở thành một tab. Số phiếu và ngày bán lấy mới.
  - **Bỏ hết**: xóa các hóa đơn chưa lưu của chi nhánh đang dùng. Chỉ bấm khi chắc chắn không cần các hóa đơn đó nữa.

<Anh src="/anh/ban-hang/luu-tam-01.jpg" alt="Hộp Có hóa đơn chưa lưu: danh sách hóa đơn dở, nút Bỏ hết và Mở lại" />
- Hóa đơn mở lại dùng lô và giá của lúc lưu tạm: **kiểm tra lại tồn kho và giá** trước khi lưu.
- Bản tạm tự xóa khi hóa đơn lưu thành công, khi xóa hết thuốc hoặc đóng tab hóa đơn.

## Xem, sửa hóa đơn đã lưu {#sua-phieu}

Mở từ [Danh sách phiếu xuất](/ban-hang/danh-sach-phieu-xuat). Nhãn đầu phiếu: **Phiếu mới** / **Đang xem** / **Đang sửa**. Bấm **Sửa phiếu** để sửa.

## Bán lại đơn cũ {#ban-lai-don}

Khách mua lại đúng đơn lần trước:

1. Mở hóa đơn cũ (đang xem), bấm **Bán lại đơn**.
2. Bán hàng mở ở tab mới với: các thuốc và số lượng cũ, **giá bán hiện tại**, **lô còn tồn**, khách hàng (kèm điểm, công nợ), chỉ dẫn từng thuốc.
3. Không chép: bác sĩ, chẩn đoán, mã đơn thuốc quốc gia, ảnh đơn, dòng khuyến mại.
4. Thuốc hết hàng sẽ được báo: "Đã thêm x/y thuốc. Không thêm được: …".

## Phím tắt

| Phím | Tác dụng |
|---|---|
| <kbd>F3</kbd> | Vào ô Tìm sản phẩm |
| <kbd>Enter</kbd> | Chọn sản phẩm, sang ô tiếp, thêm dòng |
| <kbd>F5</kbd> | Mở hộp Tiền thừa |
| <kbd>F6</kbd> | Lưu |
| <kbd>F7</kbd> | Lưu & in |

## Lỗi hay gặp

| Hiện tượng | Cách xử lý |
|---|---|
| Tìm không ra thuốc vừa thêm ở máy khác | Bấm ⟳ cạnh ô Tìm sản phẩm để làm mới danh mục. |
| Lô không đủ tồn | Chọn thêm lô khác (thêm dòng thứ 2), hoặc kiểm tra phiếu nhập chưa lưu. |
| Không lưu được khi khách trả thiếu | Phải chọn khách hàng thì mới ghi nợ được. |
| Không thấy nút In phiếu | Chỉ hiện với phiếu đã lưu; phiếu mới dùng **Lưu & in** (<kbd>F7</kbd>). |
| Bấm F5 trang bị tải lại | Bấm vào trong màn bán hàng trước rồi mới bấm F5, hoặc bấm nút **Tiền thừa (F5)**. Hóa đơn đang làm vẫn được giữ lại. |
<!-- KIỂM TRA: hành vi F5 khi con trỏ ngoài ô nhập. -->
