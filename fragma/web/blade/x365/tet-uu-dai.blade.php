{{-- Trang ưu đãi Tết. mon: ten, nhom, anh, uuDai, gia, link; moc: ngay, am, viec. Ưu đãi, giá, mốc ngày phải là chương trình thật. Hình và phông nằm trong public/tet, chép kèm. --}}
@props(['veTrai', 'vePhai', 'tieuDe', 'loiMoi' => '', 'anh', 'moTaAnh' => '', 'ghiChu' => '', 'mon' => [], 'moc' => [], 'dieuKien' => [], 'dienThoai', 'zalo'])
<div {{ $attributes->merge(['class' => 't365-tet-uu-dai']) }}>
    <header>
        <p class="t365__doi">@foreach (explode(' ', $veTrai) as $t)<span>{{ $t }} </span>@endforeach</p>
        <div class="t365__giua">
            <h2>{{ $tieuDe }}</h2>
            <p>{{ $loiMoi }}</p>
            <x-x365.chung-nut-goi :dien-thoai="$dienThoai" :zalo="$zalo" />
            <img src="{{ $anh }}" alt="{{ $moTaAnh }}" width="800" height="533">
        </div>
        <p class="t365__doi">@foreach (explode(' ', $vePhai) as $t)<span>{{ $t }} </span>@endforeach</p>
    </header>
    <section>
        <div class="t365__hang">
            <h2><x-x365.icon ten="tag" />Chọn món cần làm</h2>
            <div class="t365__chon" role="group" aria-label="Nhóm món">
                @foreach (['Tất cả', ...array_unique(array_column($mon, 'nhom'))] as $n)
                    <button type="button" aria-pressed="{{ $loop->first ? 'true' : 'false' }}">{{ $n }}</button>
                @endforeach
            </div>
        </div>
        <p class="t365__ghi">{{ $ghiChu }}</p>
        <div class="t365__luoi">
            @foreach ($mon as $m)
                <article data-nhom="{{ $m['nhom'] }}">
                    <img src="{{ $m['anh'] }}" alt="" width="480" height="480">
                    <h3><a href="{{ $m['link'] }}">{{ $m['ten'] }}</a></h3>
                    <p class="t365__uu">{{ $m['uuDai'] }}</p>
                    <p class="t365__gia">{{ $m['gia'] }}<x-x365.icon ten="arrow-right" /></p>
                </article>
            @endforeach
        </div>
    </section>
    <section class="t365__lich">
        <div>
            <h2><x-x365.icon ten="calendar-check" />Mốc trước Tết</h2>
            <ol>
                @foreach ($moc as $m)
                    <li><strong>{{ $m['ngay'] }}</strong><span>{{ $m['am'] }}</span><b>{{ $m['viec'] }}</b></li>
                @endforeach
            </ol>
        </div>
        <div>
            <h2><x-x365.icon ten="shield-check" />Điều kiện</h2>
            <ul>
                @foreach ($dieuKien as $d)
                    <li>{{ $d }}</li>
                @endforeach
            </ul>
        </div>
    </section>
    <footer>
        <img class="t365__hinh t365__lang" src="/tet/lang-que.svg" alt="" width="1600" height="480">
        <img class="t365__de" src="/tet/de.svg" alt="" width="460" height="420">
        <div>
            <h2><x-x365.icon ten="car" />Chưa biết xe cần gì?</h2>
            <p>Gửi đời xe và ngày về quê, nhân viên báo món nên làm trước.</p>
            <x-x365.chung-nut-goi :dien-thoai="$dienThoai" :zalo="$zalo" />
        </div>
    </footer>
</div>
