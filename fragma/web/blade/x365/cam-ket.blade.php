{{-- Dải cam kết, 3 hoặc 4 mục. Mỗi mục: ten, chu, icon (tên trong icon.blade.php), href nếu có trang riêng. Chỉ ghi điều cửa hàng làm được thật. --}}
@props(['muc' => []])
<div {{ $attributes->merge(['class' => 't365-cam-ket']) }}>
    <section aria-label="Cam kết của cửa hàng">
        <ul>
            @foreach ($muc as $m)
                <li>
                    <x-x365.icon :ten="$m['icon']" />
                    <div>
                        <h3>@if (!empty($m['href']))<a href="{{ $m['href'] }}">{{ $m['ten'] }}</a>@else{{ $m['ten'] }}@endif</h3>
                        <p>{{ $m['chu'] }}</p>
                    </div>
                </li>
            @endforeach
        </ul>
    </section>
</div>
