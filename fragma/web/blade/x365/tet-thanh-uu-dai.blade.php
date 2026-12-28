{{-- Thanh ưu đãi có đếm ngược và nút đóng. den: thời điểm theo ISO 8601, có múi giờ. Thêm :dinh="true" để dính đầu trang; khách đóng thì ẩn tới hết phiên. Hình và phông nằm trong public/tet, chép kèm. --}}
@props(['den', 'chu', 'moc' => '', 'daToi' => '', 'nut', 'link', 'dinh' => false, 'anh' => ''])
@php
    $giay = max(0, strtotime($den) - time());
    $o = [[intdiv($giay, 86400), 'ngày'], [intdiv($giay, 3600) % 24, 'giờ'], [intdiv($giay, 60) % 60, 'phút'], [$giay % 60, 'giây']];
@endphp
<div {{ $attributes->merge(['class' => 't365-tet-thanh-uu-dai']) }} data-dinh-den="{{ $den }}" data-da-toi="{{ $daToi }}" @if ($dinh) data-dinh="true" @endif @unless ($giay) data-het="true" @endunless>
    <div class="t365__thanh" role="region" aria-label="Ưu đãi Tết">
        <img class="t365__bao" src="/tet/li-xi-nho.svg" alt="" width="60" height="84">
        <p>{{ $giay ? $chu : $daToi }}</p>
        <div class="t365__dem" role="timer">
            @foreach ($o as [$so, $ten])
                <span><strong>{{ sprintf('%02d', $so) }}</strong>{{ $ten }}</span>
            @endforeach
            <em>{{ $moc }}</em>
        </div>
        <a href="{{ $link }}">{{ $nut }}<x-x365.icon ten="arrow-right" /></a>
        <button type="button" aria-label="Đóng thanh ưu đãi"><x-x365.icon ten="x" /></button>
    </div>
    @unless ($dinh)
        <img class="t365__nen" src="{{ $anh }}" alt="" width="1000" height="666">
    @endunless
</div>
