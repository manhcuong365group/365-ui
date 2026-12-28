{{-- Hộp chào Tết góc trái dưới. Vào trang chỉ có huy hiệu nhỏ, khách bấm mới mở. Thêm :dinh="true" để ghim vào màn hình; khách ẩn thì hết phiên mới hiện lại. Hình và phông nằm trong public/tet, chép kèm. --}}
@props(['tieuDe', 'loiChuc' => '', 'ghiChu' => '', 'moSan' => false, 'dinh' => false, 'anh' => '', 'dienThoai', 'zalo'])
<div {{ $attributes->merge(['class' => 't365-tet-hop-chao']) }} @if ($dinh) data-dinh="true" @endif>
    @unless ($dinh)
        <img class="t365__hinh t365__nen" src="{{ $anh }}" alt="" width="800" height="533">
    @endunless
    <div class="t365__goc">
        <div class="t365__hop" role="region" aria-label="Lời chào Tết" @unless ($moSan) hidden @endunless>
            <img class="t365__hinh t365__hoa" src="/tet/nhanh-mai.svg" alt="" width="460" height="300">
            <button type="button" class="t365__gap" aria-label="Thu gọn lời chào"><x-x365.icon ten="x" /></button>
            <h2>{{ $tieuDe }}</h2>
            <p>{{ $loiChuc }}</p>
            <p class="t365__ghi">{{ $ghiChu }}</p>
            <x-x365.chung-nut-goi :dien-thoai="$dienThoai" :zalo="$zalo" />
        </div>
        <div class="t365__hieu">
            <button type="button" class="t365__mo" aria-expanded="{{ $moSan ? 'true' : 'false' }}"><img src="/tet/de.svg" alt="" width="460" height="420">Chào Tết</button>
            <button type="button" class="t365__an" aria-label="Ẩn huy hiệu Tết"><x-x365.icon ten="x" /></button>
        </div>
    </div>
</div>
