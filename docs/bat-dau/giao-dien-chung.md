---
title: Giao diện chung
routes:
  - "/#trang-chu"
  - "/access#khong-co-quyen"
---

# Giao diện chung

Trang này giải thích những phần giống nhau ở mọi màn hình. Đọc một lần là dùng được các màn khác dễ hơn.

## Menu {#menu}

Menu chính nằm trên **dải xanh** ở đầu trang:

| Menu | Có gì |
|---|---|
| **Khai báo** | Hàng hóa (Sản phẩm, Nhóm, Vị trí, In mã vạch, Đơn vị tính) · Đối tác (Nhà cung cấp, Khách hàng, Bác sĩ) · Bán hàng và thu chi (Đơn thuốc, Hình thức thanh toán, Nhóm thu chi) |
| **Tạo phiếu** | Nhập hàng, nhà cung cấp · Bán hàng, khách hàng · Kho hàng, thu chi |
| **Nhập hàng** | Mở thẳng màn lập phiếu nhập |
| **Bán hàng** | Mở thẳng màn bán hàng |
| **Báo cáo** | Doanh thu, lãi lỗ · Kho hàng · Nhập hàng, công nợ |
| **Sổ GPP** | Nhập và bảo quản thuốc · Bán thuốc, khách hàng |
| **Thuế HKD** | Hóa đơn từ cơ quan thuế, tờ khai, sổ kế toán hộ kinh doanh |
| **Tiện ích** | Đơn vị, tài khoản · Thiết lập bán hàng · Thông báo, tin nhắn |

Bấm vào một menu, một **bảng ngang** mở ra. Mỗi cột là một nhóm, có tiêu đề nhóm ở trên. Bấm tên mục để mở màn hình.

<Anh src="/anh/bat-dau/menu-ngang-01.jpg" alt="Menu Khai báo mở ra dạng bảng ngang, chia 3 nhóm" />

::: info Không thấy mục nào đó?
Menu chỉ hiện các mục tài khoản của bạn được phép dùng. Thiếu mục nào thì nhờ người quản lý cấp quyền.
:::

### Bên phải dải menu xanh

| Biểu tượng | Dùng để |
|---|---|
| Giỏ hàng | Xem [đơn hàng online](/don-online/don-hang-online) khách đặt qua App. |
| Máy bay giấy | Đọc và trả lời [tin nhắn của khách hàng](/don-online/tin-nhan-khach). |
| Bánh răng | [Đổi chi nhánh, đổi mật khẩu, đăng xuất](/bat-dau/dang-nhap). |

### Dải trên cùng

Phía trên dải xanh có các mục: **Liên kết phòng khám**, **Thư viện đơn thuốc** (gồm Thư viện đơn thuốc, Thư viện thuốc quốc gia), **Hỗ trợ thuế**, **Nguồn hàng uy tín**, **Hỗ trợ** (số hotline), **Hướng dẫn** và **chuông thông báo**.

## Trang chủ {#trang-chu}

Trang chủ hiện ngay sau khi đăng nhập (bấm logo hoặc biểu tượng 🏠 để quay về).

- **4 thẻ số liệu**: Hóa đơn ngày, Nhập hàng tháng, Hóa đơn tháng, Hàng cận date. Bấm thẻ **Hàng cận date** để mở [báo cáo hàng cận date](/bao-cao/kho-hang#can-date-sap-het).
- **Biểu đồ doanh thu** theo Tháng hoặc Năm. Nút **Xuất Excel** tải bảng số liệu kèm biểu đồ.
- **Bán chạy và khách hàng** <span class="the the--pro">Bản PRO</span>: chọn Hôm nay / Hôm qua / 7 ngày qua / Tháng này / Tháng trước. Xem **Hàng bán chạy** (theo Số lượng hoặc Doanh thu) và **Khách mua nhiều nhất** (khách còn nợ có nhãn đỏ). Bấm ↻ **Làm mới** để lấy số mới nhất.
- **Cột phải**: **Bản tin** từ TL GPP và **Hoạt động** gần đây (nhập, bán, khách trả, tích điểm).
- Nút **ĐH Mypha**: xem [đơn hàng Mypha](/don-online/don-hang-mypha).

<Anh src="/anh/bat-dau/trang-chu-01.jpg" alt="Trang chủ: thẻ số liệu, biểu đồ doanh thu, bán chạy, bản tin" />

## Màn danh sách {#man-danh-sach}

Các màn như Danh mục sản phẩm, Danh sách phiếu nhập, các báo cáo… có cùng bố cục:

1. **Cột lọc bên trái**: mỗi ô có nhãn (Thời gian, Nhà cung cấp, Người tạo…). Chọn điều kiện rồi bấm **Tìm kiếm** (hoặc **Xem báo cáo**) ở chân cột lọc.
2. **Hàng nút phía trên bảng**:
   - Nút xanh **Thêm…** / **+ Phiếu…** để tạo mới.
   - **Xuất Excel**: tải toàn bộ kết quả theo bộ lọc, đúng các cột đang hiện.
   - **☰ Chọn cột**: tích hoặc bỏ tích để ẩn, hiện cột. Lựa chọn được **nhớ trên trình duyệt này**; đổi máy hoặc trình duyệt khác sẽ về mặc định.
   - Nút **ẩn/hiện bộ lọc** để bảng rộng hơn.
3. **Bảng**: dòng **TỔNG CỘNG** đứng yên khi cuộn. Cột tên luôn hiện khi cuộn ngang.
4. **Mỗi dòng**: **Xem** (mở xem nhanh, không phải mở trang sửa), **Sửa**, **Xóa** (luôn hỏi lại trước khi xóa).

<Anh src="/anh/bat-dau/man-danh-sach-01.jpg" alt="Bố cục màn danh sách: cột lọc trái, hàng nút, bảng" />

## Màn lập phiếu {#man-lap-phieu}

Áp dụng cho phiếu nhập, hóa đơn bán, trả hàng, điều chuyển, kiểm kê…

- **Nhãn trạng thái** đầu phiếu:
  - **Phiếu mới**: đang tạo phiếu.
  - **Đang xem**: phiếu đã lưu, các ô bị khóa. Bấm **Sửa phiếu** để sửa.
  - **Đang sửa**: đang sửa phiếu đã lưu.
- **Thêm hàng**: gõ tên hoặc quét mã vạch ở ô **Tìm sản phẩm** (<kbd>F3</kbd>), chọn ĐVT, lô, số lượng, rồi <kbd>Enter</kbd>.
- **Sửa ngay trong bảng**: ô có **gạch chân xanh** là sửa được (số lượng, giá, lô…). Biểu tượng thùng rác để xóa dòng.
- **Chuột phải vào một dòng hàng** để: Thêm ĐVT, Sửa sản phẩm, Xem tồn các kho.
- **Chân phiếu dính dưới đáy màn hình**: tổng tiền, chiết khấu, VAT, tiền phải trả/thu và các nút **Lưu** (<kbd>F6</kbd>), **Lưu & in** (<kbd>F7</kbd>).

## Phiếu làm dở được giữ lại {#luu-tam}

Hóa đơn bán hàng và phiếu nhập **chưa lưu** được phần mềm tự giữ lại trên máy (khoảng 1 giây sau mỗi thay đổi).

- Lỡ tắt trình duyệt, mất điện, tải lại trang: mở lại màn hình, phần mềm hỏi có mở lại phiếu chưa lưu không.
- Bản giữ lại gắn với **đơn vị, chi nhánh và loại tài khoản**. Đổi chi nhánh thì phiếu của chi nhánh cũ vẫn còn, quay lại là thấy.
- Bản giữ lại tự xóa sau **3 ngày**, hoặc khi phiếu đã lưu thành công.
- Chỉ giữ trên **máy và trình duyệt đang dùng**, không chuyển sang máy khác.

## Khi gặp trang "Không có quyền truy cập" {#khong-co-quyen}

Bạn đã mở một màn hình mà tài khoản chưa được cấp quyền. Bấm menu hoặc nút quay lại để sang màn khác, và nhờ người quản lý cấp quyền nếu cần dùng màn này.
<!-- KIỂM TRA: lỗi menu biến mất sau khi vào /access (CLAUDE.md 6.7) — nếu chưa sửa thì hướng dẫn tải lại trang. -->
