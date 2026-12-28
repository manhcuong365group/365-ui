{{-- Lịch làm việc Tết theo chi nhánh. ngay: am, thu, duong; noi: ten, diaChi, chiDuong, gio (mỗi ngày một ô, để trống là nghỉ), dienThoai (không có thì gọi số chung). Hình và phông nằm trong public/tet, chép kèm. --}}
@props(['tieuDe', 'ghiChu' => '', 'chon' => 0, 'ngay' => [], 'noi' => [], 'dienThoai'])
<div {{ $attributes->merge(['class' => 't365-tet-lich-chi-nhanh']) }}>
    <section>
        <h2>{{ $tieuDe }}</h2>
        <div class="t365__ngay" role="group" aria-label="Chọn ngày">
            @foreach ($ngay as $i => $n)
                <button type="button" aria-pressed="{{ $i === $chon ? 'true' : 'false' }}"><strong>{{ $n['am'] }}</strong><span>{{ $n['thu'] }}</span><span>{{ $n['duong'] }}</span></button>
            @endforeach
        </div>
        <ul>
            @foreach ($noi as $c)
                <li>
                    <div class="t365__ten"><h3>{{ $c['ten'] }}</h3><p><x-x365.icon ten="map-pin" />{{ $c['diaChi'] }}</p></div>
                    <div class="t365__gio">
                        @foreach ($c['gio'] as $i => $g)
                            <b @unless ($g) data-nghi="true" @endunless @if ($i !== $chon) hidden @endif><x-x365.icon ten="clock" />{{ $g ?: 'Nghỉ Tết' }}</b>
                        @endforeach
                    </div>
                    <div class="t365__tuan" aria-hidden="true">
                        @foreach ($c['gio'] as $i => $g)
                            <i @if ($g) data-mo="true" @endif @if ($i === $chon) data-chon="true" @endif></i>
                        @endforeach
                    </div>
                    <div class="t365__viec">
                        <a href="tel:{{ $c['dienThoai'] ?? $dienThoai }}"><x-x365.icon ten="phone" />Gọi</a>
                        <a href="{{ $c['chiDuong'] }}"><x-x365.icon ten="navigation" />Chỉ đường</a>
                    </div>
                </li>
            @endforeach
        </ul>
        <p class="t365__ghi"><i data-mo=""></i>Mở cửa<i></i>Nghỉ<span>{{ $ghiChu }}</span></p>
    </section>
    <img class="t365__hinh t365__canh" src="/tet/canh-dao.svg" alt="" width="900" height="680">
</div>
