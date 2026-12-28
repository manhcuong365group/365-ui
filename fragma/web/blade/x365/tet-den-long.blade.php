{{-- Đèn lồng hai góc trên. Thêm :dinh="true" và đặt ở đầu body: đèn treo đầu trang, cuộn đi cùng trang. Hình và phông nằm trong public/tet, chép kèm. --}}
@props(['dinh' => false, 'tieuDe' => '', 'loiMoi' => ''])
<div {{ $attributes->merge(['class' => 't365-tet-den-long']) }} @if ($dinh) data-dinh="true" @endif>
    @unless ($dinh)
        <div class="t365__chu"><h2>{{ $tieuDe }}</h2><p>{{ $loiMoi }}</p></div>
    @endunless
    <div class="t365__lop" aria-hidden="true">
        @foreach (['t365__goc', 't365__goc t365__phai'] as $goc)
            <div class="{{ $goc }}">
                @foreach ([['tron', 12, 74, 148, 0, 200, 180], ['ong', 168, 34, 74, -1.7, 120, 230], ['tron', 262, 14, 88, -3.1, 200, 180]] as [$hinh, $x, $day, $w, $d, $rong, $cao])
                    <span style="--x: {{ $x }}px; --day: {{ $day }}px; --w: {{ $w }}px; --d: {{ $d }}s"><img src="/tet/den-{{ $hinh }}.svg" alt="" width="{{ $rong }}" height="{{ $cao }}"><img class="t365__tua" src="/tet/den-tua.svg" alt="" width="60" height="150"></span>
                @endforeach
            </div>
        @endforeach
    </div>
    <button type="button" class="t365__tat"><span class="t365__dang"><x-x365.icon ten="pause" />Tắt đèn lồng</span><span class="t365__bat"><x-x365.icon ten="play" />Bật đèn lồng</span></button>
</div>
