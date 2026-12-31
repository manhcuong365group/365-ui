// Từ điển tên giao diện, 365 tự viết: tên chuẩn tiếng Anh, tên tiếng Việt, tên hay gọi. Dùng chung cho lệnh tim-mau và trang thư viện.
// Mỗi dòng: tên Anh (cách nhau bằng dấu /) | tên Việt | tên hay gọi, cách nhau bằng dấu phẩy | loại trong loai.mjs | dùng khi nào | mẫu 365 (id trong moi.json)
import { nhanLoai, tachTu } from "./loai.mjs";

const BANG = `
Button | Nút bấm | nút, nút lệnh, nút thao tác, nút lưu | nut | Bấm để làm một việc ngay trên trang. | NutBam
Primary button | Nút chính | nút nổi bật, nút màu đậm, nút quan trọng nhất | nut | Việc chính của màn hình, mỗi vùng chỉ một nút. | NutBam
Secondary button / Outline button | Nút phụ | nút viền, nút trắng | nut | Việc ít quan trọng hơn, đứng cạnh nút chính. | NutBam
Destructive button | Nút xoá | nút đỏ, nút huỷ dữ liệu, nút nguy hiểm | nut | Việc khó lấy lại. Phải hỏi lại trước khi làm. | NutBam HopThoai
Icon button | Nút chỉ có biểu tượng | nút icon, nút hình, nút không chữ | nut | Chỗ hẹp, biểu tượng ai cũng hiểu. Vẫn cần tên cho trình đọc màn hình. | ChuGiaiThich
Loading button | Nút đang chạy | nút xoay, nút chờ, nút đang lưu | nut | Đã bấm, đang chờ xong. Giữ nguyên bề rộng nút. | NutBam
Floating action button / FAB | Nút nổi góc màn hình | nút tròn góc phải, nút cộng nổi, nút nổi | nut | Một việc chính luôn trong tầm tay trên điện thoại. |
Call button / Click-to-call | Nút gọi | nút gọi điện, nút hotline, nút điện thoại, gọi ngay, nút alo | nut | Bấm là gọi số cửa hàng. | GoiZalo MenuChanTrang
Chat button | Nút nhắn Zalo | nút zalo, nút chat, nút nhắn tin, bong bóng chat | nut | Mở Zalo hoặc khung chat với cửa hàng. | GoiZalo MenuChanTrang
Call to action / CTA | Khối kêu gọi | nút kêu gọi, khối mời mua, dải kêu gọi hành động | tiep-thi | Mời khách gọi, nhắn hoặc để lại số ở cuối phần nội dung. | GoiZalo BaoGia
Add to cart button | Nút thêm vào giỏ | nút mua, nút mua hàng, bỏ vào giỏ | gio-hang | Đưa sản phẩm vào giỏ, không rời trang. | TheSanPham
Share button | Nút chia sẻ | nút share, chia sẻ facebook, gửi link | nut | Gửi trang này cho người khác. |
Copy button | Nút sao chép | nút copy, nút chép, chép mã | nut | Chép mã, số tài khoản hoặc link. |
Back to top button | Nút lên đầu trang | nút mũi tên lên, về đầu trang, cuộn lên trên | nut | Trang dài, đưa người xem về đầu. |
Split button | Nút có thêm lựa chọn | nút chia, nút kèm mũi tên, nút hai phần | nhom-nut | Một việc hay dùng, kèm vài việc gần giống trong menu. |
Button group / Toolbar | Nhóm nút | thanh công cụ, dãy nút, hàng nút | nhom-nut | Các nút cùng một nhóm việc đứng sát nhau. | NhomNut ChuGiaiThich
Segmented control / Toggle group | Nhóm nút chọn một | nút ngày tuần tháng, nút chuyển kiểu xem, nút gạt nhiều nấc | nhom-nut | Đổi giữa 2 đến 5 kiểu xem, thấy hết lựa chọn. | NhomNut
Link / Text link | Link chữ | chữ bấm được, đường link, chữ gạch chân | lien-ket | Dẫn sang trang khác. Làm một việc thì dùng nút. | LinkTrang
Form | Form nhập | biểu mẫu, mẫu điền, phiếu nhập | form | Nhiều ô nhập rồi bấm gửi một lần. | FormPhieu
Quote form / Lead form | Form nhận báo giá | form để lại số, form tư vấn, form liên hệ, đăng ký tư vấn | form | Khách để lại số để được gọi lại. | BaoGia
Text field / Input | Ô nhập | ô gõ chữ, ô điền, ô text, khung nhập | o-nhap | Gõ một dòng chữ ngắn. | FormPhieu
Text area | Ô nhập nhiều dòng | ô ghi chú, khung ghi chú, ô nội dung dài | o-nhap | Ghi chú hoặc nội dung dài. | FormPhieu
Number input / Stepper input | Ô nhập số | ô số lượng, nút cộng trừ, tăng giảm số lượng | o-nhap | Nhập số lượng, có nút tăng giảm. |
Currency input | Ô nhập tiền | ô giá tiền, ô nhập giá | o-nhap | Tự thêm dấu chấm ngăn nghìn khi gõ. | FormPhieu
Password field | Ô mật khẩu | ô pass, nút hiện mật khẩu, con mắt mật khẩu | o-nhap | Ẩn chữ khi gõ, có nút hiện lại. |
One-time code input / OTP input | Ô nhập mã OTP | mã xác nhận, ô 6 số, mã sms | o-nhap | Nhập mã gửi qua tin nhắn hoặc email. |
Label | Nhãn của ô nhập | tên ô, chữ trên ô | o-nhap | Nói ô này cần điền gì, luôn hiện. | FormPhieu
Placeholder | Chữ mờ trong ô | chữ gợi ý trong ô, chữ xám trong ô | o-nhap | Ví dụ cách điền. Không thay cho nhãn. | FormPhieu
Inline validation / Field error | Báo lỗi dưới ô nhập | chữ đỏ dưới ô, viền đỏ, lỗi nhập liệu | form | Nói ô nào sai và sửa thế nào, ngay tại ô. | FormPhieu BaoGia
Select | Ô chọn | ô xổ xuống, danh sách xổ xuống, ô thả xuống | o-chon | Chọn một trong danh sách ngắn. | FormPhieu
Combobox / Autocomplete | Ô chọn có tìm | gõ để tìm, ô gợi ý khi gõ, ô chọn gõ được | o-chon | Danh sách dài như mã hàng, khách hàng. | ChonTim
Multi-select | Ô chọn nhiều | chọn nhiều mục, chọn nhiều cái | o-chon | Chọn nhiều giá trị trong một ô. |
Date picker | Ô chọn ngày | lịch chọn ngày, ô ngày tháng, bảng lịch | ngay | Chọn một ngày bằng lịch hoặc gõ. | ChonNgay
Date range picker | Ô chọn khoảng ngày | từ ngày đến ngày, chọn khoảng thời gian | ngay | Lọc báo cáo theo khoảng ngày. |
Time picker | Ô chọn giờ | chọn giờ, chọn khung giờ, giờ hẹn | ngay | Hẹn giờ lắp đặt, giao hàng. |
Checkbox | Ô tích | ô tick, ô vuông chọn, ô đánh dấu | tich-chon | Chọn được nhiều mục cùng lúc. | OTick
Radio button | Ô chọn tròn | nút tròn, chọn một trong nhiều | tich-chon | Chỉ chọn một, thấy hết lựa chọn. | OTick
Switch / Toggle | Công tắc bật tắt | nút gạt, nút bật tắt, công tắc | tich-chon | Bật hoặc tắt có hiệu lực ngay. | CongTac
File upload / Dropzone | Khu tải tệp lên | ô tải ảnh, kéo thả file, đính kèm file, up ảnh | tai-tep | Gửi ảnh, chứng từ hoặc file Excel. |
Slider / Range | Thanh kéo chọn giá trị | thanh kéo giá, thanh trượt | thanh-truot | Chọn mức gần đúng, ví dụ khoảng giá. |
Color picker | Bảng chọn màu | ô chọn màu, chọn màu sơn | mau-sac | Chọn một màu. |
Search box | Ô tìm kiếm | ô search, thanh tìm kiếm, kính lúp | tim-kiem | Gõ để tìm trong trang. | BoLoc
Command palette | Bảng lệnh nhanh | tìm lệnh nhanh, ctrl k, hộp tìm giữa màn hình | tim-kiem | Gõ để mở trang hoặc làm việc nhanh. | LenhNhanh
Filter bar | Hàng lọc | bộ lọc, thanh lọc, lọc danh sách | bo-loc | Thu hẹp danh sách theo vài điều kiện. | BoLoc
Filter chip | Chip lọc | viên lọc, nút lọc tròn, thẻ lọc nhỏ | bo-loc | Lọc nhanh một chạm trên điện thoại. | SoLieuMay
Table / Data table | Bảng dữ liệu | bảng, bảng kê, danh sách dạng bảng, bảng excel | bang | So nhiều dòng theo cùng các cột. | BangDuLieu
Sortable column | Cột bấm để sắp xếp | mũi tên trên cột, xếp tăng giảm, sắp xếp cột | bang | Bấm tên cột để xếp lại bảng. | BangDuLieu
Sticky header | Đầu bảng dính | dòng tiêu đề đứng yên, đầu trang dính, thanh đứng yên khi cuộn | dau-trang | Cuộn xuống vẫn thấy tiêu đề. | DauTrang BangDuLieu
Bulk action bar | Thanh việc cho nhiều dòng | thao tác hàng loạt, chọn nhiều rồi xoá, thanh khi đã chọn | bang | Hiện khi đã tích vài dòng. | OTick
Row menu / Kebab menu | Menu ba chấm | nút ba chấm, dấu ba chấm, menu của dòng | menu | Các việc phụ của một dòng. | MenuDong
Pagination | Phân trang | số trang, nút trang sau, chuyển trang | phan-trang | Danh sách dài chia thành trang. | PhanTrang
Load more / Infinite scroll | Nút xem thêm | tải thêm, cuộn tới đâu tải tới đó, xem thêm sản phẩm | phan-trang | Thêm mục vào cuối danh sách, không đổi trang. |
Dropdown menu | Menu thả xuống | menu xổ, bảng chọn việc, menu sổ xuống | menu | Bấm một nút thì hiện danh sách việc. | MenuDong DoiHeThong
Context menu | Menu chuột phải | bấm chuột phải, nhấn giữ hiện menu | menu | Việc của đúng chỗ đang bấm. |
Hamburger menu | Nút ba gạch | menu ba gạch, nút menu điện thoại, ba dấu gạch ngang | menu-di-dong | Mở menu chính trên điện thoại. | KhungUngDung
Navigation bar / Navbar | Thanh menu trên | menu ngang, thanh đầu trang, menu trên cùng | dieu-huong | Menu chính ở đầu trang. | KhungUngDung
Mega menu | Menu lớn nhiều cột | menu danh mục lớn, menu xổ cả bảng | dieu-huong | Nhiều danh mục sản phẩm, có ảnh. |
Sidebar | Menu bên trái | thanh bên, menu dọc, cột menu | dieu-huong | Menu chính của phần mềm nội bộ. | KhungUngDung
App switcher | Nút đổi hệ thống | chuyển phần mềm, lưới ứng dụng, nút chín chấm | dieu-huong | Sang hệ thống khác của công ty. | DoiHeThong
Bottom navigation / Tab bar | Menu đáy điện thoại | thanh dưới cùng, menu dưới, thanh tab dưới | menu-di-dong | 3 đến 5 mục chính, vừa tầm ngón cái. | MenuDay
Sticky bottom bar | Thanh dính đáy màn hình | thanh gọi dưới chân, nút dính dưới, menu chân trang | menu-di-dong | Gọi, Zalo, chỉ đường luôn hiện trên điện thoại. | MenuChanTrang
App grid / Launcher grid | Lưới biểu tượng chức năng | lưới menu, ô vuông chức năng, lưới icon | menu-di-dong | Màn hình đầu có nhiều chức năng. | LuoiMenu
Breadcrumb | Đường dẫn trang | vệt bánh mì, trang chủ mũi tên danh mục, đang ở đâu | breadcrumb | Cho biết đang ở cấp nào, bấm để lùi. | DuongDan DuongDanWeb
Back link | Nút quay lại | mũi tên quay lại, về trang trước, nút back | lien-ket | Lùi một cấp. | DauTrang DuongDanWeb
Tabs | Hàng tab | thẻ chuyển phần, tab ngang, chuyển tab | tab | Các phần cùng cấp trong một trang. | HangTab
Table of contents | Mục lục bài viết | mục lục, danh sách phần trong bài | dieu-huong | Bài dài, bấm để nhảy tới phần cần đọc. |
Page header | Đầu trang | tiêu đề trang, phần tên trang | dau-trang | Tên trang và việc chính của trang. | DauTrang
App shell | Khung phần mềm | khung hệ thống, khung quản trị, bố cục trang quản trị | khung-trang | Menu trái, thanh trên và vùng nội dung. | KhungUngDung
Dialog / Modal | Hộp thoại | cửa sổ nổi, popup, bảng hiện giữa màn hình, khung bật lên | hop-thoai | Việc ngắn cần làm xong rồi quay lại. | HopThoai
Confirm dialog / Alert dialog | Hộp hỏi lại | hộp xác nhận, bạn có chắc không, hỏi trước khi xoá | hop-thoai | Hỏi lại trước việc khó lấy lại. | HopThoai
Bottom sheet | Bảng trượt từ dưới lên | tấm trượt dưới, khung kéo từ dưới, bảng đẩy từ đáy | ngan-keo | Hộp thoại kiểu điện thoại, vừa tầm tay. | NganKeo HopThoai
Drawer / Side sheet | Ngăn kéo cạnh màn hình | bảng trượt, bảng trượt từ bên phải, khung trượt bên | ngan-keo | Xem nhanh một mục, không rời danh sách. | NganKeo
Overlay / Backdrop | Nền tối phía sau | lớp phủ mờ, nền mờ, màn đen sau popup | hop-thoai | Che trang phía sau khi hộp thoại mở. | HopThoai NganKeo
Popover | Khung nổi cạnh nút | bảng nhỏ bật ra, ô nổi | goi-y | Nội dung ngắn gắn với chỗ vừa bấm. |
Tooltip | Chữ giải thích khi rê chuột | chú thích nổi, rê chuột hiện chữ, bong bóng chữ | goi-y | Giải thích nút hoặc chữ viết tắt. | ChuGiaiThich
Toast / Snackbar | Thông báo nhanh ở góc | thông báo nổi, báo xong rồi tự mất, thông báo góc màn hình | thong-bao | Báo vừa làm xong, tự tắt. | BaoNhanh
Alert / Inline message | Khung thông báo trong trang | khung cảnh báo, ô báo lỗi, dải thông báo | thong-bao | Tin cần đọc, nằm yên trong trang. | KhungBao
Announcement bar | Dải thông báo đầu trang | thanh khuyến mãi trên cùng, dòng chạy trên đầu | thong-bao | Tin chung của cả web, ví dụ lịch nghỉ. |
Callout | Ghi chú bên cạnh nội dung | khung lưu ý, khung mẹo, hộp ghi nhớ | thong-bao | Lưu ý hoặc mẹo trong bài hướng dẫn. | GhiChu
Notification center | Danh sách thông báo | chuông thông báo, nút chuông, hộp thông báo | thong-bao | Xem lại các thông báo đã nhận. |
Notification badge | Chấm đỏ báo số | số đỏ trên biểu tượng, chấm đỏ, số chưa đọc | huy-hieu | Còn bao nhiêu việc chưa xem. | MenuDay LuoiMenu
Badge / Status tag | Nhãn trạng thái | nhãn màu, huy hiệu, chữ có chấm màu | huy-hieu | Trạng thái ngắn: Chờ duyệt, Đã nhập. | NhanTrangThai
Discount badge | Nhãn giảm giá | tem giảm giá, góc giảm phần trăm, nhãn sale | huy-hieu | Mức giảm trên ảnh sản phẩm. | TheSanPham
Card | Thẻ nội dung | thẻ, khung trắng, ô bo góc | the | Gom thông tin của một thứ. | TheKhung
Product card | Thẻ sản phẩm | ô sản phẩm, khung sản phẩm, sản phẩm có giá | the-san-pham | Ảnh, tên, giá và nút mua. | TheSanPham
Blog card / Article card | Thẻ bài viết | ô tin tức, khung bài viết, tin mới | tiep-thi | Ảnh, tên bài và ngày đăng. | TheBaiViet TrangBaiViet
Stat card / KPI card | Thẻ số liệu | ô số liệu, ô con số, chỉ số tổng quan | so-lieu | Một con số kèm so với kỳ trước. | TheSoLieu SoLieuMay
Chart | Biểu đồ | đồ thị, biểu đồ cột, biểu đồ đường, biểu đồ tròn | bieu-do | So sánh hoặc xem xu hướng. |
Dashboard | Trang tổng quan | bảng điều khiển, trang số liệu, màn hình tổng | tong-quan | Tình hình chung trong một màn hình. | TheSoLieu KhungUngDung TrangTongQuan
List item / Settings list | Danh sách mục bấm vào | dòng có mũi tên, danh sách cài đặt, mục cài đặt | danh-sach | Mỗi dòng mở sang một trang. | MucBam
Description list | Danh sách thông tin | bảng thông tin hai cột, nhãn và giá trị, thông số | danh-sach | Thông tin chi tiết của một mục. | TheKhung
Accordion / Collapsible | Mục đóng mở | bấm để xổ nội dung, phần gập lại, xổ ra thu vào | gap-mo | Giấu bớt phần ít đọc. | MucDongMo HoiDap
FAQ | Hỏi đáp | câu hỏi thường gặp, hỏi đáp cuối trang | gap-mo | Trả lời câu khách hay hỏi. | HoiDap
Avatar | Ảnh đại diện | hình tròn người dùng, ảnh hồ sơ, chữ cái tên | avatar | Cho biết ai đang làm. | NhomNguoi
Avatar group | Nhóm người tham gia | ảnh tròn xếp chồng, danh sách người phụ trách | avatar | Nhiều người cùng một việc. | NhomNguoi
Carousel / Slideshow | Ảnh trượt ngang | slide ảnh, banner chạy, trình chiếu, ảnh tự chuyển | anh | Lướt nhiều ảnh trong một khung. |
Gallery | Bộ ảnh | thư viện ảnh, album, lưới ảnh công trình | anh | Nhiều ảnh thực tế, bấm xem to. | BoAnhXe
Lightbox | Xem ảnh phóng to | bấm ảnh hiện to, xem ảnh toàn màn hình | anh | Phóng to ảnh trên nền tối. | XemAnh BoAnhXe
Before/after slider | So sánh trước sau | thanh kéo so hai ảnh, ảnh trước và sau | anh | Kéo để so ảnh trước và sau khi làm. | SoSanhDanPhim TruocSau
Hero section / Banner | Khối đầu trang giới thiệu | banner lớn, ảnh lớn đầu trang, khối mở đầu | tiep-thi | Phần đầu tiên khách thấy trên trang chủ. | TrangChu
Trust bar / USP bar | Dải cam kết | hàng cam kết, chính hãng bảo hành, vì sao chọn chúng tôi | tiep-thi | Vài lý do yên tâm, ngắn gọn. | CamKet
Testimonial | Lời khách nhận xét | khách nói gì, cảm nhận khách hàng, phản hồi khách | tiep-thi | Nhận xét thật của khách. Không tự viết hộ. |
Star rating | Đánh giá sao | năm sao, chấm sao, số sao | danh-gia | Điểm đánh giá sản phẩm. Chỉ dùng số thật. |
Pricing table | Bảng giá | so sánh gói, bảng so sánh gói phim, các gói dịch vụ | bang-gia | So giá và nội dung các gói. | GoiPhim BangGiaGoi
Shopping cart | Giỏ hàng | giỏ, trang giỏ hàng, giỏ mua | gio-hang | Xem lại hàng trước khi đặt. | TrangGioHang
Checkout | Trang đặt hàng | trang thanh toán, điền địa chỉ mua hàng | gio-hang | Điền thông tin và đặt đơn. |
Footer | Chân trang | cuối trang, phần cuối web, thông tin công ty dưới cùng | chan-trang | Địa chỉ, chính sách, giấy phép. |
Map embed / Store locator | Bản đồ cửa hàng | tìm chi nhánh, chỉ đường, bản đồ google | ban-do | Địa chỉ và đường tới chi nhánh. | ChiNhanh
Empty state | Khi chưa có dữ liệu | trang trống, chưa có gì, không có kết quả | trong | Nói vì sao trống và làm gì tiếp. | ChuaCoDuLieu TrangTrongLoi
Error state | Khi không tải được | trang báo lỗi mạng, nút thử lại, lỗi tải | trong | Nói phần nào hỏng, có nút thử lại. | TaiLoi
404 page | Trang không tìm thấy | trang 404, link hỏng, trang không tồn tại | trang-loi | Dẫn người xem về chỗ dùng được. | TrangTrongLoi
Skeleton | Khung xám chờ tải | khung chờ, ô xám nhấp nháy, khung xương | dang-tai | Giữ chỗ khi đang tải danh sách. | DangTai
Spinner / Loader | Vòng xoay chờ | vòng tròn quay, biểu tượng đang tải, vòng loading | dang-tai | Chờ ngắn, chưa biết bao lâu. | DangTai
Progress bar | Thanh tiến độ | thanh phần trăm, thanh chạy, đang tải bao nhiêu phần trăm | tien-trinh | Việc dài, biết đã xong bao nhiêu. | TienDo
Stepper / Steps | Các bước | thanh các bước, bước 1 2 3, quy trình | tien-trinh | Quy trình có thứ tự. | CacBuoc BuocGiaoHang QuyTrinhBonBuoc FormNhieuBuoc
Order tracking | Theo dõi đơn hàng | đơn đang ở đâu, các bước giao hàng, tình trạng giao | tien-trinh | Đơn đã tới bước nào. | BuocGiaoHang
Timeline / Activity log | Lịch sử thay đổi | dòng thời gian, nhật ký, ai sửa gì | dong-thoi-gian | Ai làm gì, lúc nào. | LichSu
Kanban board | Bảng kéo thả | bảng thẻ, bảng cột công việc, kéo thẻ sang cột | cong-viec | Việc hoặc khách đi qua từng giai đoạn. | BangTheCrm
Tree view | Cây thư mục | danh mục cha con, cây danh mục, mục lồng nhau | cay | Dữ liệu nhiều cấp cha con. |
Rich text editor | Khung soạn thảo | ô soạn bài, soạn như word, trình soạn thảo | soan-thao | Viết bài có chữ đậm, ảnh, tiêu đề. |
Login form | Trang đăng nhập | màn hình đăng nhập, form đăng nhập | dang-nhap | Vào hệ thống bằng tài khoản. | TrangDangNhap
Profile menu | Menu tài khoản | bấm ảnh góc phải, nút đăng xuất, menu người dùng | ho-so | Hồ sơ, cài đặt và đăng xuất. |
Divider / Separator | Đường kẻ ngăn | vạch ngăn, gạch ngang phân cách | vach-ngan | Tách hai nhóm khi khoảng trống chưa đủ. |
Cookie banner / Consent banner | Thông báo cookie | hỏi đồng ý cookie, thanh cookie dưới trang | thong-bao | Xin đồng ý trước khi đo lượt xem. |
Keyboard focus ring | Viền khi bấm Tab | viền xanh quanh nút, viền tiêu điểm | tro-nang | Cho biết bàn phím đang ở nút nào. |
`;

const khoa = (s) => tachTu(s).join(" ");
/** en và goi là mảng, vi là chuỗi. */
export const TEN_GOI = BANG.trim().split("\n").map((d) => {
  const [en, vi, goi, loai, dung, mau] = d.split("|").map((x) => x.trim());
  const e = { en: en.split(" / "), vi, goi: goi.split(",").map((x) => x.trim()), loai, dung, mau: mau ? mau.split(" ") : [] };
  return { ...e, khoa: [...e.en, vi, ...e.goi].map(khoa) };
});

/** Tên khớp với câu, tên đúng nhất đứng đầu. muc: 3 đúng cả câu, 2 tên nằm trong câu, 1 đang gõ dở hoặc đủ từ. */
export function timTen(cau) {
  const c = khoa(cau);
  if (c.length < 2) return [];
  const tu = c.split(" ");
  return TEN_GOI.map((e) => {
    if (e.khoa.includes(c)) return { e, muc: 3, d: 1e3 };
    // Tên một từ như "the", "bang" nằm trong câu thì chưa đủ chắc.
    const trong = Math.max(0, ...e.khoa.filter((k) => k.includes(" ") && ` ${c} `.includes(` ${k} `)).map((k) => k.length));
    if (trong) return { e, muc: 2, d: 500 + trong };
    if (e.khoa.some((k) => k.startsWith(c))) return { e, muc: 1, d: 2 };
    const chu = e.khoa.join(" ").split(" ");
    return { e, muc: 1, d: tu.length > 1 && tu.every((t) => chu.includes(t)) ? 1 : 0 };
  }).filter((x) => x.d).sort((a, b) => b.d - a.d);
}

/** Tên tiếng Việt cho tên mẫu tiếng Anh: tên dài nhất trong từ điển có trong tên mẫu và cùng loại, không có thì undefined. */
export function tenViet(ten, loai) {
  const c = ` ${khoa(ten)} `;
  return TEN_GOI.flatMap((e) => loai.includes(e.loai) ? e.en.map((en) => ({ vi: e.vi, k: khoa(en) })) : [])
    .filter((x) => c.includes(` ${x.k} `)).sort((a, b) => b.k.length - a.k.length)[0]?.vi;
}

/** Hiểu câu tìm: loại, từ để so với tên mẫu, và mẫu 365 mà từ điển chỉ thẳng. */
export function hieuCau(cau) {
  const ten = timTen(cau), chac = ten.filter((x) => x.muc > 1).slice(0, 1).map((x) => x.e);
  const loai = nhanLoai(cau);
  return {
    ten: ten.map((x) => x.e), chac, dungTen: ten[0]?.muc === 3,
    loaiTim: ten[0]?.muc === 3 ? [ten[0].e.loai] : loai.length ? loai : chac.map((e) => e.loai),
    tuTim: [...new Set([...tachTu(cau), ...chac.flatMap((e) => tachTu(e.en.join(" ")))])],
    mau: chac.flatMap((e) => e.mau),
  };
}
