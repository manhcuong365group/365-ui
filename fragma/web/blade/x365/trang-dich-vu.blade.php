{{-- Trang một dịch vụ. gom: mảng câu. coXe: tên các cỡ xe. gia: goi, gia (mảng theo coXe). buoc: ten, chu. truocSau: src, alt, nhan.
     Dựng theo Meraki UI, commit fe0472efe9: https://github.com/merakiuilabs/merakiui (MIT, Copyright (c) 2021 Khatab Wedaa). --}}
@props(['tieuDe', 'gioiThieu' => '', 'anh', 'cap' => [], 'gom' => [], 'coXe' => [], 'gia' => [], 'buoc' => [], 'truocSau' => [], 'sanPham' => [], 'cau' => [], 'dienThoai', 'zalo'])
<div {{ $attributes->merge(['class' => 't365-dich-vu']) }}>
    <div class="t365__rong">
        <x-x365.chung-bac :cap="$cap" />
        <header>
            <div>
                <h1>{{ $tieuDe }}</h1>
                <p>{{ $gioiThieu }}</p>
                <x-x365.chung-nut-goi :dien-thoai="$dienThoai" :zalo="$zalo" />
            </div>
            <img src="{{ $anh['src'] }}" alt="{{ $anh['alt'] }}" width="800" height="533">
        </header>
        <div class="t365__hai">
            <section>
                <div class="t365__dau-khoi"><h2><x-x365.icon ten="list-checks" />Gồm những gì</h2></div>
                <ul class="t365__gom">
                    @foreach ($gom as $g)
                        <li><x-x365.icon ten="check" />{{ $g }}</li>
                    @endforeach
                </ul>
            </section>
            <section>
                <div class="t365__dau-khoi"><h2><x-x365.icon ten="receipt-text" />Giá theo cỡ xe</h2></div>
                <div class="t365__bang" tabindex="0" role="region" aria-label="Bảng giá theo cỡ xe">
                    <table>
                        <thead>
                            <tr>
                                <th scope="col">Gói</th>
                                @foreach ($coXe as $c)
                                    <th scope="col">{{ $c }}</th>
                                @endforeach
                            </tr>
                        </thead>
                        <tbody>
                            @foreach ($gia as $g)
                                <tr>
                                    <th scope="row">{{ $g['goi'] }}</th>
                                    @foreach ($g['gia'] as $n)
                                        <td>{{ number_format($n, 0, ',', '.') }} đ</td>
                                    @endforeach
                                </tr>
                            @endforeach
                        </tbody>
                    </table>
                </div>
            </section>
        </div>
        <section class="t365__khoi">
            <div class="t365__dau-khoi"><h2><x-x365.icon ten="calendar-check" />Bốn bước</h2></div>
            <ol class="t365__luoi t365__buoc">
                @foreach ($buoc as $b)
                    <li><b aria-hidden="true">{{ $loop->iteration }}</b><h3>{{ $b['ten'] }}</h3><p class="t365__phu">{{ $b['chu'] }}</p></li>
                @endforeach
            </ol>
        </section>
        <section class="t365__khoi">
            <div class="t365__dau-khoi"><h2><x-x365.icon ten="images" />Trước và sau</h2></div>
            <div class="t365__cap-anh">
                @foreach ($truocSau as $a)
                    <figure><img src="{{ $a['src'] }}" alt="{{ $a['alt'] }}" width="640" height="360" loading="lazy"><figcaption>{{ $a['nhan'] }}</figcaption></figure>
                @endforeach
            </div>
        </section>
        <section class="t365__khoi">
            <div class="t365__dau-khoi"><h2><x-x365.icon ten="shopping-bag" />Hay lắp cùng lúc</h2></div>
            <div class="t365__luoi">
                @foreach ($sanPham as $s)
                    <x-x365.chung-the :sp="$s" />
                @endforeach
            </div>
        </section>
        <section class="t365__khoi">
            <div class="t365__dau-khoi"><h2><x-x365.icon ten="circle-help" />Câu hỏi thường gặp</h2></div>
            <x-x365.chung-hoi :cau="$cau" />
        </section>
    </div>
</div>
