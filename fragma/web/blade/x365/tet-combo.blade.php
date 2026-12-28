{{-- Combo chăm xe về quê. chang: ten, km, viec (số thứ tự việc, từ 0); viec: ten, moTa, gia (đồng). chon: chặng chọn sẵn. Hình và phông nằm trong public/tet, chép kèm. --}}
@props(['tieuDe', 'loiMoi' => '', 'ghiChu' => '', 'chang' => [], 'viec' => [], 'chon' => 1, 'dienThoai', 'zalo'])
@php
    $lam = $chang[$chon]['viec'];
    $tong = array_sum(array_map(fn ($i) => $viec[$i]['gia'], $lam));
    $tien = fn ($n) => number_format($n, 0, ',', '.') . ' đ';
@endphp
<div {{ $attributes->merge(['class' => 't365-tet-combo']) }}>
    <header>
        <img class="t365__hinh t365__lang" src="/tet/lang-que.svg" alt="" width="1600" height="480">
        <div class="t365__chu"><h2>{{ $tieuDe }}</h2><p>{{ $loiMoi }}</p></div>
        <div class="t365__duong" role="group" aria-label="Quãng đường về quê">
            @foreach ($chang as $i => $c)
                <button type="button" aria-pressed="{{ $i === $chon ? 'true' : 'false' }}" data-viec="{{ implode(',', $c['viec']) }}"><strong>{{ $c['ten'] }}</strong><span>{{ $c['km'] }}</span></button>
            @endforeach
        </div>
    </header>
    <section>
        <ul>
            @foreach ($viec as $i => $v)
                <li>
                    <label>
                        <input type="checkbox" data-gia="{{ $v['gia'] }}" @checked(in_array($i, $lam))>
                        <span><b>{{ $v['ten'] }}</b>{{ $v['moTa'] }}</span>
                        <em>{{ $tien($v['gia']) }}</em>
                    </label>
                </li>
            @endforeach
        </ul>
        <div class="t365__phieu">
            <h3><x-x365.icon ten="clipboard-list" />Phiếu chăm xe</h3>
            <p role="status"><span class="t365__so">{{ count($lam) }} việc</span><strong>{{ $tien($tong) }}</strong></p>
            <p class="t365__ghi">{{ $ghiChu }}</p>
            <a class="t365__nut" data-kieu="chinh" href="tel:{{ $dienThoai }}"><x-x365.icon ten="phone" />Gọi <x-x365.so-dep :so="$dienThoai" /></a>
            <a class="t365__nut" href="{{ $zalo }}" target="_blank" rel="noopener noreferrer"><x-x365.icon ten="message-circle" />Nhắn Zalo</a>
        </div>
    </section>
</div>
