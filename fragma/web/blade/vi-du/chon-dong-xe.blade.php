{{-- Dữ liệu mẫu, năm chỉ là ví dụ. --}}
<x-x365.chon-dong-xe
    tieu-de="Tìm món hợp xe của bạn"
    mo-ta="Chọn đủ ba ô để xem đúng loại cho đời xe."
    :anh="['src' => '/anh365/khoang-thi-cong.webp', 'alt' => 'Khoang thi công ở xưởng Auto365']"
    :xe="[
        ['ten' => 'Toyota', 'dong' => [
            ['ten' => 'Vios', 'nam' => ['2023', '2024']],
            ['ten' => 'Corolla Cross', 'nam' => ['2024', '2025']],
        ]],
        ['ten' => 'Mazda', 'dong' => [
            ['ten' => 'CX-5', 'nam' => ['2023', '2024', '2025']],
            ['ten' => 'Mazda3', 'nam' => ['2024']],
        ]],
        ['ten' => 'Hyundai', 'dong' => [
            ['ten' => 'Creta', 'nam' => ['2024', '2025']],
            ['ten' => 'Accent', 'nam' => ['2024']],
        ]],
    ]"
/>
