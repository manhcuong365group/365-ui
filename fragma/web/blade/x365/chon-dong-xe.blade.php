{{-- Chọn món theo xe. xe: ten, dong (mảng ten, nam). anh: src, alt (bỏ trống thì form nằm một hàng). action là trang kết quả, nhận GET hang, dong, nam. Bỏ trống action là chạy thử.
     Dựng theo Bagisto, commit fbb3bae4f2: https://github.com/bagisto/bagisto (MIT, Copyright 2010-2025, Webkul Software). --}}
@props(['tieuDe' => 'Tìm món hợp xe của bạn', 'moTa' => 'Chọn đủ ba ô để xem đúng loại cho đời xe.', 'xe' => [], 'anh' => null, 'action' => ''])
<div {{ $attributes->merge(['class' => 't365-chon-xe']) }} data-xe="{{ json_encode($xe, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES) }}">
    <section class="t365__rong">
        <div class="t365__chu"><h2><x-x365.icon ten="car" />{{ $tieuDe }}</h2><p>{{ $moTa }}</p></div>
        <form @if ($action) action="{{ $action }}" @endif>
            <label>
                <span>Hãng xe</span>
                <select name="hang" required>
                    <option value="">Chọn hãng</option>
                    @foreach ($xe as $h)
                        <option>{{ $h['ten'] }}</option>
                    @endforeach
                </select>
            </label>
            <label>
                <span>Dòng xe</span>
                <select name="dong" required disabled><option value="">Chọn dòng</option></select>
            </label>
            <label>
                <span>Năm sản xuất</span>
                <select name="nam" required disabled><option value="">Chọn năm</option></select>
            </label>
            <button type="submit" class="t365__nut" data-kieu="chinh">Xem món hợp xe<x-x365.icon ten="arrow-right" /></button>
            <p role="status"></p>
        </form>
        @if ($anh)
            <img src="{{ $anh['src'] }}" alt="{{ $anh['alt'] }}" width="1000" height="667">
        @endif
    </section>
</div>
