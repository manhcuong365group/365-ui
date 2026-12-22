{{-- Thanh dính đáy điện thoại, từ 768px tự ẩn. Đặt một lần, ngay trước </body>; trang tự chừa chỗ ở cuối. --}}
@props(['dienThoai', 'zalo', 'chiDuong', 'baoGia' => '#bao-gia'])
<div {{ $attributes->merge(['class' => 't365-chan-trang']) }} data-dinh>
    <nav class="t365__day" aria-label="Liên hệ nhanh">
        @foreach ([['Gọi', 'phone', 'tel:' . $dienThoai], ['Zalo', 'message-circle', $zalo], ['Chỉ đường', 'map-pin', $chiDuong], ['Báo giá', 'file-text', $baoGia]] as [$ten, $icon, $href])
            <a href="{{ $href }}" @if ($loop->last) data-chinh="true" @endif @if (strpos($href, 'https:') === 0) target="_blank" rel="noopener noreferrer" @endif><x-x365.icon :ten="$icon" />{{ $ten }}</a>
        @endforeach
    </nav>
</div>
