{{-- Video trong xưởng. video: ten, dai, anh, src (tệp của web) hoặc youtube (mã video). YouTube chỉ tải khi khách bấm phát.
     Dựng theo Meraki UI, commit fe0472efe9: https://github.com/merakiuilabs/merakiui (MIT, Copyright (c) 2021 Khatab Wedaa). --}}
@props(['tieuDe', 'moTa' => '', 'video' => []])
<div {{ $attributes->merge(['class' => 't365-video']) }}>
    <section class="t365__rong">
        <h2>{{ $tieuDe }}</h2>
        <p class="t365__phu">{{ $moTa }}</p>
        <div class="t365__cot">
            <div class="t365__lon">
                <button type="button" aria-label="Phát: {{ $video[0]['ten'] }}"><img src="{{ $video[0]['anh'] }}" alt="" width="828" height="466"><i><x-x365.icon ten="play" /></i></button>
            </div>
            <ul>
                @foreach ($video as $v)
                    <li>
                        <button type="button" aria-pressed="{{ $loop->first ? 'true' : 'false' }}" data-ten="{{ $v['ten'] }}" @if (!empty($v['youtube'])) data-youtube="{{ $v['youtube'] }}" @else data-video="{{ $v['src'] }}" @endif><img src="{{ $v['anh'] }}" alt="" width="128" height="72" loading="lazy"><span>{{ $v['ten'] }}<small>{{ $v['dai'] }}</small></span></button>
                    </li>
                @endforeach
            </ul>
        </div>
    </section>
</div>
