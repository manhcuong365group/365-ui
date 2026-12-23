{{-- Thẻ sản phẩm gọn: ten, href, anh, gia. Không có giá thì hiện Liên hệ. --}}
@props(['sp'])
<article {{ $attributes->merge(['class' => 't365__sp']) }}>
    <img src="{{ $sp['anh'] }}" alt="" width="480" height="480" loading="lazy">
    <h3><a href="{{ $sp['href'] }}">{{ $sp['ten'] }}</a></h3>
    <p class="t365__gia">{{ !empty($sp['gia']) ? number_format($sp['gia'], 0, ',', '.') . ' đ' : 'Liên hệ' }}</p>
</article>
