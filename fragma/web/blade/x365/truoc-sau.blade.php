{{-- Trước và sau. viec: ten, chu, truoc, sau (mỗi ảnh có src, alt). Hai ảnh cùng xe, cùng góc chụp, có đồng ý của chủ xe.
     Dựng theo Meraki UI, commit fe0472efe9: https://github.com/merakiuilabs/merakiui (MIT, Copyright (c) 2021 Khatab Wedaa). --}}
@props(['tieuDe' => 'Trước và sau khi làm', 'moTa' => '', 'viec' => []])
<div {{ $attributes->merge(['class' => 't365-truoc-sau']) }}>
    <section class="t365__rong">
        <h2>{{ $tieuDe }}</h2>
        <p class="t365__phu">{{ $moTa }}</p>
        <div class="t365__cap">
            @foreach ($viec as $v)
                <figure style="--x: 50%">
                    <div class="t365__khung">
                        <img src="{{ $v['sau']['src'] }}" alt="{{ $v['sau']['alt'] }}" width="640" height="400" draggable="false">
                        <img class="t365__tren" src="{{ $v['truoc']['src'] }}" alt="{{ $v['truoc']['alt'] }}" width="640" height="400" draggable="false">
                        <span>Trước</span>
                        <span>Sau</span>
                        <input type="range" min="0" max="100" value="50" aria-label="So trước và sau: {{ $v['ten'] }}" aria-valuetext="Trước 50%">
                        <i aria-hidden="true"><x-x365.icon ten="chevrons-left-right" /></i>
                    </div>
                    <figcaption><h3>{{ $v['ten'] }}</h3><p class="t365__phu">{{ $v['chu'] }}</p></figcaption>
                </figure>
            @endforeach
        </div>
    </section>
</div>
