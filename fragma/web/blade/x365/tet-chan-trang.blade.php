{{-- Chân trang Tết. cot: ten, muc (ten, href). lichTet: danh sách chữ. Hình và phông nằm trong public/tet, chép kèm. --}}
@props(['logo', 'tenWeb', 'loiChuc' => '', 'cot' => [], 'lichTet' => [], 'banQuyen' => '', 'dienThoai', 'zalo'])
<div {{ $attributes->merge(['class' => 't365-tet-chan-trang']) }}>
    <div class="t365__canh-que">
        <img class="t365__hinh t365__lang" src="/tet/lang-que.svg" alt="" width="1600" height="480">
        <img class="t365__hinh t365__den t365__lac" src="/tet/long-den-vang.svg" alt="" width="200" height="380">
        <img class="t365__hinh t365__den t365__lac" src="/tet/long-den-do.svg" alt="" width="200" height="380">
        <img class="t365__hinh t365__canh" src="/tet/canh-dao.svg" alt="" width="900" height="680">
        <p>{{ $loiChuc }}</p>
        <img class="t365__hinh t365__de" src="/tet/de.svg" alt="" width="460" height="420">
        <img class="t365__hinh t365__banh" src="/tet/banh-chung.svg" alt="" width="420" height="330">
    </div>
    <footer>
        <div class="t365__cac">
            <div>
                <img class="t365__logo" src="{{ $logo }}" alt="{{ $tenWeb }}" width="420" height="38" loading="lazy">
                <a class="t365__nut" data-kieu="chinh" href="tel:{{ $dienThoai }}"><x-x365.icon ten="phone" />Gọi <x-x365.so-dep :so="$dienThoai" /></a>
                <a class="t365__nut" href="{{ $zalo }}" target="_blank" rel="noopener noreferrer"><x-x365.icon ten="message-circle" />Nhắn Zalo</a>
            </div>
            @foreach ($cot as $c)
                <nav aria-label="{{ $c['ten'] }}">
                    <h2>{{ $c['ten'] }}</h2>
                    <ul>
                        @foreach ($c['muc'] as $m)
                            <li><a href="{{ $m['href'] }}">{{ $m['ten'] }}</a></li>
                        @endforeach
                    </ul>
                </nav>
            @endforeach
            <div class="t365__lich">
                <h2>Lịch Tết</h2>
                <ul>
                    @foreach ($lichTet as $l)
                        <li>{{ $l }}</li>
                    @endforeach
                </ul>
            </div>
        </div>
        <p>{{ $banQuyen }}</p>
    </footer>
</div>
