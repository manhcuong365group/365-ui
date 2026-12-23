{{-- Thiệp chúc Tết: gõ tên khách, chép lời chúc để dán vào Zalo. Hình và phông nằm trong public/tet, chép kèm. --}}
@props(['khach' => '', 'loiChuc', 'kyTen'])
<div {{ $attributes->merge(['class' => 't365-tet-thiep']) }}>
    <div class="t365__ban">
        <div class="t365__bia">
            <img class="t365__hinh t365__canh" src="/tet/canh-mai.svg" alt="" width="900" height="680">
            <img class="t365__hinh t365__de" src="/tet/de.svg" alt="" width="460" height="420">
            <strong>Chúc mừng năm mới</strong>
            <span>Đinh Mùi 2027</span>
        </div>
        <div class="t365__loi">
            <h2>Kính gửi <b>{{ $khach }}</b>,</h2>
            <p>{{ $loiChuc }}</p>
            <p class="t365__ky">{{ $kyTen }}</p>
            <img class="t365__hinh t365__hoa" src="/tet/canh-dao.svg" alt="" width="900" height="680">
        </div>
    </div>
    <div class="t365__viet">
        <label>Tên khách trên thiệp<input value="{{ $khach }}" maxlength="40" autocomplete="off"></label>
        <button type="button"><x-x365.icon ten="copy" />Chép lời chúc</button>
        <p role="status"></p>
    </div>
</div>
