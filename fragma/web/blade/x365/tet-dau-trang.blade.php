{{-- Đầu trang Tết: logo, ô tìm, nút gọi, danh mục. menu: ten, href. Hình và phông nằm trong public/tet, chép kèm. --}}
@props(['logo', 'tenWeb', 'trangChu' => '/', 'timO' => '/tim-kiem', 'menu' => [], 'loiChuc' => '', 'dienThoai'])
<div {{ $attributes->merge(['class' => 't365-tet-dau-trang']) }}>
    <header>
        <div class="t365__hang">
            <a class="t365__bien" href="{{ $trangChu }}"><img src="{{ $logo }}" alt="{{ $tenWeb }}, về trang chủ" width="420" height="38"></a>
            <form role="search" action="{{ $timO }}">
                <input type="search" name="q" aria-label="Tìm sản phẩm" placeholder="Tìm phim, đèn, camera">
                <button type="submit" aria-label="Tìm"><x-x365.icon ten="search" /></button>
            </form>
            <a class="t365__goi" href="tel:{{ $dienThoai }}"><x-x365.icon ten="phone" /><span>Gọi <b><x-x365.so-dep :so="$dienThoai" /></b></span></a>
        </div>
        <nav aria-label="Danh mục">
            @foreach ($menu as $m)
                <a href="{{ $m['href'] }}">{{ $m['ten'] }}</a>
            @endforeach
        </nav>
    </header>
    <div class="t365__hien">
        <img class="t365__hinh t365__lang" src="/tet/lang-que.svg" alt="" width="1600" height="480">
        <p>{{ $loiChuc }}</p>
        <img class="t365__hinh t365__den t365__lac" src="/tet/long-den-vang.svg" alt="" width="200" height="380">
        <img class="t365__hinh t365__den t365__lac" src="/tet/long-den-do.svg" alt="" width="200" height="380">
        <img class="t365__hinh t365__den t365__lac" src="/tet/long-den-xanh.svg" alt="" width="200" height="380">
        <img class="t365__hinh t365__canh" src="/tet/canh-mai.svg" alt="" width="900" height="680">
    </div>
</div>
