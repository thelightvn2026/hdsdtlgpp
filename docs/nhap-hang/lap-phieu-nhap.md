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

<VideoHD id="YOyTJp6YpQ4" tieu-de="Lập phiếu nhập hàng" thoi-luong="1:42" />

### 1. Thông tin phiếu

| Ô | Ghi chú |
|---|---|
| **Nhà cung cấp** (1) | Chọn trong danh sách, gõ vài chữ để lọc. Chưa có thì bấm **+ Thêm nhà cung cấp mới** ở cuối danh sách. |
| **Số phiếu** | Tự sinh. |
| **Số hóa đơn** (2) | Số trên hóa đơn của nhà cung cấp, để sau này đối chiếu. |
| **Ngày nhập** (3) | Mặc định lúc mở phiếu. Nhập bù hàng hôm trước thì sửa lại ngày. |
| **HTTT** (4) | Hình thức thanh toán (Tiền mặt, Chuyển khoản…). |
| **Người nhập** | Mặc định tài khoản đang dùng. |

<Anh src="/anh/nhap-hang/phieu-nhap-buoc-1.jpg" alt="Bước 1: (1) Nhà cung cấp, (2) Số hóa đơn, (3) Ngày nhập, (4) Hình thức thanh toán" />

### 2. Thêm hàng vào phiếu

Khung thêm hàng (nền xanh nhạt):

1. **Tìm sản phẩm** (1, phím <kbd>F3</kbd>): gõ tên, mã, số đăng ký hoặc quét mã vạch. Danh sách gợi ý hiện tên, SĐK, hãng, quy cách; chọn đúng thuốc rồi <kbd>Enter</kbd>. Con trỏ nhảy sang ô **Số lô**.
2. Điền các ô (2), bấm chuột vào từng ô:
   - **ĐVT**: đơn vị trên hóa đơn (Viên, Hộp…). Chưa có đơn vị đó thì xem [Thêm đơn vị tính](/kho/them-don-vi-tinh).
   - **Số lô**, **Hạn dùng** (gõ `31122028` hoặc `31/12/2028`).
   - **Số lượng** theo ĐVT đã chọn.
   - **Giá nhập**: phần mềm tự điền giá nhập lần trước, sửa nếu giá mới khác.
3. Bấm <kbd>Enter</kbd> ở ô **Giá nhập** để thêm dòng vào bảng. Con trỏ quay về ô tìm, nhập tiếp mặt hàng sau.

<Anh src="/anh/nhap-hang/phieu-nhap-buoc-2.jpg" alt="Bước 2: (1) tìm sản phẩm, (2) điền ĐVT, số lô, hạn dùng, số lượng, giá nhập rồi Enter" />

Các nút cạnh khung:

- **Thêm sản phẩm mới ▾**: thêm mới bằng [form hàng hóa](/khai-bao/them-sua-hang-hoa) hoặc [từ thư viện](/khai-bao/thu-vien-thuoc). Thêm từ thư viện có thể nhập luôn lô, hạn, số lượng; khi thoát, hàng tự vào phiếu.
- **Lấy phiếu dự trù** (biểu tượng tờ giấy): chọn nhà cung cấp trước, rồi chọn phiếu dự trù để đưa hàng vào phiếu. Xem [Dự trù hàng hóa](/nhap-hang/du-tru-hang-hoa).
- **☰ Chọn cột**: bật thêm cột Mã SP, SĐK (mặc định ẩn).

### 3. Sửa trong bảng

<VideoHD id="gVVWqe3XTxk" tieu-de="Ẩn, hiện cột trên phiếu nhập" thoi-luong="1:26" />

- Các ô **gạch chân xanh** (1) sửa được ngay trong bảng: ĐVT, số lô, hạn dùng, số lượng, giá nhập, giá bán lẻ, %CK, %VAT. Bấm vào ô, sửa, <kbd>Enter</kbd>.
- Chữ **(Chọn)** cạnh tên thuốc đánh dấu dòng đang chọn.
- **Chuột phải** vào dòng (2): **Thêm ĐVT** (xem [Thêm đơn vị tính](/kho/them-don-vi-tinh)), **Sửa sản phẩm**, **Xem tồn các kho**.
- Thùng rác (3) để xóa dòng, bấm **Đồng ý** ở ô hỏi.

<Anh src="/anh/nhap-hang/phieu-nhap-buoc-3.jpg" alt="Bước 3: (1) dòng hàng sửa được trong bảng, (2) menu chuột phải, (3) xóa dòng" />

### 4. Chân trang và lưu

<VideoHD id="2NVrYvxecTI" tieu-de="Nhập hàng nợ nhà cung cấp, trả trước một phần" thoi-luong="1:20" />

Chân trang luôn nằm dưới đáy màn hình:

- **Tổng tiền**, **Chiết khấu**, **VAT** tự cộng từ bảng.
- **Tiền phải trả** (1) = tổng tiền + VAT − chiết khấu.
- **Tiền thanh toán** (2): số tiền **đã trả** nhà cung cấp lúc nhập. Phần còn thiếu (phải trả − thanh toán) thành **công nợ** với nhà cung cấp.
  - Nếu bật thiết lập trả đủ, ô này tự bằng Tiền phải trả. Mua nợ thì sửa lại số đã trả (vd `0` nếu chưa trả đồng nào).
  - Sau khi lưu, ô này **bị khóa**; trả nợ sau thì dùng [Phiếu chi](/thu-chi/quan-ly-thu-chi).
- Ô tích **Giá đã có VAT** (3): tích nếu giá nhập đã gồm thuế, phần mềm không cộng VAT thêm nữa.
- Bấm **Lưu** (4, <kbd>F6</kbd>) hoặc **Lưu & in** (5, <kbd>F7</kbd>). Lưu xong hàng vào tồn kho ngay.

<Anh src="/anh/nhap-hang/phieu-nhap-buoc-4.jpg" alt="Bước 4: (1) Tiền phải trả, (2) Tiền thanh toán, (3) Giá đã có VAT, (4) Lưu F6, (5) Lưu và in F7" />

Các nút khác: **Nhập từ HĐĐT** (chỉ với phiếu mới, xem [Nhập từ hóa đơn điện tử](/nhap-hang/nhap-tu-hddt)), **Thêm ĐVT**, **In mã vạch**; với phiếu đã lưu có thêm **In BBKN** (biên bản kiểm nhập) và **In phiếu**.


## Xem và sửa phiếu đã lưu {#sua-phieu}

<VideoHD id="6f2ee2co6AE" tieu-de="Sửa phiếu nhập đã lưu" thoi-luong="1:10" />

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
| Nhập sai tỉ lệ khi thêm ĐVT | Đơn vị **lớn hơn**: xóa ĐVT đó trong form hàng hóa rồi tạo lại. Đơn vị **nhỏ hơn**: tồn kho đã quy đổi, **không hoàn tác được** ([xem thêm](/kho/them-don-vi-tinh#sai-ti-le)). |
| Báo "Hạn dụng không đúng định dạng(dd/mm/yyyy)" | Nhập hạn dùng đúng dạng ngày/tháng/năm, vd 31/12/2027. |
| Nhập nhầm hạn dùng đã qua | Phần mềm **không chặn** hàng đã hết hạn. Kiểm tra cột Hạn dùng trước khi lưu, sửa ngay trong bảng nếu sai. |
