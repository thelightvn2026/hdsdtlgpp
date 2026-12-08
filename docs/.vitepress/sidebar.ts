// TỰ SINH bởi scripts/tao-khung.mjs từ scripts/trang.mjs. Đừng sửa tay.
import type { DefaultTheme } from 'vitepress'

export const sidebar: DefaultTheme.Sidebar = [
  {
    "text": "Bắt đầu",
    "collapsed": false,
    "items": [
      {
        "text": "Giới thiệu phần mềm",
        "link": "/bat-dau/gioi-thieu"
      },
      {
        "text": "Có gì mới trong bản này",
        "link": "/bat-dau/co-gi-moi"
      },
      {
        "text": "Video hướng dẫn",
        "link": "/bat-dau/video-huong-dan"
      },
      {
        "text": "Đăng nhập, đổi chi nhánh, đổi mật khẩu",
        "link": "/bat-dau/dang-nhap"
      },
      {
        "text": "Giao diện chung",
        "link": "/bat-dau/giao-dien-chung"
      },
      {
        "text": "Phím tắt",
        "link": "/bat-dau/phim-tat"
      }
    ]
  },
  {
    "text": "Khai báo",
    "collapsed": true,
    "items": [
      {
        "text": "Hàng hóa",
        "items": [
          {
            "text": "Danh mục sản phẩm",
            "link": "/khai-bao/danh-muc-san-pham"
          },
          {
            "text": "Thêm, sửa hàng hóa",
            "link": "/khai-bao/them-sua-hang-hoa"
          },
          {
            "text": "Thêm hàng từ thư viện thuốc",
            "link": "/khai-bao/thu-vien-thuoc"
          },
          {
            "text": "Thêm sản phẩm từ Excel",
            "link": "/khai-bao/them-tu-excel"
          },
          {
            "text": "Nhóm sản phẩm",
            "link": "/khai-bao/nhom-san-pham"
          },
          {
            "text": "Vị trí sản phẩm",
            "link": "/khai-bao/vi-tri"
          },
          {
            "text": "In mã vạch",
            "link": "/khai-bao/in-ma-vach"
          },
          {
            "text": "Đơn vị tính",
            "link": "/khai-bao/don-vi-tinh"
          }
        ]
      },
      {
        "text": "Đối tác",
        "items": [
          {
            "text": "Nhà cung cấp",
            "link": "/khai-bao/nha-cung-cap"
          },
          {
            "text": "Khách hàng",
            "link": "/khai-bao/khach-hang"
          },
          {
            "text": "Bác sĩ",
            "link": "/khai-bao/bac-si"
          }
        ]
      },
      {
        "text": "Bán hàng và thu chi",
        "items": [
          {
            "text": "Đơn thuốc mẫu",
            "link": "/khai-bao/don-thuoc-mau"
          },
          {
            "text": "Hình thức thanh toán",
            "link": "/khai-bao/hinh-thuc-thanh-toan"
          },
          {
            "text": "Nhóm thu chi",
            "link": "/khai-bao/nhom-thu-chi"
          }
        ]
      }
    ]
  },
  {
    "text": "Nhập hàng",
    "collapsed": true,
    "items": [
      {
        "text": "Nhập tồn đầu kỳ",
        "link": "/nhap-hang/nhap-ton-dau-ky"
      },
      {
        "text": "Lập phiếu nhập hàng",
        "link": "/nhap-hang/lap-phieu-nhap"
      },
      {
        "text": "Nhập hàng từ hóa đơn điện tử (XML, PDF)",
        "link": "/nhap-hang/nhap-tu-hddt"
      },
      {
        "text": "Danh sách phiếu nhập",
        "link": "/nhap-hang/danh-sach-phieu-nhap"
      },
      {
        "text": "Trả hàng nhà cung cấp",
        "link": "/nhap-hang/tra-hang-ncc"
      },
      {
        "text": "Dự trù hàng hóa",
        "link": "/nhap-hang/du-tru-hang-hoa"
      },
      {
        "text": "Lịch sử nhà cung cấp",
        "link": "/nhap-hang/lich-su-ncc"
      }
    ]
  },
  {
    "text": "Bán hàng",
    "collapsed": true,
    "items": [
      {
        "text": "Lập hóa đơn bán hàng",
        "link": "/ban-hang/lap-hoa-don"
      },
      {
        "text": "Bán theo đơn thuốc",
        "link": "/ban-hang/ban-theo-don"
      },
      {
        "text": "Đơn mẫu, đổi điểm, đơn phòng khám",
        "link": "/ban-hang/don-mau-doi-diem-phong-kham"
      },
      {
        "text": "Danh sách phiếu xuất",
        "link": "/ban-hang/danh-sach-phieu-xuat"
      },
      {
        "text": "Khách trả lại hàng",
        "link": "/ban-hang/khach-tra-lai"
      },
      {
        "text": "Lịch sử mua hàng của khách",
        "link": "/ban-hang/lich-su-khach"
      }
    ]
  },
  {
    "text": "Kho",
    "collapsed": true,
    "items": [
      {
        "text": "Kiểm kê tồn kho",
        "link": "/kho/kiem-ke"
      },
      {
        "text": "Điều chuyển hàng giữa các kho",
        "link": "/kho/dieu-chuyen"
      },
      {
        "text": "Xem tồn ở các chi nhánh",
        "link": "/kho/ton-cac-chi-nhanh"
      },
      {
        "text": "Thêm đơn vị tính khi lập phiếu",
        "link": "/kho/them-don-vi-tinh"
      }
    ]
  },
  {
    "text": "Thu chi",
    "collapsed": true,
    "items": [
      {
        "text": "Quản lý thu chi",
        "link": "/thu-chi/quan-ly-thu-chi"
      }
    ]
  },
  {
    "text": "Báo cáo",
    "collapsed": true,
    "items": [
      {
        "text": "Cách xem một báo cáo",
        "link": "/bao-cao/cach-xem-bao-cao"
      },
      {
        "text": "Doanh thu, lãi lỗ",
        "link": "/bao-cao/doanh-thu-lai-lo"
      },
      {
        "text": "Báo cáo kho hàng",
        "link": "/bao-cao/kho-hang"
      },
      {
        "text": "Nhập hàng, công nợ",
        "link": "/bao-cao/nhap-hang-cong-no"
      },
      {
        "text": "Gửi thông báo dùng hết thuốc",
        "link": "/bao-cao/thong-bao-dung-het-thuoc"
      }
    ]
  },
  {
    "text": "Sổ GPP",
    "collapsed": true,
    "items": [
      {
        "text": "Sổ ghi chép (khiếu nại, tác dụng phụ, thu hồi, bảo quản)",
        "link": "/so-gpp/so-ghi-chep"
      },
      {
        "text": "Sổ tự lập từ dữ liệu nhập, bán",
        "link": "/so-gpp/so-bao-cao"
      },
      {
        "text": "Sổ vệ sinh nhà thuốc",
        "link": "/so-gpp/ve-sinh"
      }
    ]
  },
  {
    "text": "Thuế HKD",
    "collapsed": true,
    "items": [
      {
        "text": "Hóa đơn điện tử từ cơ quan thuế",
        "link": "/thue-hkd/hddt-co-quan-thue"
      },
      {
        "text": "Tờ khai thuế",
        "link": "/thue-hkd/to-khai-thue"
      },
      {
        "text": "Sổ kế toán HKD",
        "link": "/thue-hkd/so-ke-toan"
      },
      {
        "text": "Dữ liệu tờ khai định kỳ, bảng kê",
        "link": "/thue-hkd/du-lieu-to-khai"
      }
    ]
  },
  {
    "text": "Tiện ích",
    "collapsed": true,
    "items": [
      {
        "text": "Đơn vị, tài khoản",
        "link": "/tien-ich/don-vi-tai-khoan"
      },
      {
        "text": "Thiết lập bán hàng",
        "link": "/tien-ich/thiet-lap-ban-hang"
      },
      {
        "text": "Thông báo, tin nhắn",
        "link": "/tien-ich/thong-bao-tin-nhan"
      }
    ]
  },
  {
    "text": "Đơn online, liên kết",
    "collapsed": true,
    "items": [
      {
        "text": "Đơn hàng online",
        "link": "/don-online/don-hang-online"
      },
      {
        "text": "Tin nhắn từ khách hàng",
        "link": "/don-online/tin-nhan-khach"
      },
      {
        "text": "Đơn hàng Mypha",
        "link": "/don-online/don-hang-mypha"
      },
      {
        "text": "Liên kết phòng khám",
        "link": "/don-online/lien-ket-phong-kham"
      },
      {
        "text": "Thư viện đơn thuốc",
        "link": "/don-online/thu-vien-don-thuoc"
      },
      {
        "text": "Hỗ trợ thuế",
        "link": "/don-online/ho-tro-thue"
      }
    ]
  },
  {
    "text": "Câu hỏi thường gặp",
    "collapsed": true,
    "items": [
      {
        "text": "Câu hỏi thường gặp",
        "link": "/hoi-dap/"
      }
    ]
  }
]
