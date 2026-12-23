{{-- Giỏ hàng. dong: ma, ten, href, anh, gia, so. goiY: ten, href, anh, gia. Mỗi lần đổi, trang phát sự kiện x365:doi-gio với detail.dong = [{ ma, so }].
     Web nghe sự kiện này rồi lưu giỏ ở máy chủ. Máy chủ phải tự tính lại giá, không tin giá từ trình duyệt.
     Dựng theo Bagisto, commit fbb3bae4f2: https://github.com/bagisto/bagisto (MIT, Copyright 2010-2025, Webkul Software). --}}
@props(['dong' => [], 'goiY' => [], 'tiepTuc' => '/', 'dienThoai', 'zalo'])
@php
    $tien = function ($n) { return number_format($n, 0, ',', '.') . ' đ'; };
    $tong = array_sum(array_map(function ($d) { return $d['gia'] * $d['so']; }, $dong));
@endphp
<div {{ $attributes->merge(['class' => 't365-gio-hang']) }}>
    <div class="t365__rong">
        <h1>Giỏ hàng</h1>
        <p class="t365__bao" role="status" tabindex="-1" hidden></p>
        <div class="t365__cot" @if (!$dong) hidden @endif>
            <ul class="t365__dong">
                @foreach ($dong as $d)
                    <li data-ma="{{ $d['ma'] }}" data-gia="{{ $d['gia'] }}">
                        <img src="{{ $d['anh'] }}" alt="" width="96" height="96">
                        <div>
                            <h2><a href="{{ $d['href'] }}">{{ $d['ten'] }}</a></h2>
                            <p class="t365__phu">{{ $tien($d['gia']) }}</p>
                        </div>
                        <div class="t365__so" role="group" aria-label="Số lượng {{ $d['ten'] }}">
                            <button type="button" aria-label="Bớt một" @if ($d['so'] < 2) disabled @endif><x-x365.icon ten="minus" /></button>
                            <b aria-live="polite">{{ $d['so'] }}</b>
                            <button type="button" aria-label="Thêm một"><x-x365.icon ten="plus" /></button>
                        </div>
                        <p class="t365__gia">{{ $tien($d['gia'] * $d['so']) }}</p>
                        <button type="button" class="t365__xoa" aria-label="Bỏ {{ $d['ten'] }}"><x-x365.icon ten="trash-2" /></button>
                    </li>
                @endforeach
            </ul>
            <aside aria-label="Tổng cộng">
                <dl>
                    <div><dt>Tạm tính</dt><dd class="t365__tong">{{ $tien($tong) }}</dd></div>
                    <div><dt>Công lắp</dt><dd>Báo khi gọi</dd></div>
                </dl>
                <x-x365.chung-nut-goi :dien-thoai="$dienThoai" :zalo="$zalo" />
                <p class="t365__phu">Gọi hoặc nhắn để chốt đơn. Chưa thanh toán trên web.</p>
            </aside>
        </div>
        <div class="t365__trong" @if ($dong) hidden @endif>
            <x-x365.icon ten="shopping-cart" />
            <h2>Giỏ hàng đang trống</h2>
            <p class="t365__phu">Chọn món rồi quay lại đây để xem tổng tiền.</p>
            <a class="t365__nut" data-kieu="chinh" href="{{ $tiepTuc }}">Xem sản phẩm<x-x365.icon ten="arrow-right" /></a>
        </div>
        @if ($goiY)
            <section class="t365__them">
                <h2>Hay lắp cùng</h2>
                <div class="t365__luoi">
                    @foreach ($goiY as $sp)
                        <x-x365.chung-the :sp="$sp" />
                    @endforeach
                </div>
            </section>
        @endif
    </div>
</div>
