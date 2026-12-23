{{-- Trang tìm kiếm. sanPham như thẻ sản phẩm; bai: ten, href, anh, tomTat.
     Có action: gửi GET q, máy chủ tìm rồi truyền cau và kết quả. Bỏ trống action: gõ tới đâu lọc tới đó trên các món có trong trang.
     Dựng theo Bagisto, commit fbb3bae4f2: https://github.com/bagisto/bagisto (MIT, Copyright 2010-2025, Webkul Software). --}}
@props(['cau' => '', 'goiY' => [], 'sanPham' => [], 'bai' => [], 'action' => '', 'dienThoai', 'zalo'])
<div {{ $attributes->merge(['class' => 't365-tim-kiem']) }}>
    <div class="t365__rong">
        <h1>Tìm kiếm</h1>
        <form role="search" @if ($action) action="{{ $action }}" @endif>
            <label><x-x365.icon ten="search" /><input type="search" name="q" aria-label="Tên sản phẩm hoặc bài viết" placeholder="Tên sản phẩm, bài viết" autocomplete="off" value="{{ $cau }}"></label>
            <button type="submit" class="t365__nut" data-kieu="chinh">Tìm</button>
        </form>
        <div class="t365__goi-y" role="group" aria-label="Gợi ý từ khoá">
            @foreach ($goiY as $g)
                <button type="button">{{ $g }}</button>
            @endforeach
        </div>
        <p class="t365__phu t365__dem" role="status">{{ count($sanPham) }} sản phẩm, {{ count($bai) }} bài viết</p>
        <section @if (!$sanPham) hidden @endif>
            <div class="t365__dau-khoi"><h2>Sản phẩm</h2></div>
            <div class="t365__luoi">
                @foreach ($sanPham as $s)
                    <x-x365.chung-the :sp="$s" />
                @endforeach
            </div>
        </section>
        <section @if (!$bai) hidden @endif>
            <div class="t365__dau-khoi"><h2>Bài viết</h2></div>
            <ul class="t365__bai">
                @foreach ($bai as $b)
                    <li>
                        <img src="{{ $b['anh'] }}" alt="" width="828" height="466" loading="lazy">
                        <div><h3><a href="{{ $b['href'] }}">{{ $b['ten'] }}</a></h3><p class="t365__phu">{{ $b['tomTat'] }}</p></div>
                    </li>
                @endforeach
            </ul>
        </section>
        <section class="t365__het" @if ($sanPham || $bai) hidden @endif>
            <x-x365.icon ten="search-x" />
            <h2>Chưa thấy kết quả</h2>
            <p class="t365__phu">Thử từ ngắn hơn, hoặc hỏi cửa hàng về món bạn cần.</p>
            <x-x365.chung-nut-goi :dien-thoai="$dienThoai" :zalo="$zalo" />
        </section>
    </div>
</div>
