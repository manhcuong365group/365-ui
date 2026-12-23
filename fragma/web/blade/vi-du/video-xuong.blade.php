{{-- Video mẫu dựng từ một tấm ảnh, thay bằng video quay ở xưởng. --}}
<x-x365.video-xuong
    tieu-de="Xem thợ làm trong xưởng"
    mo-ta="Bấm vào ảnh để phát. Video ở đây là video mẫu."
    :video="[
        ['ten' => 'Video mẫu 1: dán phim trong xưởng', 'dai' => '0:04', 'anh' => '/anh365/xuong-dan-phim.webp', 'src' => '/web/anh/video-mau.webm'],
        ['ten' => 'Video mẫu 2: phim cho xe gầm cao', 'dai' => '0:04', 'anh' => '/anh365/phim-cach-nhiet-3m-hyundai-creta.webp', 'src' => '/web/anh/video-mau.webm'],
        ['ten' => 'Video mẫu 3: đèn khi đi mưa', 'dai' => '0:04', 'anh' => '/anh365/den-pha-suong-led-hay-halogen.webp', 'src' => '/web/anh/video-mau.webm'],
    ]"
/>
