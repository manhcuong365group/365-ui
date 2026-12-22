{{-- Khối nút gọi và Zalo. Số điện thoại viết liền, ví dụ 0365365911 hoặc 19009365. --}}
@props(['tieuDe' => 'Cần tư vấn cho xe của bạn?', 'loiMoi' => '', 'dienThoai', 'zalo', 'anh' => '', 'moTaAnh' => ''])
<div {{ $attributes->merge(['class' => 't365-goi-zalo']) }}>
    <section>
        <div class="t365__chu">
            <h2>{{ $tieuDe }}</h2>
            <p>{{ $loiMoi }}</p>
            <div class="t365__nuts">
                <a class="t365__nut" data-kieu="chinh" href="tel:{{ $dienThoai }}"><x-x365.icon ten="phone" />Gọi <x-x365.so-dep :so="$dienThoai" /></a>
                <a class="t365__nut" href="{{ $zalo }}" target="_blank" rel="noopener noreferrer"><x-x365.icon ten="message-circle" />Nhắn Zalo</a>
            </div>
        </div>
        @if ($anh)
            <img src="{{ $anh }}" alt="{{ $moTaAnh }}" width="800" height="533" loading="lazy">
        @endif
    </section>
</div>
