{{-- So sánh gói phim. Mỗi gói: id, ten, hopVoi, nhan, gia (mảng số, cùng thứ tự với nhomXe), dong (mảng chữ).
     Bấm chọn thì trang nhận sự kiện "x365:chon-goi" với chi tiết { id, nhomXe }. --}}
@props(['tieuDe' => '', 'nhomXe' => [], 'goi' => [], 'ghiChu' => ''])
@php
    $xe = min(1, count($nhomXe) - 1);
@endphp
<div {{ $attributes->merge(['class' => 't365-goi']) }}>
    <header>
        <h2>{{ $tieuDe }}</h2>
        <div class="t365__xe" role="group" aria-label="Nhóm xe">
            @foreach ($nhomXe as $i => $x)
                <button type="button" aria-pressed="{{ $i === $xe ? 'true' : 'false' }}">{{ $x }}</button>
            @endforeach
        </div>
    </header>
    <div class="t365__cac-goi">
        @foreach ($goi as $g)
            <article data-nhan="{{ empty($g['nhan']) ? 'false' : 'true' }}" data-id="{{ $g['id'] }}" data-gia="{{ json_encode($g['gia']) }}">
                <h3>{{ $g['ten'] }}</h3>
                <p class="t365__hop-voi">@if (!empty($g['nhan']))<b>{{ $g['nhan'] }}</b>@else{{ $g['hopVoi'] }}@endif</p>
                <p class="t365__gia">{{ !empty($g['gia'][$xe]) ? number_format($g['gia'][$xe], 0, ',', '.') . ' đ' : 'Liên hệ' }}</p>
                <ul>
                    @foreach ($g['dong'] as $d)
                        <li><x-x365.icon ten="check" />{{ $d }}</li>
                    @endforeach
                </ul>
                <button type="button" class="t365__nut" @if (!empty($g['nhan'])) data-kieu="chinh" @endif aria-pressed="false" aria-label="Chọn {{ $g['ten'] }}">Chọn gói này<x-x365.icon ten="arrow-right" /></button>
            </article>
        @endforeach
    </div>
    <p class="t365__ghi-chu">{{ $ghiChu }}</p>
</div>
