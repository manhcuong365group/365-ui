{{-- Hình nền hoa mai hoặc hoa đào. hoa: mai, dao. Nội dung của trang đặt vào giữa thẻ. Hình và phông nằm trong public/tet, chép kèm. --}}
@props(['hoa' => 'mai', 'tieuDe', 'loiMoi' => ''])
<div {{ $attributes->merge(['class' => 't365-tet-nen']) }} data-hoa="{{ $hoa }}">
    <div class="t365__lop" aria-hidden="true"><i class="t365__xa"></i><i class="t365__gan"></i><i class="t365__truoc"></i></div>
    <div class="t365__roi" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></div>
    <div class="t365__trong">
        <h2>{{ $tieuDe }}</h2>
        <p>{{ $loiMoi }}</p>
        {{ $slot }}
        <div class="t365__doi" role="group" aria-label="Loại hoa">
            <button type="button" aria-pressed="{{ $hoa === 'mai' ? 'true' : 'false' }}"><img src="/tet/bong-mai.svg" alt="" width="96" height="96">Hoa mai</button>
            <button type="button" aria-pressed="{{ $hoa === 'dao' ? 'true' : 'false' }}"><img src="/tet/bong-dao.svg" alt="" width="96" height="96">Hoa đào</button>
        </div>
    </div>
</div>
