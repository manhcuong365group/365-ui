{{-- Thẻ sản phẩm có giá. Mỗi sản phẩm: ten, href, anh, gia (số, bỏ trống thì hiện Liên hệ), giaCu, nhan, hetHang, ma (mã để thêm giỏ).
     Bấm thêm giỏ thì trang nhận sự kiện "x365:them-gio" với chi tiết { ma, ten, href }. --}}
@props(['tieuDe' => '', 'xemTatCa' => '', 'sanPham' => []])
@php
    $tien = function ($n) { return number_format($n, 0, ',', '.') . ' đ'; };
@endphp
<div {{ $attributes->merge(['class' => 't365-san-pham']) }}>
    <header>
        <h2>{{ $tieuDe }}</h2>
        @if ($xemTatCa)
            <a href="{{ $xemTatCa }}">Xem tất cả<x-x365.icon ten="arrow-right" /></a>
        @endif
    </header>
    <div class="t365__luoi">
        @foreach ($sanPham as $sp)
            @php
                $gia = $sp['gia'] ?? 0;
                $giaCu = $sp['giaCu'] ?? 0;
                $het = !empty($sp['hetHang']);
                $giam = $gia && $giaCu > $gia ? (int) round((1 - $gia / $giaCu) * 100) : 0;
                $nhan = $het ? 'Hết hàng' : ($giam ? "Giảm {$giam}%" : ($sp['nhan'] ?? ''));
            @endphp
            <article @if ($het) data-het="true" @endif>
                <div class="t365__anh">
                    @if (!empty($sp['anh']))
                        <img src="{{ $sp['anh'] }}" alt="" width="480" height="480" loading="lazy">
                    @else
                        <span><x-x365.icon ten="image-off" />Chưa có ảnh</span>
                    @endif
                    @if ($nhan)
                        <p>{{ $nhan }}</p>
                    @endif
                </div>
                <h3><a href="{{ $sp['href'] }}">{{ $sp['ten'] }}</a></h3>
                <p class="t365__gia">{{ $gia ? $tien($gia) : 'Liên hệ' }}@if ($giam)<s>{{ $tien($giaCu) }}</s>@endif</p>
                @if ($gia && !$het)
                    <button type="button" class="t365__nut" data-kieu="chinh" data-ma="{{ $sp['ma'] ?? '' }}" aria-label="Thêm {{ $sp['ten'] }} vào giỏ"><x-x365.icon ten="shopping-cart" /><span role="status">Thêm vào giỏ</span></button>
                @else
                    <a class="t365__nut" href="{{ $sp['href'] }}" aria-label="Hỏi về {{ $sp['ten'] }}">{{ $het ? 'Hỏi ngày có hàng' : 'Hỏi giá' }}</a>
                @endif
            </article>
        @endforeach
    </div>
</div>
