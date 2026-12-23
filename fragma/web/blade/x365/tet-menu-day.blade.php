{{-- Menu đáy điện thoại Tết. Thêm dinh thì ghim đáy màn hình, ẩn phần cảnh và ẩn từ 768px. Hình và phông nằm trong public/tet, chép kèm. --}}
@props(['dangXem' => '/', 'dienThoai', 'dinh' => false])
@php
    $muc = [
        ['ten' => 'Trang chủ', 'href' => '/', 'icon' => 'house'],
        ['ten' => 'Sản phẩm', 'href' => '/san-pham', 'icon' => 'car'],
        ['ten' => 'Gọi', 'href' => 'tel:' . $dienThoai, 'icon' => 'phone'],
        ['ten' => 'Tìm', 'href' => '/tim-kiem', 'icon' => 'search'],
        ['ten' => 'Chi nhánh', 'href' => '/chi-nhanh', 'icon' => 'store'],
    ];
@endphp
<div {{ $attributes->merge(['class' => 't365-tet-menu-day']) }} @if ($dinh) data-dinh="true" @endif>
    <div class="t365__canh-xem">
        <img class="t365__hinh t365__lang" src="/tet/lang-que.svg" alt="" width="1600" height="480">
        <img class="t365__hinh t365__canh" src="/tet/canh-dao.svg" alt="" width="900" height="680">
        <img class="t365__hinh t365__den t365__lac" src="/tet/long-den-do.svg" alt="" width="200" height="380">
        <img class="t365__hinh t365__den t365__lac" src="/tet/long-den-vang.svg" alt="" width="200" height="380">
        <p>Năm mới, đường mới</p>
    </div>
    <nav aria-label="Menu chính">
        @foreach ($muc as $m)
            <a href="{{ $m['href'] }}" @if ($m['href'] === $dangXem) aria-current="page" @endif @if ($m['ten'] === 'Gọi') data-goi="true" @endif><span><x-x365.icon :ten="$m['icon']" /></span>{{ $m['ten'] }}</a>
        @endforeach
    </nav>
</div>
