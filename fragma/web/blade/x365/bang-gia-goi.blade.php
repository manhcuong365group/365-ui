{{-- Bảng giá theo gói. goi: ten, gia (bỏ trống thì hiện Liên hệ), hopVoi, dong, noiBat (câu nói vì sao). soSanh: ten, co (đúng/sai theo thứ tự gói).
     Dựng theo Meraki UI, commit fe0472efe9: https://github.com/merakiuilabs/merakiui (MIT, Copyright (c) 2021 Khatab Wedaa). --}}
@props(['tieuDe', 'ghiChu' => '', 'goi' => [], 'soSanh' => [], 'dienThoai', 'zalo'])
<div {{ $attributes->merge(['class' => 't365-bang-gia']) }}>
    <section class="t365__rong">
        <header>
            <div><h2>{{ $tieuDe }}</h2><p class="t365__phu">{{ $ghiChu }}</p></div>
            <x-x365.chung-nut-goi :dien-thoai="$dienThoai" :zalo="$zalo" />
        </header>
        <div class="t365__luoi">
            @foreach ($goi as $g)
                <article data-noi-bat="{{ empty($g['noiBat']) ? 'false' : 'true' }}">
                    <h3>{{ $g['ten'] }}</h3>
                    <p class="t365__phu">{{ $g['hopVoi'] }}</p>
                    <p class="t365__gia">{{ !empty($g['gia']) ? number_format($g['gia'], 0, ',', '.') . ' đ' : 'Liên hệ' }}</p>
                    <ul>
                        @foreach ($g['dong'] as $d)
                            <li><x-x365.icon ten="check" />{{ $d }}</li>
                        @endforeach
                    </ul>
                    @if (!empty($g['noiBat']))
                        <p class="t365__ly-do">{{ $g['noiBat'] }}</p>
                    @endif
                </article>
            @endforeach
        </div>
        <details open>
            <summary>So từng việc trong các gói<x-x365.icon ten="chevron-down" /></summary>
            <div class="t365__bang" tabindex="0" role="region" aria-label="So sánh các gói">
                <table>
                    <thead>
                        <tr>
                            <th scope="col">Việc</th>
                            @foreach ($goi as $g)
                                <th scope="col">{{ $g['ten'] }}</th>
                            @endforeach
                        </tr>
                    </thead>
                    <tbody>
                        @foreach ($soSanh as $s)
                            <tr>
                                <th scope="row">{{ $s['ten'] }}</th>
                                @foreach ($s['co'] as $c)
                                    <td>@if ($c)<x-x365.icon ten="check" /><span class="t365__an">Có</span>@else<x-x365.icon ten="minus" /><span class="t365__an">Không</span>@endif</td>
                                @endforeach
                            </tr>
                        @endforeach
                    </tbody>
                </table>
            </div>
        </details>
    </section>
</div>
