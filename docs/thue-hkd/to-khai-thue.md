---
title: "Tờ khai thuế"
menu:
  - "Thuế HKD → Tờ khai thuế"
routes:
  - "/taxHtkkManage#danh-sach"
  - "/taxHtkkModififer#chi-tiet"
  - "/taxHtkkModififerV2#chi-tiet"
---

# Tờ khai thuế

<MoMenu />

## Dùng để làm gì

Lập tờ khai thuế hộ kinh doanh (mẫu 01/CNKD kèm phụ lục 01/BK-STK) từ dữ liệu bán hàng trong phần mềm, xuất file XML hoặc nộp lên dịch vụ công.

## Danh sách tờ khai {#danh-sach}

<Anh src="/anh/thue-hkd/to-khai-01.jpg" alt="Danh sách tờ khai thuế" />

- Lọc thời gian → **Xem tờ khai**.
- Mỗi dòng: **Sửa**, **Chi tiết** (xanh), **Xóa** (đỏ).
- Nhãn trạng thái tờ khai và trạng thái nộp thuế (đỏ: **Chưa nộp**, xanh: **Đã nộp**); bấm nhãn để đổi trạng thái.

## Tạo tờ khai {#tao-to-khai}

1. Bấm **+ Tờ khai**.
2. Chọn **kỳ** khai, **kiểu** tờ khai, **cách tính thuế TNCN**, **phụ lục**, nhóm / vị trí (nếu tách theo nhóm hàng), **tài khoản kê khai**.
3. Lưu.

**Sửa** trên danh sách chỉ đổi trạng thái tờ khai / nộp thuế và ghi chú.

## Chi tiết tờ khai {#chi-tiet}

Bấm **Chi tiết**: mở ở tab mới, gồm 3 tab.

| Tab | Việc cần làm |
|---|---|
| **Thông tin chung** | Kiểm tra thông tin người nộp thuế → **Lưu thông tin chung** |
| **Tờ khai 01/CNKD** | **Lấy lại dữ liệu** (từ hóa đơn bán), **Áp dụng giảm trừ** nếu có → **Lưu lại thay đổi** |
| **Phụ lục 01/BK-STK** | Thêm tài khoản ngân hàng → **Lưu dữ liệu** |

Ở đầu trang: **Xuất file XML** (để nộp bằng phần mềm HTKK / eTax) hoặc **Nộp tờ khai DVC**.

<Anh src="/anh/thue-hkd/to-khai-02.jpg" alt="Chi tiết tờ khai: 3 tab" />

## Lỗi hay gặp

| Hiện tượng | Cách xử lý |
|---|---|
| Doanh thu tờ khai lệch báo cáo | Bấm **Lấy lại dữ liệu** sau khi sửa hóa đơn trong kỳ. Đối chiếu với [Dữ liệu tờ khai định kỳ](/thue-hkd/du-lieu-to-khai#du-lieu-to-khai). |
| Không nộp được qua DVC | Kiểm tra tài khoản kê khai; có thể xuất file XML để nộp thủ công. |
<!-- KIỂM TRA: tờ khai bản cũ (IS_OLD_VERSION = 1) mở màn giao diện cũ. -->
