// Từ điển loại mẫu, dùng chung cho dựng mục lục (tên tiếng Anh → loại) và tìm (câu Việt có/không dấu, Anh → loại).
// [ten hiển thị, từ tiếng Việt không dấu, từ tiếng Anh, loại cha]. Cụm dài thắng cụm ngắn ("alert dialog" là hộp thoại, không phải thông báo).
const BANG = {
  "nut": ["nút", "nut, nut bam, nut lenh", "button, btn, speed dial, fab, close button"],
  "nhom-nut": ["nhóm nút", "nhom nut, nut chia", "button group, toggle group, toggle button group, segmented control, segmented, toolbar, join"],
  "form": ["form", "form, bieu mau, mau nhap, phieu, phieu nhap, truong nhap, bao loi o nhap, kiem loi form", "form, field, fieldset, validation, validator, contact, floating label, form layout"],
  "o-nhap": ["ô nhập", "o nhap, o chu, o so, nhap so, nhap lieu, mat khau, ma otp, so dien thoai", "input, input group, input field, text field, textarea, text area, number input, number field, input number, otp, input otp, otp input, one time password field, password, password toggle field, phone input, input mask, form control", "form"],
  "o-chon": ["ô chọn", "o chon, o tha xuong, danh sach chon, chon nhieu, o chon co tim", "select, native select, combobox, combo box, listbox, list box, autocomplete, multi select, search select", "form"],
  "ngay": ["chọn ngày giờ", "ngay, chon ngay, o ngay, lich, gio, chon gio", "date picker, datepicker, data picker, date input, date field, date range picker, calendar, range calendar, fullcalendar, time field, timepicker", "form"],
  "tich-chon": ["ô tích / công tắc", "o tich, o kiem, hop kiem, nut gat, cong tac, nut tron", "checkbox, checkbox group, check, radio, radio group, switch, toggle, toggle switch", "form"],
  "tai-tep": ["tải ảnh / tệp", "tai anh, tai hinh, tai tep, tai file, tai len, up anh, up file, keo tha tep, dinh kem", "upload, file upload, image upload, upload image, avatar upload, file uploader, file input, input file, dropzone, drop zone, file trigger, attachment", "form"],
  "thanh-truot": ["thanh trượt", "thanh truot, keo chon", "slider, range", "form"],
  "tim-kiem": ["tìm kiếm", "tim kiem, o tim, bang lenh", "search, search input, search field, search result, command, command palette"],
  "bo-loc": ["bộ lọc", "bo loc, loc, thanh loc, chip loc", "filter, filter bar, facet, chip"],
  "bang": ["bảng", "bang, bang du lieu, luoi du lieu", "table, data table, datatable, datagrid, data grid, grid list"],
  "phan-trang": ["phân trang", "phan trang, chuyen trang, so trang", "pagination, pager"],
  "menu": ["menu thả", "menu, menu tha, menu tha xuong, menu thao tac, menu chuot phai", "menu, menubar, dropdown, dropdown menu, context menu, row action, row menu"],
  "menu-di-dong": ["menu di động", "menu di dong, menu dien thoai, menu mobile, thanh tab duoi, tab duoi, thanh duoi, thanh day", "bottom navigation, bottom nav, bottomnav, bottom bar, tab bar, tabbar, dock, navbar bottom, mobile menu, mobile nav, offcanvas navbar, navbar offcanvas"],
  "dieu-huong": ["thanh điều hướng", "dieu huong, thanh dieu huong, menu ngang, menu doc, menu ben, thanh ben, thanh tren", "navigation, navigation menu, navigation tree, navbar, navbar side, nav, sidebar, side menu, vertical menu, mega menu, megamenu, header, site header, app bar, topbar, system switcher"],
  "dau-trang": ["đầu trang / tiêu đề", "dau trang, tieu de trang, tieu de", "page header, page head, page title, title"],
  "hop-thoai": ["hộp thoại", "hop thoai, hop xac nhan, xac nhan, cua so noi, popup", "dialog, alert dialog, modal, popup, confirm, confirmation, drawer dialog"],
  "ngan-keo": ["ngăn kéo", "ngan keo, tam truot, bang truot", "drawer, offcanvas, sheet"],
  "tab": ["tab", "the tab, chuyen tab", "tab, tablist"],
  "breadcrumb": ["đường dẫn", "duong dan, duong dan trang, vet banh mi", "breadcrumb"],
  "the": ["thẻ", "the, the noi dung, o the", "card, tile"],
  "the-san-pham": ["thẻ sản phẩm", "san pham, the san pham, luoi san pham, danh sach san pham, hang hoa", "product, product card, product collection, ecommerce, e commerce, storefront"],
  "gio-hang": ["giỏ hàng / thanh toán", "gio hang, thanh toan, dat hang", "cart, checkout, pay, payment, invoice"],
  "thong-bao": ["thông báo", "thong bao, canh bao, thong bao noi, bao loi", "toast, toaster, sonner, alert, notification, banner, announcement, callout"],
  "trong": ["trạng thái trống", "trang thai trong, khong co du lieu, trong, rong", "empty, empty state"],
  "dang-tai": ["đang tải", "dang tai, khung cho, cho tai, vong xoay", "skeleton, spinner, loader, loading, placeholder, shimmer"],
  "tien-trinh": ["các bước / tiến độ", "tien trinh, cac buoc, buoc, tien do, thanh tien do", "step, stepper, wizard, progress, progress bar, progress step, progress circle, meter"],
  "dong-thoi-gian": ["dòng thời gian", "dong thoi gian, lich su, nhat ky", "timeline, activity, tracking"],
  "so-lieu": ["thẻ số liệu", "so lieu, the so lieu, chi so, thong ke, kpi", "stat, stat card, stat grid, kpi, metric"],
  "bieu-do": ["biểu đồ", "bieu do, do thi", "chart, sparkline, graph"],
  "tong-quan": ["trang tổng quan", "tong quan, trang tong quan", "dashboard, analytics dashboard"],
  "huy-hieu": ["huy hiệu / trạng thái", "huy hieu, trang thai, nhan trang thai, cham trang thai", "badge, status, status badge, status dot, tag, tag group, indicator, ribbon"],
  "goi-y": ["gợi ý nổi", "goi y, chu thich noi, bong bong, o noi", "tooltip, popover, hover card, preview trigger"],
  "gap-mo": ["gập mở / hỏi đáp", "gap mo, hoi dap, cau hoi thuong gap, mo rong", "accordion, collapse, collapsible, disclosure, disclosure group, faq"],
  "anh": ["ảnh / trình chiếu", "anh, hinh anh, bo anh, thu vien anh, xem anh, trinh chieu", "carousel, gallery, lightbox, image, photo, photogrid"],
  "avatar": ["ảnh đại diện", "anh dai dien", "avatar"],
  "danh-sach": ["danh sách", "danh sach", "list, list group, item, detail list, description list"],
  "dang-nhap": ["đăng nhập / đăng ký", "dang nhap, dang ky, quen mat khau", "login, sign in, signin, sign up, signup, register, forgot password, authentication, auth, reset password"],
  "chan-trang": ["chân trang", "chan trang", "footer"],
  "tiep-thi": ["khối giới thiệu", "gioi thieu, cam ket, khach hang danh gia", "hero, cta, testimonial, feature, newsletter, jumbotron, logo cloud, blog card, promise"],
  "danh-gia": ["đánh giá sao", "danh gia, danh gia sao, sao", "rating, star rating, star"],
  "khung-trang": ["khung / mẫu trang", "khung trang, mau trang, bo cuc, bo cuc trang", "app shell, layout, starter template, page"],
  "trang-loi": ["trang lỗi", "trang loi, loi 404", "error 404, error 500, error maintenance"],
  "bang-gia": ["bảng giá", "bang gia, goi dich vu", "pricing, pricing table, pricing card, pricing plan"],
  "chat": ["trò chuyện / hộp thư", "tro chuyen, tin nhan, hop thu", "chat, chat bubble, bubble, message, inbox"],
  "cong-viec": ["bảng việc / kanban", "bang viec, cong viec, viec can lam", "kanban, task, sortable"],
  "ho-so": ["hồ sơ / cài đặt", "ho so, cai dat, nguoi dung", "profile, setting, user, team section"],
  "cay": ["cây thư mục", "cay, cay thu muc, cay danh muc", "tree, file tree, folder"],
  "soan-thao": ["soạn thảo", "soan thao, trinh soan thao", "wysiwyg, editor"],
  "ban-do": ["bản đồ", "ban do", "map"],
  "vach-ngan": ["vạch ngăn", "vach ngan, duong ke", "divider, separator"],
  "mau-sac": ["chọn màu", "chon mau, mau sac", "color area, color field, color picker, colorpicker, color slider, color swatch, color swatch picker, color wheel, color thumb"],
  "tro-nang": ["trợ năng / bàn phím", "tro nang, ban phim, bay focus, giu focus, trinh doc man hinh", "focus trap, focus trap feature, focus scope, focus guard, focus ring, roving focus group, dismissable layer, visually hidden, accessible icon, announce, keyboard, kbd, portal, skip link"],
  "lien-ket": ["liên kết", "lien ket, link chu", "link, text link"],
  "tra-class": ["tra class Tailwind", "tra class, lop tailwind", "tailwind class, utility, variant, theme"],
};

/** Bỏ dấu, tách CamelCase/gạch nối, bỏ số nhiều tiếng Anh → mảng từ. */
export function tachTu(s) {
  return s.replace(/([a-z\d])([A-Z])/g, "$1 $2").normalize("NFD").replace(/\p{M}/gu, "").replace(/đ/gi, "d").toLowerCase()
    .split(/[^a-z0-9]+/).filter(Boolean)
    .map((t) => (t.length > 3 && !/(ss|us)$/.test(t) ? t.replace(/(ch|sh|ss|x)es$/, "$1").replace(/ies$/, "y").replace(/s$/, "") : t));
}

const cum = (vi) => Object.entries(BANG).flatMap(([k, [, v, a]]) => `${vi ? v + "," : ""}${a}`.split(",").map((c) => [tachTu(c).join(" "), k]));
const ANH = new Map(cum(false)), TAT_CA = new Map(cum(true));

/** Các loại nhận ra trong câu, theo thứ tự xuất hiện; mỗi chỗ lấy cụm dài nhất. `anh`: chỉ dùng từ tiếng Anh (tên file). */
export function nhanLoai(cau, anh = false) {
  const tu = tachTu(cau), tuDien = anh ? ANH : TAT_CA, ra = [];
  for (let i = 0; i < tu.length; ) {
    let n = Math.min(5, tu.length - i);
    while (n && !tuDien.has(tu.slice(i, i + n).join(" "))) n--;
    if (n) ra.push(tuDien.get(tu.slice(i, i + n).join(" ")));
    i += n || 1;
  }
  return [...new Set(ra)];
}

export const LOAI = Object.keys(BANG);
export const tenLoai = (k) => BANG[k][0];
/** Loại + loại cha (ô nhập cũng là form). */
export const kemCha = (k) => (BANG[k][3] ? [k, BANG[k][3]] : [k]);

/** Điểm khớp của một mẫu với câu tìm, dùng chung cho lệnh tim-mau và trang thư viện. */
export function diem(e, loaiTim, tuTim) {
  const ten = tachTu(e.ten), khoa = tachTu(e.tuKhoa ?? "");
  const trung = tuTim.reduce((s, t) => s + (ten.includes(t) ? 2 : khoa.includes(t) ? 1 : 0), 0);
  let d = 0;
  for (const l of loaiTim) d += e.loai[0] === l ? 10 : e.loai.includes(l) ? 5 : e.loai.some((x) => kemCha(x).includes(l)) ? 3 : 0;
  // Câu có loại thì phải đúng loại; câu không nhận ra loại thì tìm theo tên.
  return loaiTim.length && !d ? 0 : d + trung;
}
