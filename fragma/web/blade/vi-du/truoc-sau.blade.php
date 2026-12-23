{{-- Hình vẽ ví dụ. Khi dùng thật: hai ảnh cùng một xe, cùng góc chụp, có đồng ý của chủ xe. --}}
<x-x365.truoc-sau
    tieu-de="Trước và sau khi làm"
    mo-ta="Kéo vạch giữa ảnh để so. Hình vẽ ví dụ, thay bằng ảnh xe thật."
    :viec="[
        ['ten' => 'Dán phim kính', 'chu' => 'Kính tối hơn, nhìn từ ngoài vào kín hơn.', 'truoc' => ['src' => '/web/anh/xe-1.svg', 'alt' => 'Hình vẽ xe, kính chưa dán phim'], 'sau' => ['src' => '/web/anh/xe-2.svg', 'alt' => 'Hình vẽ xe, kính đã dán phim']],
        ['ten' => 'Đổi màu xe', 'chu' => 'Dán lên sơn gốc, bóc ra được.', 'truoc' => ['src' => '/web/anh/xe-1.svg', 'alt' => 'Hình vẽ xe trước khi đổi màu'], 'sau' => ['src' => '/web/anh/xe-7.svg', 'alt' => 'Hình vẽ xe sau khi đổi màu']],
    ]"
/>
