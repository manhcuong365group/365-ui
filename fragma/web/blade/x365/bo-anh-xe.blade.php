{{-- Bộ ảnh xe thực tế. Mỗi xe: ten, anh (mảng src, alt). Bấm ảnh lớn để xem to.
     Dựng từ FolioStack của Fragma UI, commit 07b1b1a: https://github.com/minh-kendo25/Fragma-UI (MIT). --}}
@props(['bo' => []])
@if (!empty($bo[0]['anh']))
<div {{ $attributes->merge(['class' => 't365-bo-anh']) }} data-bo="{{ json_encode($bo, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES) }}">
    <section>
        @if (count($bo) > 1)
            <nav aria-label="Chọn xe">
                @foreach ($bo as $b)
                    <button type="button" aria-pressed="{{ $loop->first ? 'true' : 'false' }}">{{ $b['ten'] }}</button>
                @endforeach
            </nav>
        @endif
        <button type="button" class="t365__lon" aria-label="Xem to: {{ $bo[0]['anh'][0]['alt'] }}"><img src="{{ $bo[0]['anh'][0]['src'] }}" alt=""><span><x-x365.icon ten="expand" />1/{{ count($bo[0]['anh']) }}</span></button>
        <div class="t365__nho">
            @foreach ($bo[0]['anh'] as $a)
                <button type="button" aria-label="Ảnh {{ $loop->iteration }}: {{ $a['alt'] }}" aria-pressed="{{ $loop->first ? 'true' : 'false' }}"><img src="{{ $a['src'] }}" alt=""></button>
            @endforeach
        </div>
    </section>
</div>
@endif
