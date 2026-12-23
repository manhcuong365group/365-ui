{{-- Đường dẫn trang. Mỗi cấp: ten, href. Cấp cuối không có href. --}}
@props(['cap' => []])
<nav class="t365__bac" aria-label="Đường dẫn trang">
    <ol>
        @foreach ($cap as $c)
            <li>
                @if (!$loop->first)<x-x365.icon ten="chevron-right" />@endif
                @if (!empty($c['href']))<a href="{{ $c['href'] }}">{{ $c['ten'] }}</a>@else<span aria-current="page">{{ $c['ten'] }}</span>@endif
            </li>
        @endforeach
    </ol>
</nav>
