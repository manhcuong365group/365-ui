{{-- Dải thông báo lịch nghỉ Tết. lich: thu, duong, am, nghi (true là ngày nghỉ). Hình và phông nằm trong public/tet, chép kèm. --}}
@props(['tieuDe', 'noiDung' => '', 'ghiChu' => '', 'moSan' => true, 'lich' => []])
<div {{ $attributes->merge(['class' => 't365-tet-thong-bao']) }}>
    <details @if ($moSan) open @endif>
        <summary>
            <img src="/tet/de.svg" alt="" width="460" height="420">
            <span class="t365__tin"><b>{{ $tieuDe }}</b><span>{{ $noiDung }}</span></span>
            <span class="t365__mo">Xem từng ngày</span>
        </summary>
        <div class="t365__treo">
            <ol>
                @foreach ($lich as $n)
                    <li @if (!empty($n['nghi'])) data-nghi="true" @endif><span>{{ $n['thu'] }}</span><strong>{{ $n['duong'] }}</strong><span>{{ $n['am'] }}</span><em>{{ !empty($n['nghi']) ? 'Nghỉ' : 'Mở cửa' }}</em></li>
                @endforeach
            </ol>
            <p>{{ $ghiChu }}</p>
            <img class="t365__hinh t365__canh" src="/tet/canh-dao.svg" alt="" width="900" height="680">
        </div>
    </details>
</div>
