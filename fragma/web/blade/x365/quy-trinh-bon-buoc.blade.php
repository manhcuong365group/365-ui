{{-- Bốn bước làm việc. buoc: ten, chu, icon (tên trong icon.blade.php).
     Dựng theo Meraki UI, commit fe0472efe9: https://github.com/merakiuilabs/merakiui (MIT, Copyright (c) 2021 Khatab Wedaa). --}}
@props(['tieuDe', 'moTa' => '', 'buoc' => [], 'dienThoai', 'zalo'])
<div {{ $attributes->merge(['class' => 't365-quy-trinh']) }}>
    <section class="t365__rong">
        <header>
            <div><h2>{{ $tieuDe }}</h2><p>{{ $moTa }}</p></div>
            <x-x365.chung-nut-goi :dien-thoai="$dienThoai" :zalo="$zalo" />
        </header>
        <ol>
            @foreach ($buoc as $b)
                <li>
                    <i><x-x365.icon :ten="$b['icon']" /></i>
                    <h3>{{ $loop->iteration }}. {{ $b['ten'] }}</h3>
                    <p>{{ $b['chu'] }}</p>
                </li>
            @endforeach
        </ol>
    </section>
</div>
