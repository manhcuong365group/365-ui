{{-- Khung ảnh Tết. khung: anh, moTa, kieu (son, mai, dao), tyLe (16 / 9, 1), nhan, chuThich. Hình và phông nằm trong public/tet, chép kèm. --}}
@props(['tieuDe' => '', 'khung' => []])
<div {{ $attributes->merge(['class' => 't365-tet-khung-anh']) }}>
    <section>
        @if ($tieuDe)<h2>{{ $tieuDe }}</h2>@endif
        <div class="t365__luoi">
            @foreach ($khung as $k)
                <figure data-kieu="{{ $k['kieu'] }}">
                    <div class="t365__khung">
                        <img src="{{ $k['anh'] }}" alt="{{ $k['moTa'] }}" width="1000" height="1000" style="aspect-ratio: {{ $k['tyLe'] ?? 'auto' }}">
                        @if ($k['kieu'] === 'son')
                            @for ($i = 0; $i < 4; $i++)
                                <img class="t365__hinh t365__goc" src="/tet/goc-son.svg" alt="" width="120" height="120">
                            @endfor
                        @else
                            <img class="t365__hinh t365__nhanh" src="/tet/nhanh-{{ $k['kieu'] }}.svg" alt="" width="460" height="300">
                        @endif
                        @isset ($k['nhan'])<span class="t365__nhan">{{ $k['nhan'] }}</span>@endisset
                    </div>
                    @isset ($k['chuThich'])<figcaption>{{ $k['chuThich'] }}</figcaption>@endisset
                </figure>
            @endforeach
        </div>
    </section>
</div>
