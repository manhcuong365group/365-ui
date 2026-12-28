{{-- Bấm nút thì xu vàng và lì xì rơi. Thêm :dinh="true": chỉ còn nút, hạt rơi trên cả màn hình rồi tan. Hình và phông nằm trong public/tet, chép kèm. --}}
@props(['dinh' => false, 'nut', 'loiChuc' => '', 'tieuDe' => '', 'loiMoi' => ''])
<div {{ $attributes->merge(['class' => 't365-tet-xu-roi']) }} @if ($dinh) data-dinh="true" @endif>
    @unless ($dinh)
        <div class="t365__chu"><h2>{{ $tieuDe }}</h2><p>{{ $loiMoi }}</p></div>
    @endunless
    <button type="button" class="t365__nhan"><x-x365.icon ten="gift" />{{ $nut }}</button>
    <p class="t365__chuc" role="status"><span hidden>{{ $loiChuc }}</span></p>
    <div class="t365__lop" aria-hidden="true">
        @for ($i = 0; $i < 28; $i++)
            <i style="--x: {{ round(fmod($i * 61.8, 96) + 1, 1) }}%; --d: {{ round(($i * 7) % 11 / 12, 2) }}s; --t: {{ round(1 + ($i * 5) % 7 / 12, 2) }}s; --q: {{ ($i * 53) % 70 - 35 }}deg; --n: {{ ($i * 11) % 5 * 9 }}px"><b></b></i>
        @endfor
    </div>
    <button type="button" class="t365__tat"><span class="t365__dang"><x-x365.icon ten="pause" />Tắt xu rơi</span><span class="t365__bat"><x-x365.icon ten="play" />Bật xu rơi</span></button>
</div>
