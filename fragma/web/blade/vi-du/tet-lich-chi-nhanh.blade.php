@php
    $lam = '8:00 đến 17:30';
    $sang = '8:00 đến 12:00';
@endphp
<x-x365.tet-lich-chi-nhanh
    tieu-de="Tết này chi nhánh nào mở cửa?"
    ghi-chu="Chi nhánh và giờ làm là dữ liệu mẫu."
    :ngay="[
        ['am' => '28 Tết', 'thu' => 'Thứ Năm', 'duong' => '04/02'],
        ['am' => '29 Tết', 'thu' => 'Thứ Sáu', 'duong' => '05/02'],
        ['am' => 'Mùng 1', 'thu' => 'Thứ Bảy', 'duong' => '06/02'],
        ['am' => 'Mùng 2', 'thu' => 'Chủ Nhật', 'duong' => '07/02'],
        ['am' => 'Mùng 3', 'thu' => 'Thứ Hai', 'duong' => '08/02'],
        ['am' => 'Mùng 4', 'thu' => 'Thứ Ba', 'duong' => '09/02'],
        ['am' => 'Mùng 5', 'thu' => 'Thứ Tư', 'duong' => '10/02'],
        ['am' => 'Mùng 6', 'thu' => 'Thứ Năm', 'duong' => '11/02'],
    ]"
    :noi="[
        ['ten' => 'Chi nhánh mẫu 1', 'diaChi' => 'Số 1 đường Ví Dụ, TP. Hồ Chí Minh', 'chiDuong' => '/chi-duong/1', 'gio' => [$lam, $sang, '', '', '', $sang, $lam, $lam]],
        ['ten' => 'Chi nhánh mẫu 2', 'diaChi' => 'Số 2 đường Ví Dụ, Cần Thơ', 'chiDuong' => '/chi-duong/2', 'gio' => [$lam, '', '', '', '', '', '', $lam]],
        ['ten' => 'Chi nhánh mẫu 3', 'diaChi' => 'Số 3 đường Ví Dụ, Đà Nẵng', 'chiDuong' => '/chi-duong/3', 'gio' => [$lam, $sang, '', '', '', '', $sang, $lam]],
        ['ten' => 'Chi nhánh mẫu 4', 'diaChi' => 'Số 4 đường Ví Dụ, Hà Nội', 'chiDuong' => '/chi-duong/4', 'gio' => [$sang, '', '', '', '', '', $lam, $lam]],
    ]"
    dien-thoai="0365365911"
/>
