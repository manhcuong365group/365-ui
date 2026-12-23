{{-- Nút gọi và Zalo hình đèn lồng. Thêm dinh thì ghim góc phải màn hình và ẩn ảnh nền. Hình và phông nằm trong public/tet, chép kèm. --}}
@props(['dienThoai', 'zalo', 'anh' => '', 'dinh' => false])
<div {{ $attributes->merge(['class' => 't365-tet-nut-goi']) }} @if ($dinh) data-dinh="true" @endif>
    @if ($anh)
        <img class="t365__hinh t365__nen" src="{{ $anh }}" alt="" width="1000" height="667">
    @endif
    <div class="t365__cum">
        <img class="t365__hinh t365__canh" src="/tet/nhanh-mai.svg" alt="" width="460" height="300">
        <a class="t365__lac" href="tel:{{ $dienThoai }}"><img src="/tet/long-den-do.svg" alt="" width="200" height="380"><span><x-x365.icon ten="phone" />Gọi</span></a>
        <a class="t365__lac" href="{{ $zalo }}" target="_blank" rel="noopener noreferrer"><img src="/tet/long-den-xanh.svg" alt="" width="200" height="380"><span><x-x365.icon ten="message-circle" />Zalo</span></a>
    </div>
</div>
