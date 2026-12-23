{{-- Dữ liệu mẫu: bốn sản phẩm đầu lấy tên, ảnh, giá trên auto365.vn ngày 22/12/2026. Bốn dòng ghi "mẫu" là ví dụ. --}}
<x-x365.trang-danh-muc
    tieu-de="Đèn và camera ô tô"
    gioi-thieu="Giá niêm yết theo từng món. Gọi hoặc nhắn Zalo để hỏi món hợp đời xe."
    :cap="[
        ['ten' => 'Trang chủ', 'href' => '/'],
        ['ten' => 'Đèn và camera ô tô'],
    ]"
    :san-pham="[
        ['ten' => 'Bi LED X-Light V30 Ultra 2026', 'href' => '/bi-led-x-light-v30-ultra', 'anh' => '/anh365/bi-led-v30-ultra.webp', 'gia' => 11000000, 'hang' => 'X-Light'],
        ['ten' => 'Đèn gầm dạng rời X-Light F30 Ultra', 'href' => '/x-light-f30-ultra', 'anh' => '/anh365/den-gam-f30-ultra.webp', 'gia' => 4800000, 'hang' => 'X-Light'],
        ['ten' => 'Bi LED Titan Black 2026', 'href' => '/bi-led-titan-black-2026', 'anh' => '/anh365/bi-led-titan-black.webp', 'gia' => 6500000, 'hang' => 'Titan'],
        ['ten' => 'Camera hành trình 70mai 4K A810S', 'href' => '/camera-hanh-trinh-70mai-4k-a810s', 'anh' => '/anh365/camera-70mai-a810s.webp', 'gia' => 4290000, 'hang' => '70mai'],
        ['ten' => 'Sản phẩm mẫu 5, bi LED', 'href' => '/mau-5', 'anh' => '/anh365/bi-led-titan-black.webp', 'gia' => 5200000, 'hang' => 'Titan'],
        ['ten' => 'Sản phẩm mẫu 6, đèn gầm', 'href' => '/mau-6', 'anh' => '/anh365/den-gam-f30-ultra.webp', 'gia' => 3600000, 'hang' => 'X-Light'],
        ['ten' => 'Sản phẩm mẫu 7, camera', 'href' => '/mau-7', 'anh' => '/anh365/camera-70mai-a810s.webp', 'hang' => '70mai'],
        ['ten' => 'Sản phẩm mẫu 8, bi LED', 'href' => '/mau-8', 'anh' => '/anh365/bi-led-v30-ultra.webp', 'gia' => 9800000, 'hang' => 'X-Light'],
    ]"
    :khoang-gia="[
        ['ten' => 'Mọi giá', 'tu' => 0, 'den' => 0],
        ['ten' => 'Dưới 5 triệu', 'tu' => 1, 'den' => 5000000],
        ['ten' => '5 đến 10 triệu', 'tu' => 5000000, 'den' => 10000000],
        ['ten' => 'Trên 10 triệu', 'tu' => 10000000, 'den' => 1000000000000],
    ]"
/>
