{{-- Đường dẫn trang. Mỗi cấp: ten, href; cấp cuối là trang đang xem, không có href. Phần đầu trang (ảnh, tên, giá) đặt vào giữa thẻ nếu cần.
     Dữ liệu cho Google phải khớp chữ đang hiện. --}}
@props(['cap' => []])
@php
    $tren = $cap[count($cap) - 2] ?? null;
@endphp
<div {{ $attributes->merge(['class' => 't365-duong-dan-web']) }}>
    <section>
        <nav class="t365__duong-dan" aria-label="Đường dẫn trang">
            <ol>
                @foreach ($cap as $c)
                    <li>
                        @if (!$loop->first)
                            <x-x365.icon ten="chevron-right" />
                        @endif
                        @if (!empty($c['href']))
                            <a href="{{ $c['href'] }}">@if ($loop->first)<x-x365.icon ten="house" />@endif{{ $c['ten'] }}</a>
                        @else
                            <span aria-current="page">{{ $c['ten'] }}</span>
                        @endif
                    </li>
                @endforeach
            </ol>
            @if ($tren)
                <a class="t365__ve" href="{{ $tren['href'] }}"><x-x365.icon ten="chevron-left" />{{ $tren['ten'] }}</a>
            @endif
        </nav>
        {{ $slot }}
    </section>
</div>
