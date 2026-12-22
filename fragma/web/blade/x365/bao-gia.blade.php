{{-- Form nhận báo giá. `action` là địa chỉ nhận POST: ten, sdt, xe, nhuCau, ghiChu. Trả mã 2xx là đã nhận, mã khác thì khách thấy "Chưa gửi được".
     Máy chủ vẫn phải kiểm lại dữ liệu. Tắt JavaScript thì form gửi như thường và hiện lỗi của Laravel. Bỏ trống `action` là chạy thử, không gửi đi đâu. --}}
@props(['tieuDe' => 'Nhận báo giá theo xe', 'loiMoi' => 'Điền thông tin xe, nhân viên gọi lại báo giá.', 'dienThoai', 'nhuCau' => [], 'action' => '', 'id' => 'x365-' . \Illuminate\Support\Str::random(6)])
@php
    $dsLoi = $errors ?? null;
    $loi = function ($o) use ($dsLoi) { return $dsLoi ? $dsLoi->first($o) : ''; };
@endphp
<div {{ $attributes->merge(['class' => 't365-bao-gia']) }}>
    <section>
        <header>
            <h2>{{ $tieuDe }}</h2>
            <p>{{ $loiMoi }}</p>
            <p class="t365__gap">Cần gấp, gọi <a class="t365__goi" href="tel:{{ $dienThoai }}"><x-x365.icon ten="phone" /><x-x365.so-dep :so="$dienThoai" /></a></p>
        </header>
        <form novalidate method="post" @if ($action) action="{{ $action }}" @endif>
            @if ($action)
                @csrf
            @endif
            @foreach ([['t', 'ten', 'Họ tên', 'text', 'name'], ['s', 'sdt', 'Số điện thoại', 'tel', 'tel']] as [$k, $o, $nhan, $kieu, $tuDien])
                <div class="t365__truong">
                    <label for="{{ $id . $k }}">{{ $nhan }} <i aria-hidden="true">*</i></label>
                    <input id="{{ $id . $k }}" class="t365__o" name="{{ $o }}" @if ($kieu !== 'text') type="{{ $kieu }}" @endif autocomplete="{{ $tuDien }}" required aria-invalid="{{ $loi($o) ? 'true' : 'false' }}" @if ($loi($o)) aria-describedby="{{ $id . $k }}l" @endif @if (old($o)) value="{{ old($o) }}" @endif>
                    @if ($loi($o))
                        <p class="t365__loi" id="{{ $id . $k }}l">{{ $loi($o) }}</p>
                    @endif
                </div>
            @endforeach
            <div class="t365__truong t365__rong">
                <label for="{{ $id }}x">Dòng xe, đời xe</label>
                <input id="{{ $id }}x" class="t365__o" name="xe" placeholder="Ví dụ: Mazda CX-5 2025" @if (old('xe')) value="{{ old('xe') }}" @endif>
            </div>
            @if ($nhuCau)
                <fieldset class="t365__rong t365__nhu-cau">
                    <legend class="t365__nhan">Bạn cần làm gì?</legend>
                    <div>
                        @foreach ($nhuCau as $n)
                            <label><input type="radio" name="nhuCau" value="{{ $n }}" @if (old('nhuCau', $nhuCau[0]) === $n) checked @endif>{{ $n }}</label>
                        @endforeach
                    </div>
                </fieldset>
            @endif
            <div class="t365__truong t365__rong t365__ghi-chu">
                <label for="{{ $id }}g">Ghi chú</label>
                <textarea id="{{ $id }}g" class="t365__o" name="ghiChu" rows="2" maxlength="500">{{ old('ghiChu') }}</textarea>
            </div>
            <button type="submit" class="t365__nut t365__rong" data-kieu="chinh" aria-disabled="false">Nhận báo giá</button>
        </form>
    </section>
</div>
