{{-- Lì xì bấm mở. loc: tieuDe, noiDung. Mỗi lần mở là một nội dung kế tiếp. Hình và phông nằm trong public/tet, chép kèm. --}}
@props(['tieuDe', 'loiMoi' => '', 'loc' => []])
<div {{ $attributes->merge(['class' => 't365-tet-li-xi']) }}>
    <img class="t365__hinh t365__canh" src="/tet/canh-dao.svg" alt="" width="900" height="680">
    <img class="t365__hinh t365__canh t365__trai" src="/tet/canh-mai.svg" alt="" width="900" height="680">
    <img class="t365__hinh t365__phao t365__lac" src="/tet/day-phao.svg" alt="" width="120" height="500">
    <img class="t365__hinh t365__phao t365__lac" src="/tet/day-phao.svg" alt="" width="120" height="500">
    <div class="t365__dau"><h2>{{ $tieuDe }}</h2><p>{{ $loiMoi }}</p></div>
    <div class="t365__bao">
        <div class="t365__thiep" role="status">
            @foreach ($loc as $l)
                <div hidden><img src="/tet/bong-mai.svg" alt="" width="96" height="96"><h3>{{ $l['tieuDe'] }}</h3><p>{{ $l['noiDung'] }}</p></div>
            @endforeach
        </div>
        <button type="button" aria-expanded="false"><img src="/tet/de.svg" alt="" width="460" height="420"><span class="t365__ten">Mở lì xì</span></button>
        <span class="t365__nap"></span>
        <div class="t365__no" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
    </div>
    <img class="t365__hinh t365__them" src="/tet/li-xi.svg" alt="" width="200" height="270">
    <img class="t365__hinh t365__them" src="/tet/li-xi.svg" alt="" width="200" height="270">
    <img class="t365__hinh t365__banh" src="/tet/banh-chung.svg" alt="" width="420" height="330">
</div>
