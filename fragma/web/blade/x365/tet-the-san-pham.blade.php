{{-- Thẻ sản phẩm khung Tết. sanPham: ten, href, anh, gia (chữ), nhan (bỏ trống được). Hình và phông nằm trong public/tet, chép kèm. --}}
@props(['tieuDe', 'xemTatCa' => '/san-pham', 'sanPham' => []])
<div {{ $attributes->merge(['class' => 't365-tet-the-san-pham']) }}>
    <img class="t365__hinh t365__canh" src="/tet/canh-dao.svg" alt="" width="900" height="680">
    <div class="t365__dau">
        <h2>{{ $tieuDe }}</h2>
        <a href="{{ $xemTatCa }}">Xem tất cả<x-x365.icon ten="arrow-right" /></a>
    </div>
    <div class="t365__luoi">
        @foreach ($sanPham as $sp)
            <article>
                <div class="t365__anh"><img src="{{ $sp['anh'] }}" alt="" width="480" height="480" loading="lazy"></div>
                <img class="t365__hinh t365__goc" src="/tet/nhanh-mai.svg" alt="" width="460" height="300">
                @if (!empty($sp['nhan']))
                    <p class="t365__the">{{ $sp['nhan'] }}</p>
                @endif
                <h3><a href="{{ $sp['href'] }}">{{ $sp['ten'] }}</a></h3>
                <p class="t365__gia">{{ $sp['gia'] }}</p>
                <span class="t365__xem" aria-hidden="true">Xem sản phẩm</span>
            </article>
        @endforeach
    </div>
</div>
