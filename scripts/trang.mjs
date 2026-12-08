// DÀN Ý HƯỚNG DẪN = danh sách trang. Sửa ở đây rồi chạy: node scripts/tao-khung.mjs
// - menu: đường menu trong phần mềm (hiện ở hộp "Mở màn hình" đầu trang).
// - routes: route màn hình trong phần mềm (theo src/router.js) hoặc mã hộp thoại "hop:...".
//   Thêm "#id-muc" để mở thẳng tới một mục trong trang. Đây là bảng dùng cho nút "Hướng dẫn" nhúng trong phần mềm.
// - muc: các mục con có id cố định. KHÔNG đổi id khi phần mềm đã gọi tới.
// Ghi chú: routes thật sự được đọc từ frontmatter của từng file .md (file này chỉ dùng để tạo trang khung lần đầu).
export const nhom = [
  {
    ten: 'Bắt đầu',
    thuMuc: 'bat-dau',
    trang: [
      { slug: 'gioi-thieu', ten: 'Giới thiệu phần mềm' },
      { slug: 'co-gi-moi', ten: 'Có gì mới trong bản này' },
      { slug: 'video-huong-dan', ten: 'Video hướng dẫn' },
      { slug: 'dang-nhap', ten: 'Đăng nhập, đổi chi nhánh, đổi mật khẩu', routes: ['/login', 'hop:tai-khoan'] },
      { slug: 'giao-dien-chung', ten: 'Giao diện chung', routes: ['/#trang-chu', '/access#khong-co-quyen'] },
      { slug: 'phim-tat', ten: 'Phím tắt' }
    ]
  },
  {
    ten: 'Khai báo',
    thuMuc: 'khai-bao',
    trang: [
      { nhomCon: 'Hàng hóa' },
      { slug: 'danh-muc-san-pham', ten: 'Danh mục sản phẩm', menu: 'Khai báo → Hàng hóa → Danh mục sản phẩm', routes: ['/declare/product'] },
      { slug: 'them-sua-hang-hoa', ten: 'Thêm, sửa hàng hóa', menu: 'Khai báo → Hàng hóa → Danh mục sản phẩm → Thêm sản phẩm mới', routes: ['hop:them-sua-hang-hoa'] },
      { slug: 'thu-vien-thuoc', ten: 'Thêm hàng từ thư viện thuốc', menu: 'Khai báo → Hàng hóa → Danh mục sản phẩm → Thêm sản phẩm mới ▾ → Thêm sản phẩm từ thư viện', routes: ['hop:thu-vien-dqg', 'hop:thu-vien-noi-bo'] },
      { slug: 'them-tu-excel', ten: 'Thêm sản phẩm từ Excel', menu: ['Khai báo → Hàng hóa → Danh mục sản phẩm → Thêm sản phẩm mới ▾ → Thêm sản phẩm từ Excel', 'Tiện ích → Thiết lập bán hàng → Thêm sản phẩm từ Excel'], routes: ['/import/ImportProduct'] },
      { slug: 'nhom-san-pham', ten: 'Nhóm sản phẩm', menu: 'Khai báo → Hàng hóa → Danh mục nhóm sản phẩm', routes: ['/declare/categoryProduct'] },
      { slug: 'vi-tri', ten: 'Vị trí sản phẩm', menu: 'Khai báo → Hàng hóa → Danh mục vị trí sản phẩm', routes: ['/declare/position'] },
      { slug: 'in-ma-vach', ten: 'In mã vạch', menu: 'Khai báo → Hàng hóa → In mã vạch', routes: ['/declare/barcode'] },
      { slug: 'don-vi-tinh', ten: 'Đơn vị tính', menu: 'Khai báo → Hàng hóa → Danh mục đơn vị tính', routes: ['/declare/unit'] },
      { nhomCon: 'Đối tác' },
      { slug: 'nha-cung-cap', ten: 'Nhà cung cấp', menu: 'Khai báo → Đối tác → Danh mục nhà cung cấp', routes: ['/declare/provider', 'hop:them-sua-nha-cung-cap'] },
      { slug: 'khach-hang', ten: 'Khách hàng', menu: 'Khai báo → Đối tác → Danh mục khách hàng', routes: ['/declare/customer', 'hop:them-sua-khach-hang'] },
      { slug: 'bac-si', ten: 'Bác sĩ', menu: 'Khai báo → Đối tác → Danh mục bác sĩ', routes: ['/declare/doctor'] },
      { nhomCon: 'Bán hàng và thu chi' },
      { slug: 'don-thuoc-mau', ten: 'Đơn thuốc mẫu', menu: 'Khai báo → Bán hàng và thu chi → Danh mục đơn thuốc', routes: ['/declare/prescription'] },
      { slug: 'hinh-thuc-thanh-toan', ten: 'Hình thức thanh toán', menu: 'Khai báo → Bán hàng và thu chi → Danh mục hình thức thanh toán', routes: ['/declare/methodPayment'] },
      { slug: 'nhom-thu-chi', ten: 'Nhóm thu chi', menu: 'Khai báo → Bán hàng và thu chi → Danh mục nhóm thu chi', routes: ['/declare/managementFinancialCategory'] }
    ]
  },
  {
    ten: 'Nhập hàng',
    thuMuc: 'nhap-hang',
    trang: [
      { slug: 'nhap-ton-dau-ky', ten: 'Nhập tồn đầu kỳ', menu: 'Tạo phiếu → Nhập hàng, nhà cung cấp → Nhập tồn đầu kỳ', routes: ['/declare/inventory'], mota: 'Đưa hàng đang có sẵn ở nhà thuốc vào phần mềm lúc mới bắt đầu dùng.' },
      { slug: 'lap-phieu-nhap', ten: 'Lập phiếu nhập hàng', menu: 'Nhập hàng', routes: ['/apply/importUpdate'], mota: 'Nhập hàng mua từ nhà cung cấp: chọn NCC, thêm thuốc, số lô, hạn dùng, giá, rồi Lưu.' },
      { slug: 'nhap-tu-hddt', ten: 'Nhập hàng từ hóa đơn điện tử (XML, PDF)', menu: 'Nhập hàng → Nhập từ HĐĐT', routes: ['hop:nhap-tu-hddt'], mota: 'Đọc file XML hóa đơn của nhà cung cấp, ghép sản phẩm rồi tạo phiếu nhập, đỡ gõ tay.' },
      { slug: 'danh-sach-phieu-nhap', ten: 'Danh sách phiếu nhập', menu: 'Tạo phiếu → Nhập hàng, nhà cung cấp → Danh sách phiếu nhập', routes: ['/apply/importManage'], mota: 'Tìm, xem nhanh, in, sửa, xóa phiếu nhập.' },
      { slug: 'tra-hang-ncc', ten: 'Trả hàng nhà cung cấp', menu: 'Tạo phiếu → Nhập hàng, nhà cung cấp → Trả hàng NCC', routes: ['/apply/exportUpdateReturn'], mota: 'Trả lại hàng đã nhập cho nhà cung cấp, chọn từ phiếu nhập cũ.' },
      { slug: 'du-tru-hang-hoa', ten: 'Dự trù hàng hóa', menu: 'Tạo phiếu → Nhập hàng, nhà cung cấp → Dự trù hàng hóa', routes: ['/apply/planProductManage', '/apply/planProductUpdate'], mota: 'Lập danh sách hàng cần đặt, sau đó lấy vào phiếu nhập.' },
      { slug: 'lich-su-ncc', ten: 'Lịch sử nhà cung cấp', menu: 'Khai báo → Đối tác → Danh mục nhà cung cấp → Lịch sử', routes: ['hop:lich-su-ncc'], pro: true, mota: 'Xem các lần nhập hàng, chi tiết hàng nhập và hàng trả lại của một nhà cung cấp.' }
    ]
  },
  {
    ten: 'Bán hàng',
    thuMuc: 'ban-hang',
    trang: [
      { slug: 'lap-hoa-don', ten: 'Lập hóa đơn bán hàng', menu: 'Bán hàng', routes: ['/apply/exportUpdateAdd', '/apply/exportUpdate'], mota: 'Bán thuốc cho khách: tìm thuốc, chọn lô, số lượng, thu tiền, in hóa đơn. Mở được nhiều hóa đơn cùng lúc.',
        muc: [['tien-thua', 'Tính tiền thừa'], ['luu-tam', 'Hóa đơn chưa lưu được giữ lại'], ['ban-lai-don', 'Bán lại đơn cũ']] },
      { slug: 'ban-theo-don', ten: 'Bán theo đơn thuốc', menu: 'Bán hàng → Bán theo đơn', routes: ['hop:ban-theo-don'], mota: 'Bán theo đơn giấy hoặc đơn thuốc quốc gia (quét mã đơn).' },
      { slug: 'don-mau-doi-diem-phong-kham', ten: 'Đơn mẫu, đổi điểm, đơn phòng khám', menu: 'Bán hàng → các nút cạnh ô tìm thuốc', routes: ['hop:chon-don-mau#don-mau', 'hop:doi-diem#doi-diem', 'hop:don-phong-kham#don-phong-kham'],
        muc: [['don-mau', 'Chọn đơn mẫu'], ['doi-diem', 'Sản phẩm đổi điểm, khuyến mại'], ['don-phong-kham', 'Đơn thuốc từ phòng khám']] },
      { slug: 'danh-sach-phieu-xuat', ten: 'Danh sách phiếu xuất', menu: 'Tạo phiếu → Bán hàng, khách hàng → Danh sách phiếu xuất', routes: ['/apply/exportManage'], mota: 'Tìm, xem nhanh, in phiếu bán; theo dõi hóa đơn điện tử và liên thông.' },
      { slug: 'khach-tra-lai', ten: 'Khách trả lại hàng', menu: 'Tạo phiếu → Bán hàng, khách hàng → Khách trả lại', routes: ['/apply/importUpdateReturn'], mota: 'Nhận lại hàng khách đã mua, chọn từ phiếu bán cũ.' },
      { slug: 'lich-su-khach', ten: 'Lịch sử mua hàng của khách', menu: ['Khai báo → Đối tác → Danh mục khách hàng → Lịch sử', 'Bán hàng → biểu tượng đồng hồ cạnh ô Khách hàng'], routes: ['hop:lich-su-khach'], pro: true }
    ]
  },
  {
    ten: 'Kho',
    thuMuc: 'kho',
    trang: [
      { slug: 'kiem-ke', ten: 'Kiểm kê tồn kho', menu: 'Tạo phiếu → Kho hàng, thu chi → Kiểm kê tồn kho', routes: ['/apply/inventoryManage', '/apply/inventoryPeriodicAdd', '/apply/inventoryPeriodic'], mota: 'Đếm hàng thực tế, so với số trên phần mềm và áp dụng chênh lệch.' },
      { slug: 'dieu-chuyen', ten: 'Điều chuyển hàng giữa các kho', menu: 'Tạo phiếu → Kho hàng, thu chi → Điều chuyển hàng hóa', routes: ['/apply/transferManage', '/apply/transferUpdate'], mota: 'Chuyển hàng từ chi nhánh này sang chi nhánh khác, có bước duyệt.' },
      { slug: 'ton-cac-chi-nhanh', ten: 'Xem tồn ở các chi nhánh', menu: 'Chuột phải dòng sản phẩm → Xem tồn các kho', routes: ['hop:ton-cac-kho'] },
      { slug: 'them-don-vi-tinh', ten: 'Thêm đơn vị tính khi lập phiếu', menu: 'Chuột phải dòng hàng → Thêm ĐVT (hoặc nút Thêm ĐVT ở chân phiếu)', routes: ['hop:them-dvt'], mota: 'Thêm đơn vị lớn hơn (Vỉ, Hộp) hoặc nhỏ hơn (Viên) khi đang lập phiếu.' }
    ]
  },
  {
    ten: 'Thu chi',
    thuMuc: 'thu-chi',
    trang: [
      { slug: 'quan-ly-thu-chi', ten: 'Quản lý thu chi', menu: 'Tạo phiếu → Kho hàng, thu chi → Quản lý thu chi', routes: ['/apply/financialManage'], mota: 'Lập phiếu thu nợ khách, trả nợ NCC, các khoản thu chi khác; xem sổ quỹ.',
        muc: [['thu-chi-cong-no', 'Thu chi công nợ'], ['thu-chi-khac', 'Thu chi khác'], ['so-quy', 'Sổ quỹ (bản PRO)']] }
    ]
  },
  {
    ten: 'Báo cáo',
    thuMuc: 'bao-cao',
    trang: [
      { slug: 'cach-xem-bao-cao', ten: 'Cách xem một báo cáo', mota: 'Bố cục chung của mọi báo cáo: bộ lọc, Xem báo cáo, Xuất Excel, chọn cột.' },
      { slug: 'doanh-thu-lai-lo', ten: 'Doanh thu, lãi lỗ', menu: 'Báo cáo → Doanh thu, lãi lỗ',
        routes: ['/report/reportProfit#lai-lo', '/report/ReportResultBussiness#ket-qua-kinh-doanh', '/report/reportExportDetail#xuat-hang', '/report/ReportBalanceIncurred#can-doi-phat-sinh'],
        muc: [['lai-lo', 'Lãi lỗ'], ['ket-qua-kinh-doanh', 'Kết quả kinh doanh'], ['xuat-hang', 'Xuất hàng'], ['can-doi-phat-sinh', 'Cân đối phát sinh']] },
      { slug: 'kho-hang', ten: 'Báo cáo kho hàng', menu: 'Báo cáo → Kho hàng',
        routes: ['/apply/inventoryProduct#ton-kho', '/report/ReportImportExportRest#nhap-xuat-ton', '/report/ReportStockCard#the-kho', '/report/ReportNearDateOutStock#can-date-sap-het', '/report/ReportAdjustmentInventoryImportExport#dieu-chinh-kiem-ke', '/report/reportTransferManage#dieu-chuyen-kho'],
        muc: [['ton-kho', 'Tồn kho'], ['nhap-xuat-ton', 'Nhập – xuất – tồn'], ['the-kho', 'Thẻ kho'], ['can-date-sap-het', 'Hàng cận date – sắp hết'], ['dieu-chinh-kiem-ke', 'Điều chỉnh kiểm kê – xuất hủy'], ['dieu-chuyen-kho', 'Điều chuyển kho']] },
      { slug: 'nhap-hang-cong-no', ten: 'Nhập hàng, công nợ', menu: 'Báo cáo → Nhập hàng, công nợ',
        routes: ['/report/reportImportDetail#nhap-hang', '/report/reportImportExportReturn#hang-tra-lai', '/report/reportDebtDetail#chi-tiet-cong-no', '/report/reportDebt#tong-hop-doanh-thu-cong-no'],
        muc: [['nhap-hang', 'Nhập hàng'], ['hang-tra-lai', 'Hàng trả lại'], ['chi-tiet-cong-no', 'Chi tiết công nợ'], ['tong-hop-doanh-thu-cong-no', 'Tổng hợp doanh thu – công nợ']] },
      { slug: 'thong-bao-dung-het-thuoc', ten: 'Gửi thông báo dùng hết thuốc', menu: 'Tiện ích → Thông báo, tin nhắn → Gửi thông báo dùng hết thuốc', routes: ['/report/notificationExport'], mota: 'Nhắc khách (đã cài App) khi thuốc đã mua sắp dùng hết.' }
    ]
  },
  {
    ten: 'Sổ GPP',
    thuMuc: 'so-gpp',
    trang: [
      { slug: 'so-ghi-chep', ten: 'Sổ ghi chép (khiếu nại, tác dụng phụ, thu hồi, bảo quản)', menu: 'Sổ GPP',
        routes: ['/reportGpp/reportComplaintCustomer#khieu-nai', '/reportGpp/reportDrugSideEffect#tac-dung-phu', '/reportGpp/reportWithDrawSuspensionCirculationDrug#thu-hoi-dinh-chi', '/reportGpp/reportErrorCondition#vi-pham-bao-quan'],
        muc: [['khieu-nai', 'Sổ theo dõi khiếu nại của khách hàng'], ['tac-dung-phu', 'Sổ theo dõi tác dụng phụ của thuốc'], ['thu-hoi-dinh-chi', 'Sổ theo dõi thu hồi – đình chỉ lưu hành'], ['vi-pham-bao-quan', 'Sổ theo dõi vi phạm điều kiện bảo quản']] },
      { slug: 'so-bao-cao', ten: 'Sổ tự lập từ dữ liệu nhập, bán', menu: 'Sổ GPP',
        routes: ['/reportGpp/reportMedicineEntryBook#kiem-nhap-thuoc', '/reportGpp/reportQuanlityControl#kiem-soat-chat-luong', '/reportGpp/reportTrackingPatient#theo-doi-benh-nhan', '/reportGpp/reportTrackPrescripDrug#ban-theo-don', '/reportGpp/trackingSpecialPharma#thuoc-kiem-soat-dac-biet'],
        muc: [['kiem-nhap-thuoc', 'Sổ kiểm nhập thuốc'], ['kiem-soat-chat-luong', 'Kiểm soát chất lượng định kỳ'], ['theo-doi-benh-nhan', 'Theo dõi bệnh nhân'], ['ban-theo-don', 'Bán thuốc theo đơn / không theo đơn'], ['thuoc-kiem-soat-dac-biet', 'Thuốc kiểm soát đặc biệt']] },
      { slug: 've-sinh', ten: 'Sổ vệ sinh nhà thuốc', menu: 'Sổ GPP → Nhập và bảo quản thuốc → Sổ theo dõi vệ sinh nhà thuốc', routes: ['/reportGpp/trackingHygiene'] }
    ]
  },
  {
    ten: 'Thuế HKD',
    thuMuc: 'thue-hkd',
    trang: [
      { slug: 'hddt-co-quan-thue', ten: 'Hóa đơn điện tử từ cơ quan thuế', menu: 'Thuế HKD → Quản lý hóa đơn điện tử từ CQ Thuế', routes: ['/infoDataThue'] },
      { slug: 'to-khai-thue', ten: 'Tờ khai thuế', menu: 'Thuế HKD → Tờ khai thuế', routes: ['/taxHtkkManage', '/taxHtkkModififer', '/taxHtkkModififerV2'] },
      { slug: 'so-ke-toan', ten: 'Sổ kế toán HKD', menu: 'Thuế HKD → Sổ kế toán HKD', routes: ['hop:so-ke-toan-hkd', '/tax#so-nghia-vu-thue', '/tax/salary#so-tien-luong', '/tax/expenseTaxReport#so-chi-phi'],
        muc: [['so-nghia-vu-thue', 'Sổ theo dõi nghĩa vụ thuế'], ['so-tien-luong', 'Sổ thanh toán tiền lương'], ['so-chi-phi', 'Sổ theo dõi chi phí (S3)']] },
      { slug: 'du-lieu-to-khai', ten: 'Dữ liệu tờ khai định kỳ, bảng kê', menu: ['Thuế HKD → Dữ liệu tờ khai thuế định kỳ', 'Thuế HKD → Dữ liệu bảng kê 01-2-CNKD-TT40'], routes: ['/taxReturn#du-lieu-to-khai', 'hop:bang-ke-01-2#bang-ke'],
        muc: [['du-lieu-to-khai', 'Dữ liệu tờ khai định kỳ'], ['bang-ke', 'Bảng kê 01-2/CNKD']] }
    ]
  },
  {
    ten: 'Tiện ích',
    thuMuc: 'tien-ich',
    trang: [
      { slug: 'don-vi-tai-khoan', ten: 'Đơn vị, tài khoản', menu: 'Tiện ích → Đơn vị, tài khoản',
        routes: ['hop:thong-tin-don-vi#thong-tin-don-vi', '/sercurity/userManage#nguoi-dung', '/report/notificationAction#lich-su-hoat-dong', '/extention/DateLock#khoa-so'],
        muc: [['thong-tin-don-vi', 'Thông tin đơn vị sử dụng'], ['nguoi-dung', 'Người dùng và phân quyền'], ['lich-su-hoat-dong', 'Lịch sử hoạt động'], ['khoa-so', 'Khóa sổ']] },
      { slug: 'thiet-lap-ban-hang', ten: 'Thiết lập bán hàng', menu: 'Tiện ích → Thiết lập bán hàng',
        routes: ['/sercurity/setting#thiet-lap-chung', '/extention/bankPartner#thanh-toan', '/declare/settingPoint#tich-diem', '/declare/teamplatePrint#mau-in', '/declare/instruction#in-hdsd'],
        muc: [['thiet-lap-chung', 'Thiết lập chung'], ['thanh-toan', 'Thiết lập thanh toán (QR ngân hàng)'], ['tich-diem', 'Thiết lập tích điểm'], ['mau-in', 'Mẫu in'], ['in-hdsd', 'In hướng dẫn sử dụng thuốc']] },
      { slug: 'thong-bao-tin-nhan', ten: 'Thông báo, tin nhắn', menu: 'Tiện ích → Thông báo, tin nhắn',
        routes: ['/extention/GetNotificationDQG#thong-bao-syt', '/report/notificationHistory#lich-su-thong-bao', '/declare/teamplateNotification#mau-tin-nhan'],
        muc: [['thong-bao-syt', 'Thông báo từ Sở Y tế'], ['lich-su-thong-bao', 'Lịch sử thông báo'], ['mau-tin-nhan', 'Mẫu tin nhắn']] }
    ]
  },
  {
    ten: 'Đơn online, liên kết',
    thuMuc: 'don-online',
    trang: [
      { slug: 'don-hang-online', ten: 'Đơn hàng online', menu: 'Biểu tượng giỏ hàng bên phải menu xanh', routes: ['/apply/cartManage', '/apply/cartDetail', 'hop:don-hang-online'] },
      { slug: 'tin-nhan-khach', ten: 'Tin nhắn từ khách hàng', menu: 'Biểu tượng máy bay giấy bên phải menu xanh', routes: ['/report/notificationCustomer', 'hop:tin-nhan-khach'] },
      { slug: 'don-hang-mypha', ten: 'Đơn hàng Mypha', menu: 'Trang chủ → nút ĐH Mypha', routes: ['hop:don-hang-mypha'] },
      { slug: 'lien-ket-phong-kham', ten: 'Liên kết phòng khám', menu: 'Dải trên cùng → Liên kết phòng khám', routes: ['/WebPrescriptionManage', '/WebPrescriptionUpdate'] },
      { slug: 'thu-vien-don-thuoc', ten: 'Thư viện đơn thuốc', menu: 'Dải trên cùng → Thư viện đơn thuốc', routes: ['hop:thu-vien-don-thuoc'] },
      { slug: 'ho-tro-thue', ten: 'Hỗ trợ thuế', menu: 'Dải trên cùng → Hỗ trợ thuế', routes: ['hop:ho-tro-thue'] }
    ]
  },
  {
    ten: 'Câu hỏi thường gặp',
    thuMuc: 'hoi-dap',
    trang: [{ slug: 'index', ten: 'Câu hỏi thường gặp' }]
  }
]
