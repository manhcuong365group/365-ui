{{-- Thẻ bài viết. Mỗi bài: ten, href, anh, muc, ngay (yyyy-mm-dd), tomTat. --}}
@props(['tieuDe' => 'Tin mới', 'xemTatCa' => '', 'bai' => []])
<div {{ $attributes->merge(['class' => 't365-bai-viet']) }}>
    <header>
        <h2>{{ $tieuDe }}</h2>
        @if ($xemTatCa)
            <a href="{{ $xemTatCa }}">Xem tất cả<x-x365.icon ten="arrow-right" /></a>
        @endif
    </header>
    <div class="t365__luoi">
        @foreach ($bai as $b)
            <article>
                <div class="t365__anh">
                    @if (!empty($b['anh']))
                        <img src="{{ $b['anh'] }}" alt="" width="828" height="466" loading="lazy">
                    @else
                        <x-x365.icon ten="image-off" />
                    @endif
                </div>
                <p class="t365__phu"><span>{{ $b['muc'] }}</span><time datetime="{{ $b['ngay'] }}">{{ date('d/m/Y', strtotime($b['ngay'])) }}</time></p>
                <h3><a href="{{ $b['href'] }}">{{ $b['ten'] }}</a></h3>
                @if (!empty($b['tomTat']))
                    <p class="t365__tom-tat">{{ $b['tomTat'] }}</p>
                @endif
            </article>
        @endforeach
    </div>
</div>
