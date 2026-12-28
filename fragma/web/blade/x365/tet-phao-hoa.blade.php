{{-- Pháo hoa giao thừa. Thêm :dinh="true" để bắn ba lượt ở hai lề trang rồi tự hết. Hình và phông nằm trong public/tet, chép kèm. --}}
@props(['dinh' => false, 'tieuDe' => '', 'loiMoi' => ''])
<div {{ $attributes->merge(['class' => 't365-tet-phao-hoa']) }} @if ($dinh) data-dinh="true" @endif>
    <div class="t365__lop" aria-hidden="true">
        @foreach ([['9%', '15%', 1, 0], ['90%', '18%', 1.05, 1.1], ['26%', '24%', 0.66, 2.1], ['74%', '12%', 0.7, 3], ['15%', '42%', 0.74, 4], ['84%', '44%', 0.8, 5]] as [$x, $y, $s, $d])
            <i style="--x: {{ $x }}; --y: {{ $y }}; --s: {{ $s }}; --d: {{ $d }}s"><b class="t365__len"></b><b class="t365__loe"></b><b class="t365__no"></b><b class="t365__no t365__trong"></b></i>
        @endforeach
    </div>
    @unless ($dinh)
        <div class="t365__chu"><h2>{{ $tieuDe }}</h2><p>{{ $loiMoi }}</p></div>
        <img class="t365__hinh t365__pho" src="/tet/pho-dem.svg" alt="" width="1600" height="260">
        <div class="t365__nuoc" aria-hidden="true"><img src="/tet/pho-dem.svg" alt="" width="1600" height="260"></div>
    @endunless
    <button type="button" class="t365__tat"><span class="t365__dang"><x-x365.icon ten="pause" />Tắt pháo hoa</span><span class="t365__bat"><x-x365.icon ten="play" />Bật pháo hoa</span></button>
</div>
