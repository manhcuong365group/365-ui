{{-- Trang bài viết. muc: id, ten, doan (mảng đoạn văn). ngay dạng 2026-12-22. anh: src, alt. khac: ten, href, anh.
     Dựng theo Meraki UI, commit fe0472efe9: https://github.com/merakiuilabs/merakiui (MIT, Copyright (c) 2021 Khatab Wedaa). --}}
@props(['tieuDe', 'moDau' => '', 'nguoiViet', 'ngay', 'anh', 'cap' => [], 'muc' => [], 'sanPham' => [], 'khac' => [], 'xemBai' => '/bai-viet', 'dienThoai', 'zalo'])
<div {{ $attributes->merge(['class' => 't365-bai']) }}>
    <div class="t365__rong">
        <x-x365.chung-bac :cap="$cap" />
        <div class="t365__cot">
            <article class="t365__than">
                <h1>{{ $tieuDe }}</h1>
                <p class="t365__phu">{{ $nguoiViet }}, <time datetime="{{ $ngay }}">{{ date('d/m/Y', strtotime($ngay)) }}</time></p>
                <p class="t365__mo-dau">{{ $moDau }}</p>
                <img src="{{ $anh['src'] }}" alt="{{ $anh['alt'] }}" width="1104" height="600">
                @foreach ($muc as $m)
                    <section id="{{ $m['id'] }}">
                        <h2>{{ $m['ten'] }}</h2>
                        @foreach ($m['doan'] as $d)
                            <p>{{ $d }}</p>
                        @endforeach
                    </section>
                @endforeach
                <div class="t365__hoi-them">
                    <h2>Cần hỏi cho xe của bạn?</h2>
                    <p>Cho biết dòng xe và đời xe, nhân viên trả lời đúng loại xe đó.</p>
                    <x-x365.chung-nut-goi :dien-thoai="$dienThoai" :zalo="$zalo" />
                </div>
            </article>
            <aside>
                <nav aria-label="Mục lục">
                    <h2><x-x365.icon ten="list" />Trong bài</h2>
                    <ol>
                        @foreach ($muc as $m)
                            <li><a href="#{{ $m['id'] }}">{{ $m['ten'] }}</a></li>
                        @endforeach
                    </ol>
                </nav>
                <section>
                    <h2><x-x365.icon ten="shopping-bag" />Nhắc trong bài</h2>
                    <div class="t365__luoi">
                        @foreach ($sanPham as $s)
                            <x-x365.chung-the :sp="$s" />
                        @endforeach
                    </div>
                </section>
            </aside>
        </div>
        <section class="t365__khoi">
            <div class="t365__dau-khoi"><h2><x-x365.icon ten="newspaper" />Đọc thêm</h2><a href="{{ $xemBai }}">Xem tất cả<x-x365.icon ten="arrow-right" /></a></div>
            <ul class="t365__khac">
                @foreach ($khac as $b)
                    <li><img src="{{ $b['anh'] }}" alt="" width="828" height="466" loading="lazy"><h3><a href="{{ $b['href'] }}">{{ $b['ten'] }}</a></h3></li>
                @endforeach
            </ul>
        </section>
    </div>
</div>
