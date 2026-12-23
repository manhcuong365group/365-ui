{{-- Banner đón Tết: lời mời, nút gọi, ảnh xe trong khung tranh. Hình và phông nằm trong public/tet, chép kèm. --}}
@props(['tieuDe', 'loiMoi' => '', 'ghiChu' => '', 'anh', 'moTaAnh' => '', 'chuThich' => '', 'dienThoai', 'zalo'])
<div {{ $attributes->merge(['class' => 't365-tet-banner']) }}>
    <img class="t365__hinh t365__lang" src="/tet/lang-que.svg" alt="" width="1600" height="480">
    <section>
        <div class="t365__chu">
            <h2>{{ $tieuDe }}</h2>
            <p>{{ $loiMoi }}</p>
            <x-x365.chung-nut-goi :dien-thoai="$dienThoai" :zalo="$zalo" />
            <p class="t365__ghi">{{ $ghiChu }}</p>
        </div>
        <figure>
            <img src="{{ $anh }}" alt="{{ $moTaAnh }}" width="800" height="533">
            <figcaption>{{ $chuThich }}</figcaption>
        </figure>
    </section>
    <img class="t365__hinh t365__de" src="/tet/de.svg" alt="" width="460" height="420">
    <img class="t365__hinh t365__canh" src="/tet/canh-mai.svg" alt="" width="900" height="680">
    <div class="t365__roi" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></div>
</div>
