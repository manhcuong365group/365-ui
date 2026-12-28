{{-- Hoa rơi theo gió. hoa: ca-hai, mai, dao. Thêm :dinh="true" để phủ cả trang: nằm dưới nút gọi, không chặn bấm, mờ đi khi khách đang gõ. Hình và phông nằm trong public/tet, chép kèm. --}}
@props(['hoa' => 'ca-hai', 'dinh' => false, 'anh' => '', 'tieuDe' => '', 'loiMoi' => ''])
<div {{ $attributes->merge(['class' => 't365-tet-hoa-roi']) }} data-hoa="{{ $hoa }}" @if ($dinh) data-dinh="true" @endif>
    @unless ($dinh)
        <img class="t365__hinh t365__nen" src="{{ $anh }}" alt="" width="1000" height="667">
        <div class="t365__trong">
            <h2>{{ $tieuDe }}</h2>
            <p>{{ $loiMoi }}</p>
            {{ $slot }}
            <div class="t365__doi" role="group" aria-label="Loại hoa">
                @foreach (['ca-hai' => 'Mai và đào', 'mai' => 'Hoa mai', 'dao' => 'Hoa đào'] as $id => $ten)
                    <button type="button" data-id="{{ $id }}" aria-pressed="{{ $hoa === $id ? 'true' : 'false' }}">{{ $ten }}</button>
                @endforeach
            </div>
        </div>
    @endunless
    <div class="t365__lop" aria-hidden="true">
        <div class="t365__gio">
            @for ($i = 0; $i < 18; $i++)
                <i style="--x: {{ $i % 5 === 4 ? 24 + ($i * 29) % 52 : ($i % 2) * 80 + ($i * 7) % 19 }}%; --t: {{ 10 + ($i * 7) % 8 }}s; --d: -{{ ($i * 5) % 17 }}s; --s: {{ 0.6 + (($i * 37) % 50) / 100 }}"><b></b></i>
            @endfor
        </div>
    </div>
    <button type="button" class="t365__tat"><span class="t365__dang"><x-x365.icon ten="pause" />Tắt hoa rơi</span><span class="t365__bat"><x-x365.icon ten="play" />Bật hoa rơi</span></button>
</div>
