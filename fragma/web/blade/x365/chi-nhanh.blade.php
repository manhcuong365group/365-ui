{{-- Chi nhánh theo vùng. noi: ten, vung, diaChi, gio, chiDuong (link bản đồ), dienThoai nếu có số riêng, anh nếu có ảnh mặt tiền.
     Dựng theo Meraki UI, commit fe0472efe9: https://github.com/merakiuilabs/merakiui (MIT, Copyright (c) 2021 Khatab Wedaa). --}}
@props(['tieuDe' => 'Chi nhánh gần bạn', 'ghiChu' => '', 'noi' => [], 'dienThoai'])
<div {{ $attributes->merge(['class' => 't365-chi-nhanh']) }}>
    <section class="t365__rong">
        <div class="t365__dau-khoi">
            <h2><x-x365.icon ten="map-pin" />{{ $tieuDe }}</h2>
            <div class="t365__chon" role="group" aria-label="Vùng">
                <button type="button" aria-pressed="true">Tất cả</button>
                @foreach (array_unique(array_column($noi, 'vung')) as $v)
                    <button type="button" aria-pressed="false">{{ $v }}</button>
                @endforeach
            </div>
        </div>
        @if ($ghiChu)
            <p class="t365__phu">{{ $ghiChu }}</p>
        @endif
        <ul>
            @foreach ($noi as $n)
                <li data-nhom="{{ $n['vung'] }}">
                    @if (!empty($n['anh']))
                        <img src="{{ $n['anh'] }}" alt="" width="640" height="360" loading="lazy">
                    @endif
                    <h3>{{ $n['ten'] }}</h3>
                    <p><x-x365.icon ten="map-pin" />{{ $n['diaChi'] }}</p>
                    <p><x-x365.icon ten="clock" />{{ $n['gio'] }}</p>
                    <div class="t365__nuts">
                        <a class="t365__nut" data-kieu="chinh" href="tel:{{ $n['dienThoai'] ?? $dienThoai }}" aria-label="Gọi {{ $n['ten'] }}"><x-x365.icon ten="phone" />Gọi</a>
                        <a class="t365__nut" href="{{ $n['chiDuong'] }}" target="_blank" rel="noopener noreferrer" aria-label="Chỉ đường đến {{ $n['ten'] }}"><x-x365.icon ten="navigation" />Chỉ đường</a>
                    </div>
                </li>
            @endforeach
        </ul>
    </section>
</div>
