{{-- Hai nút liên hệ: gọi hotline và nhắn Zalo. --}}
@props(['dienThoai', 'zalo'])
<div class="t365__nuts">
    <a class="t365__nut" data-kieu="chinh" href="tel:{{ $dienThoai }}"><x-x365.icon ten="phone" />Gọi <x-x365.so-dep :so="$dienThoai" /></a>
    <a class="t365__nut" href="{{ $zalo }}" target="_blank" rel="noopener noreferrer"><x-x365.icon ten="message-circle" />Nhắn Zalo</a>
</div>
