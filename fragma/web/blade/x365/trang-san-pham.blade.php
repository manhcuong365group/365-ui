{{-- Trang chi tiết sản phẩm, chỉ có gọi hotline và nhắn Zalo. anh: src, alt. loai: ten, gia. thongSo: ten, chu. moTa: mảng đoạn văn. lienQuan như thẻ sản phẩm.
     Dựng theo Bagisto, commit fbb3bae4f2: https://github.com/bagisto/bagisto (MIT, Copyright 2010-2025, Webkul Software). --}}
@props(['ten', 'ma' => '', 'tomTat' => '', 'cap' => [], 'anh' => [], 'loai' => [], 'thongSo' => [], 'moTa' => [], 'lienQuan' => [], 'cau' => [], 'dienThoai', 'zalo'])
@php
    $tien = function ($n) { return $n ? number_format($n, 0, ',', '.') . ' đ' : 'Liên hệ'; };
@endphp
<div {{ $attributes->merge(['class' => 't365-chi-tiet']) }}>
    <div class="t365__rong">
        <x-x365.chung-bac :cap="$cap" />
        <div class="t365__chinh">
            <div class="t365__anh">
                <img src="{{ $anh[0]['src'] }}" alt="{{ $anh[0]['alt'] }}" width="640" height="640">
                <div class="t365__nho" role="group" aria-label="Ảnh sản phẩm">
                    @foreach ($anh as $a)
                        <button type="button" aria-label="Ảnh {{ $loop->iteration }}: {{ $a['alt'] }}" aria-pressed="{{ $loop->first ? 'true' : 'false' }}"><img src="{{ $a['src'] }}" alt="" width="80" height="80"></button>
                    @endforeach
                </div>
            </div>
            <div class="t365__tin">
                <h1>{{ $ten }}</h1>
                <p class="t365__phu">Mã {{ $ma }}</p>
                <p class="t365__gia" role="status">{{ $tien($loai[0]['gia'] ?? 0) }}</p>
                <p>{{ $tomTat }}</p>
                <div class="t365__loai" role="group" aria-label="Phân loại">
                    @foreach ($loai as $l)
                        <button type="button" aria-pressed="{{ $loop->first ? 'true' : 'false' }}" data-gia="{{ $l['gia'] ?? 0 }}">{{ $l['ten'] }}</button>
                    @endforeach
                </div>
                <x-x365.chung-nut-goi :dien-thoai="$dienThoai" :zalo="$zalo" />
                <ul class="t365__cam-ket">
                    <li><x-x365.icon ten="badge-check" />Hàng chính hãng, có phiếu</li>
                    <li><x-x365.icon ten="shield-check" />Bảo hành theo hãng</li>
                    <li><x-x365.icon ten="map-pin" />Lắp tại chi nhánh</li>
                </ul>
            </div>
        </div>
        <div class="t365__hai">
            <section>
                <div class="t365__dau-khoi"><h2><x-x365.icon ten="file-text" />Mô tả</h2></div>
                @foreach ($moTa as $d)
                    <p>{{ $d }}</p>
                @endforeach
            </section>
            <section>
                <div class="t365__dau-khoi"><h2><x-x365.icon ten="list-checks" />Thông số</h2></div>
                <dl>
                    @foreach ($thongSo as $t)
                        <div><dt>{{ $t['ten'] }}</dt><dd>{{ $t['chu'] }}</dd></div>
                    @endforeach
                </dl>
            </section>
        </div>
        <section class="t365__khoi">
            <div class="t365__dau-khoi"><h2><x-x365.icon ten="shopping-bag" />Sản phẩm liên quan</h2></div>
            <div class="t365__luoi">
                @foreach ($lienQuan as $s)
                    <x-x365.chung-the :sp="$s" />
                @endforeach
            </div>
        </section>
        <section class="t365__khoi">
            <div class="t365__dau-khoi"><h2><x-x365.icon ten="circle-help" />Câu hỏi thường gặp</h2></div>
            <x-x365.chung-hoi :cau="$cau" />
        </section>
    </div>
    <div class="t365__day" role="group" aria-label="Liên hệ nhanh">
        <x-x365.chung-nut-goi :dien-thoai="$dienThoai" :zalo="$zalo" />
    </div>
</div>
