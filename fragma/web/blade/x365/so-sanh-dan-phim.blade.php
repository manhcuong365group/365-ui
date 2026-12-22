{{-- So sánh dán phim: hai ảnh cùng xe, cùng góc chụp. truoc và sau: src, alt.
     Dựng từ IrisCompare của Fragma UI, commit 07b1b1a: https://github.com/minh-kendo25/Fragma-UI (MIT). --}}
@props(['truoc', 'sau', 'nhanTruoc' => 'Chưa dán', 'nhanSau' => 'Đã dán phim'])
<div {{ $attributes->merge(['class' => 't365-so-sanh']) }}>
    <section>
        <img src="{{ $sau['src'] }}" alt="{{ $sau['alt'] }}" draggable="false">
        <img src="{{ $truoc['src'] }}" alt="{{ $truoc['alt'] }}" draggable="false" style="clip-path:inset(0 50% 0 0)">
        <span class="t365__nhan">{{ $nhanTruoc }}</span>
        <span class="t365__nhan t365__phai">{{ $nhanSau }}</span>
        <input type="range" min="0" max="100" value="50" aria-label="Vạch so sánh trước và sau" aria-valuetext="{{ $nhanTruoc }} 50%, {{ $nhanSau }} 50%">
        <div class="t365__vach" style="left:50%" aria-hidden="true"><i><x-x365.icon ten="chevrons-left-right" /></i></div>
        <button type="button" aria-label="Đảo hai bên" aria-pressed="false"><x-x365.icon ten="arrow-left-right" /></button>
    </section>
</div>
