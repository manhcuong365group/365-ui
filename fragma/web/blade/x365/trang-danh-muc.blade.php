{{-- Trang danh mục có lọc. sanPham: ten, href, anh, gia, hang. khoangGia: ten, tu, den (đồng).
     Bỏ trống action: lọc ngay trên các món đang có trong trang. Có action: đổi bộ lọc là gửi GET hang[], gia, xep, máy chủ tự lọc; truyền thêm tong và cacHang.
     Dựng theo Bagisto, commit fbb3bae4f2: https://github.com/bagisto/bagisto (MIT, Copyright 2010-2025, Webkul Software). --}}
@props(['tieuDe', 'gioiThieu' => '', 'cap' => [], 'sanPham' => [], 'khoangGia' => [], 'action' => '', 'tong' => null, 'cacHang' => null])
@php
    $dem = array_count_values(array_filter(array_column($sanPham, 'hang')));
    $cacHang = $cacHang ?? $dem;
    $dangHang = (array) request()->input('hang', []);
    $dangGia = (int) request()->input('gia', 0);
    $dangXep = request()->input('xep', '');
@endphp
<div {{ $attributes->merge(['class' => 't365-danh-muc']) }}>
    <div class="t365__rong">
        <x-x365.chung-bac :cap="$cap" />
        <h1>{{ $tieuDe }}</h1>
        <p class="t365__phu">{{ $gioiThieu }}</p>
        <form @if ($action) action="{{ $action }}" @endif>
            <div class="t365__cong-cu">
                <button type="button" class="t365__nut t365__mo" aria-expanded="false"><x-x365.icon ten="sliders-horizontal" />Bộ lọc</button>
                <p role="status">{{ $tong ?? count($sanPham) }} sản phẩm</p>
                <label>
                    <span>Sắp xếp</span>
                    <select name="xep">
                        @foreach (['' => 'Mặc định', 'tang' => 'Giá thấp trước', 'giam' => 'Giá cao trước'] as $k => $n)
                            <option value="{{ $k }}" @if ($dangXep && $dangXep === $k) selected @endif>{{ $n }}</option>
                        @endforeach
                    </select>
                </label>
            </div>
            <div class="t365__cot">
                <aside aria-label="Bộ lọc" data-mo="false">
                    <fieldset>
                        <legend>Hãng</legend>
                        @foreach ($cacHang as $h => $so)
                            <label><input type="checkbox" name="hang[]" value="{{ $h }}" @if (in_array((string) $h, $dangHang, true)) checked @endif>{{ $h }}<small>{{ $so }}</small></label>
                        @endforeach
                    </fieldset>
                    <fieldset>
                        <legend>Khoảng giá</legend>
                        @foreach ($khoangGia as $i => $g)
                            <label><input type="radio" name="gia" value="{{ $i }}" data-gia="{{ $g['tu'] }},{{ $g['den'] }}" @if ($i === $dangGia) checked @endif>{{ $g['ten'] }}</label>
                        @endforeach
                    </fieldset>
                    <button type="button" class="t365__nut t365__bo"><x-x365.icon ten="x" />Bỏ lọc</button>
                </aside>
                <div>
                    <div class="t365__luoi" @if (!$sanPham) hidden @endif>
                        @foreach ($sanPham as $s)
                            <x-x365.chung-the :sp="$s" :data-hang="$s['hang'] ?? ''" :data-gia="$s['gia'] ?? 0" />
                        @endforeach
                    </div>
                    <div class="t365__het" @if ($sanPham) hidden @endif>
                        <h2>Không có món nào khớp</h2>
                        <p class="t365__phu">Bỏ bớt một điều kiện lọc, hoặc gọi cửa hàng để hỏi món khác.</p>
                        <button type="button" class="t365__nut t365__bo">Bỏ lọc</button>
                    </div>
                </div>
            </div>
            @if ($action)
                <noscript><button type="submit" class="t365__nut">Lọc</button></noscript>
            @endif
        </form>
    </div>
</div>
