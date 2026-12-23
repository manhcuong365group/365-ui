{{-- Trang chủ web bán hàng. danhMuc và bai: ten, href, anh. sanPham: ten, href, anh, gia, nhom. buoc: ten, chu. cau: hoi, dap.
     Dựng theo Bagisto, commit fbb3bae4f2: https://github.com/bagisto/bagisto (MIT, Copyright 2010-2025, Webkul Software). Dựng theo Meraki UI, commit fe0472efe9: https://github.com/merakiuilabs/merakiui (MIT, Copyright (c) 2021 Khatab Wedaa). --}}
@props(['tenWeb', 'tieuDe', 'gioiThieu' => '', 'anh', 'danhMuc' => [], 'sanPham' => [], 'buoc' => [], 'bai' => [], 'cau' => [], 'diaChi' => '', 'xemBai' => '/bai-viet', 'dienThoai', 'zalo'])
<div {{ $attributes->merge(['class' => 't365-trang-chu']) }}>
    <header class="t365__thanh">
        <div class="t365__rong">
            <a class="t365__ten" href="/"><x-x365.icon ten="car" />{{ $tenWeb }}</a>
            <nav aria-label="Danh mục chính">
                @foreach ($danhMuc as $d)
                    <a href="{{ $d['href'] }}">{{ $d['ten'] }}</a>
                @endforeach
            </nav>
            <a class="t365__goi" href="tel:{{ $dienThoai }}"><x-x365.icon ten="phone" /><x-x365.so-dep :so="$dienThoai" /></a>
        </div>
    </header>
    <section class="t365__banner">
        <div class="t365__rong">
            <div>
                <h1>{{ $tieuDe }}</h1>
                <p>{{ $gioiThieu }}</p>
                <x-x365.chung-nut-goi :dien-thoai="$dienThoai" :zalo="$zalo" />
            </div>
            <img src="{{ $anh }}" alt="Xe trong xưởng" width="800" height="533">
        </div>
    </section>
    <section class="t365__khoi">
        <div class="t365__rong">
            <div class="t365__dau-khoi"><h2><x-x365.icon ten="layout-grid" />Danh mục</h2></div>
            <ul class="t365__luoi t365__muc">
                @foreach ($danhMuc as $d)
                    <li>
                        <img src="{{ $d['anh'] }}" alt="" width="480" height="360" loading="lazy">
                        <a href="{{ $d['href'] }}">{{ $d['ten'] }}<x-x365.icon ten="arrow-right" /></a>
                    </li>
                @endforeach
            </ul>
        </div>
    </section>
    <section class="t365__khoi">
        <div class="t365__rong">
            <div class="t365__dau-khoi">
                <h2><x-x365.icon ten="shopping-bag" />Sản phẩm theo việc cần làm</h2>
                <div class="t365__chon" role="group" aria-label="Việc cần làm">
                    <button type="button" aria-pressed="true">Tất cả</button>
                    @foreach (array_unique(array_column($sanPham, 'nhom')) as $n)
                        <button type="button" aria-pressed="false">{{ $n }}</button>
                    @endforeach
                </div>
            </div>
            <div class="t365__luoi">
                @foreach ($sanPham as $s)
                    <x-x365.chung-the :sp="$s" :data-nhom="$s['nhom'] ?? ''" />
                @endforeach
            </div>
        </div>
    </section>
    <section class="t365__khoi t365__nen-mo">
        <div class="t365__rong">
            <div class="t365__dau-khoi"><h2><x-x365.icon ten="calendar-check" />Từ lúc gọi đến lúc nhận xe</h2></div>
            <ol class="t365__luoi t365__buoc">
                @foreach ($buoc as $b)
                    <li><b aria-hidden="true">{{ $loop->iteration }}</b><h3>{{ $b['ten'] }}</h3><p class="t365__phu">{{ $b['chu'] }}</p></li>
                @endforeach
            </ol>
        </div>
    </section>
    <section class="t365__khoi">
        <div class="t365__rong">
            <div class="t365__dau-khoi"><h2><x-x365.icon ten="newspaper" />Bài viết</h2><a href="{{ $xemBai }}">Xem tất cả<x-x365.icon ten="arrow-right" /></a></div>
            <ul class="t365__bai">
                @foreach ($bai as $b)
                    <li><img src="{{ $b['anh'] }}" alt="" width="828" height="466" loading="lazy"><h3><a href="{{ $b['href'] }}">{{ $b['ten'] }}</a></h3></li>
                @endforeach
            </ul>
        </div>
    </section>
    <section class="t365__khoi">
        <div class="t365__rong t365__hai">
            <div>
                <div class="t365__dau-khoi"><h2><x-x365.icon ten="circle-help" />Câu hỏi thường gặp</h2></div>
                <p class="t365__phu">Chưa thấy câu của bạn? Gọi hoặc nhắn cửa hàng.</p>
                <x-x365.chung-nut-goi :dien-thoai="$dienThoai" :zalo="$zalo" />
            </div>
            <x-x365.chung-hoi :cau="$cau" />
        </div>
    </section>
    <footer>
        <div class="t365__rong">
            <b>{{ $tenWeb }}</b>
            <p>{{ $diaChi }}</p>
            <a href="tel:{{ $dienThoai }}"><x-x365.so-dep :so="$dienThoai" /></a>
        </div>
    </footer>
</div>
