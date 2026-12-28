{{-- Ánh vàng chạy quanh viền thẻ (lớp vien) và lướt qua nút (lớp nut). the: ten, loai, anh, link. Hình và phông nằm trong public/tet, chép kèm. --}}
@props(['tieuDe', 'loiMoi' => '', 'the' => [], 'dienThoai', 'zalo'])
<div {{ $attributes->merge(['class' => 't365-tet-anh-vang']) }}>
    <section>
        <div class="t365__dau">
            <h2>{{ $tieuDe }}</h2>
            <p>{{ $loiMoi }}</p>
            <div class="t365__nuts">
                <a class="t365__nut" href="tel:{{ $dienThoai }}"><i class="t365__lop" aria-hidden="true"></i><x-x365.icon ten="phone" />Gọi <x-x365.so-dep :so="$dienThoai" /></a>
                <a class="t365__nut t365__do" href="{{ $zalo }}" target="_blank" rel="noopener noreferrer"><i class="t365__lop" aria-hidden="true"></i><x-x365.icon ten="message-circle" />Nhắn Zalo</a>
            </div>
        </div>
        <ul>
            @foreach ($the as $t)
                <li class="t365__vien">
                    <i class="t365__lop" aria-hidden="true"></i>
                    <a href="{{ $t['link'] }}">
                        <img src="{{ $t['anh'] }}" alt="" width="480" height="480">
                        <small>{{ $t['loai'] }}</small>
                        <h3>{{ $t['ten'] }}</h3>
                        <span>Xem sản phẩm<x-x365.icon ten="arrow-right" /></span>
                    </a>
                </li>
            @endforeach
        </ul>
    </section>
    <button type="button" class="t365__tat"><span class="t365__dang"><x-x365.icon ten="pause" />Tắt ánh vàng</span><span class="t365__bat"><x-x365.icon ten="play" />Bật ánh vàng</span></button>
</div>
