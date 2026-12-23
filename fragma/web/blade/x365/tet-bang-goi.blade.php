{{-- Bảng gói chăm xe đón Tết. goi: ten, gia, hop, viec (danh sách chữ), noiBat. Hình và phông nằm trong public/tet, chép kèm. --}}
@props(['tieuDe', 'loiMoi' => '', 'goi' => [], 'dienThoai', 'zalo'])
<div {{ $attributes->merge(['class' => 't365-tet-bang-goi']) }}>
    <div class="t365__dau">
        <img src="/tet/banh-chung.svg" alt="" width="420" height="330">
        <div><h2>{{ $tieuDe }}</h2><p>{{ $loiMoi }}</p></div>
    </div>
    <div class="t365__cac">
        @foreach ($goi as $g)
            <article @if (!empty($g['noiBat'])) data-noi="true" @endif>
                <h3>{{ $g['ten'] }}</h3>
                <p class="t365__hop">{{ $g['hop'] }}</p>
                <p class="t365__gia">{{ $g['gia'] }} <span>giá mẫu</span></p>
                <ul>
                    @foreach ($g['viec'] as $v)
                        <li><x-x365.icon ten="check" />{{ $v }}</li>
                    @endforeach
                </ul>
                <a class="t365__nut" href="{{ $zalo }}" target="_blank" rel="noopener noreferrer"><x-x365.icon ten="message-circle" />Hỏi gói {{ $g['ten'] }}</a>
            </article>
        @endforeach
    </div>
    <p class="t365__goi">Chưa biết chọn gói nào? <a href="tel:{{ $dienThoai }}"><x-x365.icon ten="phone" />Gọi <x-x365.so-dep :so="$dienThoai" /></a></p>
</div>
