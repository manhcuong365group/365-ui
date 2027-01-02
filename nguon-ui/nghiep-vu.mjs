// Tìm theo việc người dùng làm. Dùng chung cho lệnh tim-mau và trang kho (mục Mẫu thật).
// Mỗi dòng: id | tên việc | cách người dùng nói, cách nhau bằng dấu phẩy | mẫu 365 dựng được việc này (id trong moi.json)
import { tachTu } from "./loai.mjs";

const VIEC = `
tiep-nhan-xe | Tiếp nhận xe | tiếp nhận xe, phiếu tiếp nhận, nhận xe, mang xe tới, lái xe tới, đưa xe vào, gửi xe, xe vào xưởng, xe vào gara, xe vào tiệm, khách tới rửa xe, khách tới làm xe, lập phiếu sửa xe, check in xe | FormPhieu FormNhieuBuoc ChiTietPhieu
kiem-xe | Kiểm tình trạng xe | kiểm tra xe, kiểm xe, tình trạng xe, vết trầy, vết xước, trầy xước, xe móp, chụp hình xe, chụp ảnh xe, ảnh xe lúc nhận, ảnh xe trước khi làm, nghiệm thu xe | FormPhieu OTick XemAnh
bao-gia | Báo giá cho khách duyệt | báo giá cho khách, lập báo giá, làm báo giá, gửi báo giá, gửi giá cho khách, khách duyệt giá, khách đồng ý, phiếu báo giá, chốt giá, tính tiền dự trù, dự toán | ChiTietPhieu BangDuLieu FormPhieu
thi-cong | Chia việc, theo dõi thi công | chia việc, giao việc cho thợ, phân công thợ, phân thợ, thợ nào làm, thợ nào rảnh, thợ làm xong, thợ bấm xong, xe đang làm, xe nào đang làm, tiến độ từng xe, tiến độ sửa xe, tiến độ thi công, theo dõi thi công, bảng xe trong xưởng | BangTheCrm CacBuoc TienDo
thu-tien | Thu tiền, đặt cọc | thu tiền, đặt cọc, tiền cọc, thanh toán, công nợ, còn nợ, còn thiếu tiền, còn thiếu bao nhiêu tiền, xuất hóa đơn, trả tiền, tiền mặt, chuyển khoản | ChiTietPhieu FormPhieu HopThoai
lich-su-khach | Lịch sử xe và khách | lịch sử sửa xe, lịch sử xe, lịch sử khách, khách cũ, khách quen, xe từng làm gì, từng sửa gì, từng mua gì, từng dán gì, trước đây làm gì, xe trước đây, khách ghé trước đây, xe đã làm gì, hồ sơ khách | LichSu ChiTietPhieu
bao-hanh | Bảo hành | bảo hành, phiếu bảo hành, đổi trả hàng lỗi, đổi hàng lỗi | FormPhieu ChiTietPhieu LichSu
ton-kho | Xem tồn kho | tồn kho, hàng tồn, còn hàng, còn trong kho, còn bao nhiêu trong kho, hàng còn bao nhiêu, còn đủ số lượng, nhập xuất tồn, hết hàng, hàng ở kho nào, thẻ kho, sắp hết hàng | TrangDanhSach BangDuLieu ChiTietPhieu
seri | Tra số seri | seri, serial, imei, mã seri, mã trên hộp, hàng thật hay không | TrangDanhSach LichSu ChonTim
chuyen-kho | Chuyển kho | chuyển kho, chuyển hàng, điều chuyển, giữa hai kho, sang kho khác, từ kho này sang, gửi hàng từ kho, chuyển sang chi nhánh, chuyển qua chi nhánh, chuyển cho chi nhánh | FormPhieu ChiTietPhieu CacBuoc
kiem-ke | Kiểm kê | kiểm kê, đếm kho, đếm hàng, đếm lại hàng, đếm trong kho, lệch tồn, lệch sổ, chỉnh tồn | BangDuLieu FormPhieu TienDo
nhap-hang | Đặt mua, nhận hàng về kho | nhập hàng, nhập kho, nhận hàng, đơn mua, nhà cung cấp, hàng về kho, hàng mới về, đặt thêm hàng, ghi vào kho | FormPhieu ChiTietPhieu BangDuLieu
soan-hang | Soạn hàng theo đơn | soạn hàng, soạn đơn, lấy hàng theo đơn, gói theo đơn, đóng gói, chuẩn bị hàng, chuẩn bị đơn, xuất kho | BangDuLieu OTick ChiTietPhieu
tim-theo-xe | Tìm hàng theo xe | theo dòng xe, theo đời xe, hợp với xe, hợp xe, lắp vừa xe, phụ kiện theo xe, phụ kiện cho xe, đồ cho xe, đèn cho xe, xe của mình, xe đời, đời xe, chọn xe, xe tôi dùng, dòng xe dùng gì | ChonDongXe TrangDanhMuc BoLoc
so-sanh | So sánh gói, sản phẩm | so sánh các gói, so sánh gói, so sánh phim, so sánh sản phẩm, so sánh thông số, khác nhau thế nào, khác nhau chỗ nào, khác gì nhau, nên chọn gói nào, gói nào tốt, loại nào tốt hơn, loại nào đáng tiền, đặt cạnh nhau | GoiPhim BangGiaGoi
chon-phim | Chọn loại phim | chọn phim, chọn loại phim, loại phim, phim nào hợp, dán phim nào, phim cách nhiệt chọn, thông số phim, độ đậm nhạt, mô phỏng phim, dán chỗ nào | GoiPhim ChonDongXe TrangSanPham
mua-hang | Xem và mua phụ kiện | mua phụ kiện, mua hàng, mua đồ, đặt mua, bán phụ kiện, phụ kiện đang bán, xem sản phẩm, xem hàng rồi mua | TrangDanhMuc TrangSanPham TrangGioHang
dat-lich | Đặt lịch hẹn | đặt lịch, đặt hẹn, hẹn giờ, lịch hẹn, hẹn khách, khách hẹn, xếp giờ cho khách, chọn giờ làm | ChonNgay FormNhieuBuoc BaoGia
goi-tu-van | Gọi, nhắn tư vấn | gọi tư vấn, nhắn tư vấn, nhắn tin tư vấn, tư vấn cho khách, liên hệ tư vấn, khách bấm gọi, gọi cho cửa hàng, khách hỏi giá | GoiZalo MenuChanTrang BaoGia
tay-nghe | Cho khách thấy tay nghề | tay nghề, xe đã làm để, công trình đã làm, năng lực xưởng, khách tin, thợ làm thật, thợ giỏi, thợ dán có giỏi, ảnh thợ làm, video thợ làm, hình xe làm đẹp | TruocSau BoAnhXe VideoXuong
tim-chi-nhanh | Tìm nơi gần khách | đại lý gần, chi nhánh gần, chi nhánh nào gần, cửa hàng gần, cửa hàng nào gần, tiệm nào gần, tiệm gần, gần nhất, tìm đại lý, nơi dán, chỗ nào gần, địa chỉ cửa hàng, địa chỉ chi nhánh, chỉ đường | ChiNhanh
nghi-phep | Xin và duyệt nghỉ phép | nghỉ phép, xin nghỉ, đơn nghỉ, ngày phép, duyệt nghỉ, nghỉ ốm | ChiTietPhieu TrangDanhSach NhanTrangThai
cham-cong | Chấm công, xếp ca | chấm công, xếp ca, chia ca, ca làm, đi trễ, đi muộn, giờ vào ra, ai đi làm, bảng công | BangDuLieu TrangDanhSach BoLoc
ho-so-nhan-vien | Hồ sơ nhân viên | hồ sơ nhân viên, danh sách nhân viên, thông tin nhân viên, thông tin của nhân viên, giấy tờ nhân viên, sơ đồ tổ chức, nhân viên mới, hợp đồng lao động, cccd | TrangDanhSach ChiTietPhieu HangTab
chi-phi | Duyệt chi phí, tạm ứng | chi phí, tạm ứng, ứng tiền, hoàn tiền công tác, đề nghị chi, duyệt chi, duyệt hóa đơn, tiền xăng | ChiTietPhieu BangDuLieu FormPhieu
tong-quan | Xem tổng quan | tổng quan, dashboard, bảng điều khiển, màn quản trị, trang quản trị, màn hình chính, tình hình hôm nay, tình hình trong ngày, số liệu hôm nay | TrangTongQuan TheSoLieu
kpi-nhan-vien | Đánh giá, KPI nhân viên | kpi nhân viên, kpi từng người, kpi thợ, hiệu suất nhân viên, năng suất thợ, đánh giá nhân viên, chấm điểm nhân viên, chấm điểm thợ, xếp loại nhân viên | TrangTongQuan TheSoLieu BangDuLieu
doanh-thu | Xem doanh thu, KPI | doanh thu, doanh số, kpi, số bán, bán được bao nhiêu, bán được, báo cáo tháng, báo cáo ngày, báo cáo bán hàng, chỉ tiêu | TrangTongQuan TheSoLieu TienDo
khach-moi | Chăm khách mới | khách mới, khách lần đầu, để lại số, chăm khách, chăm sóc khách, khách cần chăm sóc, khách tiềm năng, theo khách, gọi lại cho khách, gọi lại khách, lead | BangTheCrm TrangDanhSach ChiTietPhieu
hop-thu | Trả lời tin khách | trả lời khách, tin nhắn khách, tin nhắn chưa đọc, hộp thư khách, chat với khách, khách nhắn, khách nhắn tin | TrangDanhSach LichSu
loi-seo | Sửa lỗi SEO | lỗi seo, việc seo, sửa seo, điểm seo, web bị lỗi tiêu đề, lỗi tiêu đề, trang web lỗi, google báo lỗi, trang bị lỗi | TrangDanhSach NhanTrangThai BangDuLieu
tu-khoa | Theo dõi từ khóa, lượt vào web | từ khóa, thứ hạng google, tụt hạng, lên hạng, lượt vào web, khách vào web, lượt truy cập, người truy cập | TrangTongQuan BangDuLieu SoLieuMay
hang-viec | Theo dõi hàng việc | hàng việc, việc cần làm, việc tồn, việc của tôi, công việc đang chờ, danh sách công việc, việc đang chờ, phân loại việc, ai đang làm gì, quản lý dự án, theo dõi dự án, tiến độ dự án | BangTheCrm TrangDanhSach BoLoc
canh-bao | Cảnh báo hệ thống | cảnh báo máy chủ, cảnh báo hệ thống, hệ thống báo đỏ, hệ thống lỗi, hệ thống có lỗi, máy chủ lỗi, sự cố, web bị sập, lần chạy hỏng, thông báo lạ | KhungBao TrangDanhSach LichSu
hoi-dap | Hỏi đáp cộng đồng | diễn đàn, hỏi chuyên gia, hỏi mọi người, đặt câu hỏi, câu trả lời hay, bài thảo luận, ai biết cách | TrangBaiViet HoiDap TrangTimKiem
`;
const DU = `
cua-hang | Cửa hàng | phần mềm cửa hàng, gara
kho | Kho | kho hàng, quản lý kho
dat-hang | Đặt hàng |
nhan-su | Nhân sự |
dieu-hanh | Điều hành |
crm | CRM |
seo-365 | SEO.365 |
it-control | IT Control |
auto365 | Auto365 | auto 365
3m-pro-shop | 3M Pro Shop | 3mproshop
web-3m | Web 3M |
x-light | X-Light | xlight
gtr | GTR Vietnam | gtr
titan-moto | Titan Moto | xe máy
quan-ha-noi | Quân Hà Nội |
365forum | 365Forum | 365 forum
`;

const khoa = (s) => tachTu(s).join(" ");
const doc = (bang) => bang.trim().split("\n").map((d) => {
  const [id, ten, noi, mau] = d.split("|").map((x) => x.trim());
  return { id, ten, mau: mau ? mau.split(" ") : [], cum: [...new Set([ten, ...noi.split(",")].map(khoa).filter(Boolean))] };
});
export const NGHIEP_VU = doc(VIEC);
export const DU_AN = doc(DU);

/** Các từ của cụm có trong câu theo đúng thứ tự, được chen tối đa 2 từ ("đếm lại hàng" khớp "đếm hàng"). Cụm liền nhau chắc hơn. */
function diemCum(tu, cum) {
  const k = cum.split(" ");
  let tot = 0;
  tu.forEach((t, dau) => {
    if (t !== k[0]) return;
    let i = dau, chen = 0;
    for (const x of k.slice(1)) {
      const j = tu.indexOf(x, i + 1);
      if (j < 0 || (chen += j - i - 1) > 2) return;
      i = j;
    }
    tot = Math.max(tot, k.length ** 2 - chen / 2);
  });
  return tot;
}
/** Khớp theo cụm, không khớp từng từ rời: "xe" hay "nhận" một mình chưa nói lên việc gì. Cụm càng dài càng chắc. */
const khop = (ds, cau) => {
  const tu = tachTu(cau);
  return ds.map((v) => ({ v, d: v.cum.reduce((s, k) => s + diemCum(tu, k), 0) }))
    .filter((x) => x.d).sort((a, b) => b.d - a.d).map((x) => x.v);
};
/** Việc nhận ra trong câu, chắc nhất đứng đầu. */
export const nhanViec = (cau) => khop(NGHIEP_VU, cau);
export const nhanDuAn = (cau) => khop(DU_AN, cau);

/** Mẫu hợp với câu: đúng việc trước, rồi đúng dự án. Câu không có việc nào thì chỉ lọc theo dự án. */
export function locTheoViec(ds, viec, duAn) {
  const da = new Set(duAn.map((d) => d.id));
  return ds.map((m) => {
    const i = viec.findIndex((v) => m.nghiepVu.includes(v.id)), dung = m.duAn.some((d) => da.has(d));
    // Việc nằm đầu danh sách nghiệp vụ là việc chính của mẫu.
    return { m, d: viec.length ? (i < 0 ? 0 : 100 - i * 10 + (m.nghiepVu[0] === viec[i].id ? 5 : 0) + (dung ? 3 : 0)) : dung ? 1 : 0 };
  }).filter((x) => x.d).sort((a, b) => b.d - a.d).map((x) => x.m);
}
