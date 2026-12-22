{{-- Ảnh ví dụ tự vẽ, thay bằng ảnh thật của cửa hàng. --}}
<x-x365.bo-anh-xe :bo="[
    ['ten' => 'Xe ví dụ A', 'anh' => [
        ['src' => '/web/anh/xe-2.svg', 'alt' => 'Xe ví dụ A, bên hông'],
        ['src' => '/web/anh/xe-3.svg', 'alt' => 'Xe ví dụ A, ngoài trời'],
        ['src' => '/web/anh/xe-4.svg', 'alt' => 'Xe ví dụ A, trong xưởng'],
    ]],
    ['ten' => 'Xe ví dụ B', 'anh' => [
        ['src' => '/web/anh/xe-5.svg', 'alt' => 'Xe ví dụ B, trước khi làm'],
        ['src' => '/web/anh/xe-6.svg', 'alt' => 'Xe ví dụ B, sau khi làm'],
    ]],
]" />
