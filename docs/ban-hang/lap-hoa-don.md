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
- **Hóa đơn 1, Hóa đơn 2…** (1): mỗi tab là một hóa đơn. Bấm **+** (2) để mở thêm hóa đơn (tối đa 10), **×** để đóng.
- Bên phải: chi nhánh và tài khoản đang bán.
- Nút **Mẫu in** ở mép phải: chọn mẫu in phiếu bán cho chi nhánh này (xem [bên dưới](#mau-in)).

## Chọn mẫu in phiếu bán cho chi nhánh {#mau-in}

Mỗi chi nhánh có thể in phiếu bán theo một mẫu riêng, vd chi nhánh A in khổ A6 (máy in nhiệt), chi nhánh B in khổ A4.

1. Đăng nhập vào đúng chi nhánh cần đặt mẫu, mở màn **Bán hàng**.
2. Bấm nút **Mẫu in** ở mép phải dải tab xanh. Hộp **Mẫu in phiếu bán** ghi tên chi nhánh đang làm việc.
3. Chọn một mẫu:
   - **Mặc định**: in theo mẫu được đánh dấu **Mặc định in** trong danh mục [Mẫu in](/tien-ich/thiet-lap-ban-hang#mau-in).
   - Hoặc một mẫu trong nhóm **Phiếu xuất A4** / **Phiếu xuất A6**.
4. Bấm **Lưu**. Từ đó **Lưu & in** (<kbd>F7</kbd>) và **In phiếu** ở chi nhánh này dùng mẫu vừa chọn, kể cả cài đặt QR thanh toán của mẫu đó.

Khi đã chọn mẫu riêng, chữ **Mẫu in** có chấm xanh; rê chuột lên nút để xem tên mẫu đang dùng.

::: warning Lưu trên từng máy
Lựa chọn này lưu trên **máy tính đang dùng**, chưa lưu lên máy chủ. Quầy có nhiều máy bán hàng thì đặt mẫu trên từng máy. Xóa dữ liệu trình duyệt thì phải chọn lại.
:::

Muốn có mẫu mới (vd thêm logo, đổi khổ giấy): tạo hoặc sửa ở [Thiết lập → Mẫu in](/tien-ich/thiet-lap-ban-hang#mau-in) trước, rồi quay lại chọn ở đây.

## Các bước bán hàng

<VideoHD id="NcdwfKVNxUM" tieu-de="Bán hàng cho khách lẻ" thoi-luong="1:05" />

### 1. Khách hàng

- Gõ tên hoặc số điện thoại vào ô **Khách hàng** (3). Khách lẻ thì để khách mặc định.
- Biểu tượng đồng hồ (4): [lịch sử mua hàng](/ban-hang/lich-su-khach) <span class="the the--pro">Bản PRO</span>.
- **+** (5): thêm khách mới (xem [Khách hàng](/khai-bao/khach-hang#them)).
- Chọn khách xong, ô **Điểm** hiện điểm tích lũy; chân trang hiện **Còn nợ** nếu khách đang nợ.

Các ô khác: **Số phiếu** (tự sinh), **Ngày bán**, **HTTT**, **Người bán**.

<Anh src="/anh/ban-hang/ban-hang-buoc-1.jpg" alt="Bước 1: (1) tab hóa đơn, (2) mở thêm hóa đơn, (3) khách hàng, (4) lịch sử mua, (5) thêm khách mới" />

### 2. Thêm thuốc

Khung thêm thuốc (nền xanh nhạt):

1. **Tìm sản phẩm** (1, phím <kbd>F3</kbd>): gõ tên, mã hoặc quét mã vạch → <kbd>Enter</kbd>. Nút ⟳ cạnh ô để **làm mới danh mục** (khi vừa thêm sản phẩm ở máy khác).
2. **ĐVT** (2) tự chọn theo đơn vị mặc định bán; đổi nếu khách mua theo Vỉ, Hộp.
3. **Số lô / Hạn dùng** (3) tự chọn lô **hạn gần nhất**. Nhãn trên ô ghi **Tồn: N** của lô đang chọn; số trong ngoặc ở mỗi lô là tồn của lô đó. Bấm mở danh sách để chọn lô khác.
4. Con trỏ nhảy sang **Số lượng** (4): gõ số, kiểm tra **Giá bán** rồi <kbd>Enter</kbd> để thêm dòng. Con trỏ quay về ô tìm cho thuốc tiếp theo.

<Anh src="/anh/ban-hang/ban-hang-buoc-2.jpg" alt="Bước 2: (1) tìm thuốc, (2) ĐVT, (3) chọn số lô và xem tồn, (4) số lượng và giá bán" />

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

- Ô **gạch chân xanh** (1) sửa được ngay trên dòng: ĐVT, lô, SL, giá bán, % CK.
- **Chỉ dẫn** (4): cách dùng in trên hóa đơn, vd "Ngày 2 lần, mỗi lần 1 viên sau ăn".
- **Chuột phải** vào dòng (2): **Thêm ĐVT**, [Xem tồn các kho](/kho/ton-cac-chi-nhanh) (có tài khoản thấy thêm Sửa sản phẩm).
- Thùng rác (3) để xóa dòng, bấm **Đồng ý** ở ô hỏi. Dòng khuyến mại, quà tặng có nhãn **KM** / **QT**.

<Anh src="/anh/ban-hang/ban-hang-buoc-3.jpg" alt="Bước 3: (1) dòng thuốc sửa được, (2) menu chuột phải, (3) xóa dòng, (4) chỉ dẫn cách dùng" />

### 4. Thu tiền và lưu

<VideoHD id="JKOUBTKFXd4" tieu-de="Bán hàng cho khách nợ, trả trước một phần" thoi-luong="1:07" />

Chân trang dính dưới đáy màn hình:

- **Tiền phải thu** (1, chữ đỏ) = tổng tiền − chiết khấu − tiền đổi điểm (+ VAT nếu có).
- **Khách trả** (2): số tiền khách đưa thực tế. Thường tự bằng tiền phải thu; khách trả thiếu thì sửa lại, phần còn thiếu ghi vào **công nợ** của khách (phải chọn đúng khách, không dùng khách lẻ).
- **Tiền thừa (F5)** (3): mở hộp tính tiền trả lại khách (xem [bên dưới](#tien-thua)).
- Bấm **Lưu** (4, <kbd>F6</kbd>) hoặc **Lưu & in** (5, <kbd>F7</kbd>). Lưu xong hàng trừ khỏi kho, tài khoản liên thông gửi lên Dược quốc gia.
- **Chẩn đoán – ghi chú** (6): ghi chú in kèm hóa đơn. **Điểm SD**: số điểm khách muốn dùng để trừ tiền.

<Anh src="/anh/ban-hang/ban-hang-buoc-4.jpg" alt="Bước 4: (1) tiền phải thu, (2) khách trả, (3) tiền thừa F5, (4) Lưu F6, (5) Lưu và in F7, (6) chẩn đoán, ghi chú" />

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

<VideoHD id="iCpTh1Hh9v0" tieu-de="Sửa phiếu bán hàng đã lưu" thoi-luong="1:12" />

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
| <kbd>F5</kbd> | Mở hộp Tiền thừa (phần mềm chặn việc tải lại trang) |
| <kbd>F6</kbd> | Lưu |
| <kbd>F7</kbd> | Lưu & in |

## Lỗi hay gặp

| Hiện tượng | Cách xử lý |
|---|---|
| Tìm không ra thuốc vừa thêm ở máy khác | Bấm ⟳ cạnh ô Tìm sản phẩm để làm mới danh mục. |
| Lô không đủ tồn | Chọn thêm lô khác (thêm dòng thứ 2), hoặc kiểm tra phiếu nhập chưa lưu. |
| Không lưu được khi khách trả thiếu | Phải chọn khách hàng thì mới ghi nợ được. |
| Bấm Enter báo "Sản phẩm chưa được chọn" | Ô tìm đang trống: gõ tên thuốc và chọn trong danh sách gợi ý trước. |
| Nhãn **Tồn:** trống, không chọn được lô | Thuốc đã hết hàng ở chi nhánh này. Kiểm tra phiếu nhập hoặc [tồn các kho](/kho/ton-cac-chi-nhanh). |
| Hộp **Mẫu in** báo "Chưa có mẫu phiếu xuất A4/A6 nào" | Danh mục Mẫu in chưa có mẫu loại phiếu xuất. Tạo ở [Thiết lập → Mẫu in](/tien-ich/thiet-lap-ban-hang#mau-in). |
| Chi nhánh in sai mẫu | Bấm **Mẫu in** kiểm tra mẫu đã chọn **trên đúng máy đó**. Mẫu bị xóa khỏi danh mục thì phần mềm in theo mẫu mặc định: chọn lại mẫu khác. |
| Không thấy nút In phiếu | Chỉ hiện với phiếu đã lưu; phiếu mới dùng **Lưu & in** (<kbd>F7</kbd>). |
