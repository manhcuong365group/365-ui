{{-- Dữ liệu mẫu: tên gói và giá là ví dụ, thay bằng bảng giá thật của cửa hàng. --}}
<x-x365.bang-gia-goi
    tieu-de="Bảng giá chăm sóc xe"
    ghi-chu="Tên gói và giá là dữ liệu mẫu. Giá thật tuỳ cỡ xe, gọi để hỏi đúng xe của bạn."
    :goi="[
        ['ten' => 'Gói mẫu A', 'gia' => 200000, 'hopVoi' => 'Xe đi hằng ngày', 'dong' => ['Rửa ngoài xe', 'Hút bụi khoang lái']],
        ['ten' => 'Gói mẫu B', 'gia' => 400000, 'hopVoi' => 'Trước chuyến đi xa', 'dong' => ['Mọi việc của gói A', 'Lau nhựa và da', 'Dưỡng lốp']],
        ['ten' => 'Gói mẫu C', 'gia' => 800000, 'hopVoi' => 'Nội thất bẩn lâu ngày', 'noiBat' => 'Đủ việc nhất cho nội thất', 'dong' => ['Mọi việc của gói B', 'Giặt ghế và trần', 'Khử mùi điều hoà']],
        ['ten' => 'Gói mẫu D', 'hopVoi' => 'Sơn xước nhẹ', 'dong' => ['Mọi việc của gói A', 'Tẩy bụi bám sơn', 'Đánh bóng, phủ bảo vệ']],
    ]"
    :so-sanh="[
        ['ten' => 'Rửa ngoài xe', 'co' => [true, true, true, true]],
        ['ten' => 'Hút bụi khoang lái', 'co' => [true, true, true, true]],
        ['ten' => 'Lau nhựa và da', 'co' => [false, true, true, false]],
        ['ten' => 'Giặt ghế và trần', 'co' => [false, false, true, false]],
        ['ten' => 'Đánh bóng sơn', 'co' => [false, false, false, true]],
    ]"
    dien-thoai="0365365911"
    zalo="https://zalo.me/0365365911"
/>
