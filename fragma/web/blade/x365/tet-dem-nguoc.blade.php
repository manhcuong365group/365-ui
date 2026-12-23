{{-- Đếm ngược tới mùng 1. den: thời điểm theo ISO 8601, có múi giờ. 365-web.js chạy số. Hình và phông nằm trong public/tet, chép kèm. --}}
@props(['den', 'tieuDe', 'loiMoi' => '', 'daToi' => ''])
@php
    $giay = max(0, strtotime($den) - time());
    $o = [[intdiv($giay, 86400), 'ngày'], [intdiv($giay, 3600) % 24, 'giờ'], [intdiv($giay, 60) % 60, 'phút'], [$giay % 60, 'giây']];
@endphp
<div {{ $attributes->merge(['class' => 't365-tet-dem-nguoc']) }} data-dinh-den="{{ $den }}" data-da-toi="{{ $daToi }}">
    <img class="t365__hinh t365__lang" src="/tet/lang-que.svg" alt="" width="1600" height="480">
    <img class="t365__hinh t365__canh" src="/tet/canh-mai.svg" alt="" width="900" height="680">
    <section>
        <ul role="timer">
            @foreach ($o as [$so, $ten])
                <li class="t365__lac"><img src="/tet/long-den-chu.svg" alt="" width="200" height="380"><strong>{{ sprintf('%02d', $so) }}</strong><span>{{ $ten }}</span></li>
            @endforeach
        </ul>
        <h2>{{ $giay ? $tieuDe : $daToi }}</h2>
        <p>{{ $loiMoi }}</p>
    </section>
</div>
