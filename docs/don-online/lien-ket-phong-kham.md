---
title: "Liên kết phòng khám"
menu:
  - "Dải trên cùng → Liên kết phòng khám"
routes:
  - "/WebPrescriptionManage#danh-sach"
  - "/WebPrescriptionUpdate#yeu-cau-ke-don"
---

# Liên kết phòng khám

<MoMenu />

## Dùng để làm gì

Nhà thuốc gửi yêu cầu kê **đơn thuốc điện tử** đến bác sĩ của phòng khám liên kết. Bác sĩ duyệt, chỉnh sửa và trả đơn; nhà thuốc bán theo đơn đó.

## Danh sách yêu cầu {#danh-sach}

<Anh src="/anh/don-online/lien-ket-phong-kham-01.jpg" alt="Liên kết phòng khám: thẻ lượt đăng ký, danh sách yêu cầu" />

- Các thẻ: số lượt **đăng ký**, **đã yêu cầu**, **đã duyệt**, **còn lại**. Hết lượt: **Đăng ký thêm** (liên hệ TL GPP).
- Mỗi dòng: **Xem đơn**; **Xóa** (đơn chờ duyệt); xem **yêu cầu chỉnh sửa** của bác sĩ.

## Gửi yêu cầu kê đơn {#yeu-cau-ke-don}

1. Bấm **+ Yêu cầu kê đơn**. Lần đầu có hộp giới thiệu tính năng (các tỉnh đang áp dụng): bấm **Tiếp tục**, hoặc tích **Không hiển thị lần sau**.
2. **Bệnh nhân**: gõ tên hoặc SĐT để tìm, hoặc bấm **+** để thêm. Nhập thêm **Tiền sử bệnh**, **Lý do khám**, **Triệu chứng** *.
3. **Chẩn đoán và lâm sàng**: bấm **Tra ICD10** để chọn mã bệnh (điền Mã và Tên chẩn đoán), nhập **Kết luận**, **Lâm sàng** (huyết áp, nhịp tim, nhiệt độ…), **Lời dặn**.
4. Tab **Kê đơn thuốc**: tìm sản phẩm, chọn ĐVT, số lượng, cách dùng → <kbd>Enter</kbd>. Có thể **+ Thêm sản phẩm mới**, lấy từ **Thư viện đơn thuốc** hoặc chọn đơn mẫu (nút bên phải).
5. Tab **Hình ảnh – KQXN**: đính kèm ảnh kết quả xét nghiệm nếu có.
6. Ở chân màn: **Chọn chuyên khoa**, kiểm tra **Tổng tiền**, rồi bấm **Lưu và gửi đến phòng khám** (<kbd>F6</kbd>). Nút **Danh sách đơn** để quay lại danh sách.

<Anh src="/anh/don-online/lien-ket-phong-kham-02.jpg" alt="Màn yêu cầu kê đơn" />

Đơn bác sĩ đã duyệt hiện ở Bán hàng: nút [Đơn thuốc từ phòng khám](/ban-hang/don-mau-doi-diem-phong-kham#don-phong-kham) hoặc **Đơn thuốc yêu cầu** trong hộp [Bán theo đơn](/ban-hang/ban-theo-don#don-quoc-gia).

## Phím tắt

| Phím | Tác dụng |
|---|---|
| <kbd>Enter</kbd> | Thêm thuốc vào đơn |
| <kbd>F6</kbd> | Lưu và gửi đến phòng khám |

## Lỗi hay gặp

| Hiện tượng | Cách xử lý |
|---|---|
| Không gửi được | Thiếu **Triệu chứng**, hoặc đã hết lượt yêu cầu. |
| Bác sĩ trả về yêu cầu chỉnh sửa | Xem nội dung bác sĩ ghi, sửa đơn và gửi lại. |
