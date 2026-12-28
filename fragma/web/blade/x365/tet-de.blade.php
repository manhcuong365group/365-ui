{{-- Dê Đinh Mùi SVG: chớp mắt, vẫy tai, gật đầu, ngoáy đuôi. Thêm :gon="true" để chỉ lấy con dê, rộng theo khung chứa. Hình và phông nằm trong public/tet, chép kèm. --}}
@props(['gon' => false, 'tieuDe' => '', 'loiMoi' => ''])
<div {{ $attributes->merge(['class' => 't365-tet-de']) }} @if ($gon) data-gon="true" @endif>
    <section>
        @unless ($gon)
            <div class="t365__chu"><h2>{{ $tieuDe }}</h2><p>{{ $loiMoi }}</p></div>
        @endunless
        <div class="t365__con">
            <svg viewBox="0 0 360 400" role="img" aria-label="Dê con đeo yếm đỏ, tai cài hoa mai">
            <ellipse cx="180" cy="386" rx="118" ry="11" fill="#2a1712" opacity=".22" />
            <g stroke="#2a1712" stroke-width="6" stroke-linejoin="round" stroke-linecap="round" fill="#fbeecb">
            <path class="t365__duoi" d="M264 268Q296 232 312 250Q322 268 304 280Q286 292 262 292Z" fill="#f2b632" />
            <path d="M108 316L112 380H138L140 322ZM252 316L248 380H222L220 322Z" fill="#dfa94a" />
            <path d="M180 212C240 204 290 232 288 288C290 338 246 354 180 354C114 354 70 338 72 288C70 232 120 204 180 212Z" />
            <path d="M140 326L144 382H172L172 336ZM220 326L216 382H188L188 336Z" />
            <path d="M112 368H138V382H113ZM248 368H222V382H247ZM143 366H172V382H144ZM217 366H188V382H216Z" fill="#2a1712" />
            </g>
            <path d="M112 296a16 16 0 1 1-14-22a27 27 0 0 1 27 27a37 37 0 0 1-22 32M248 296a16 16 0 1 0 14-22a27 27 0 0 0-27 27a37 37 0 0 0 22 32" fill="none" stroke="#b3141c" stroke-width="5" stroke-linecap="round" />
            <path d="M128 232Q180 266 232 232L240 270Q212 326 180 330Q148 326 120 270Z" fill="#c81e1e" stroke="#2a1712" stroke-width="6" stroke-linejoin="round" />
            <path d="M134 272Q154 312 180 316Q206 312 226 272" fill="none" stroke="#f7c948" stroke-width="4" stroke-linecap="round" stroke-dasharray="1 9" />
            <g class="t365__dau" stroke="#2a1712" stroke-width="6" stroke-linejoin="round" stroke-linecap="round">
            <path d="M150 88C146 42 112 14 70 22C96 36 104 64 116 104Z" fill="#c9822b" />
            <path d="M210 88C214 42 248 14 290 22C264 36 256 64 244 104Z" fill="#c9822b" />
            <path d="M106 50L128 40M112 70L140 58M118 90L148 76M254 50L232 40M248 70L220 58M242 90L212 76" fill="none" stroke-width="4" />
            <g class="t365__tai">
            <path d="M112 122C80 96 40 98 20 124C38 152 80 158 112 144Z" fill="#fbeecb" />
            <path d="M100 128C78 114 54 114 40 125C56 138 80 142 100 137Z" fill="#f0a08a" stroke="none" />
            </g>
            <g class="t365__tai t365__ben">
            <path d="M248 122C280 96 320 98 340 124C322 152 280 158 248 144Z" fill="#fbeecb" />
            <path d="M260 128C282 114 306 114 320 125C304 138 280 142 260 137Z" fill="#f0a08a" stroke="none" />
            </g>
            <path d="M160 236Q162 268 182 288Q194 266 200 236Z" fill="#f2b632" />
            <path d="M180 66C230 66 260 96 256 138C253 172 234 184 228 206C221 236 202 246 180 246C158 246 139 236 132 206C126 184 107 172 104 138C100 96 130 66 180 66Z" fill="#fbeecb" />
            <path d="M146 78Q156 112 170 94Q178 118 190 94Q206 112 214 78Q180 56 146 78Z" fill="#f2b632" />
            <g stroke="none">
            <ellipse cx="180" cy="208" rx="36" ry="28" fill="#fffaf0" />
            <circle cx="128" cy="174" r="12" fill="#ef8d7a" opacity=".6" />
            <circle cx="232" cy="174" r="12" fill="#ef8d7a" opacity=".6" />
            <path d="M166 192Q180 184 194 192Q190 206 180 208Q170 206 166 192Z" fill="#2a1712" />
            </g>
            <path d="M180 208V216Q170 228 158 219M180 216Q190 228 202 219" fill="none" stroke-width="4.5" />
            <g class="t365__mat" stroke="none">
            <ellipse cx="146" cy="146" rx="12" ry="14" fill="#2a1712" />
            <ellipse cx="214" cy="146" rx="12" ry="14" fill="#2a1712" />
            <circle cx="150" cy="141" r="4.5" fill="#fff" />
            <circle cx="218" cy="141" r="4.5" fill="#fff" />
            </g>
            <g transform="translate(246 92)" stroke-width="2" stroke="#b86a12">
            <path transform="rotate(0)" d="M0 -2C-14 -9 -14 -26 0 -28C14 -26 14 -9 0 -2Z" fill="#ffcf3a" />
            <path transform="rotate(72)" d="M0 -2C-14 -9 -14 -26 0 -28C14 -26 14 -9 0 -2Z" fill="#ffcf3a" />
            <path transform="rotate(144)" d="M0 -2C-14 -9 -14 -26 0 -28C14 -26 14 -9 0 -2Z" fill="#ffcf3a" />
            <path transform="rotate(216)" d="M0 -2C-14 -9 -14 -26 0 -28C14 -26 14 -9 0 -2Z" fill="#ffcf3a" />
            <path transform="rotate(288)" d="M0 -2C-14 -9 -14 -26 0 -28C14 -26 14 -9 0 -2Z" fill="#ffcf3a" />
            <circle r="5" fill="#c2410c" />
            </g>
            </g>
            <circle cx="180" cy="300" r="15" fill="#f7c948" stroke="#2a1712" stroke-width="5" />
            <path d="M180 302V311M171 298H189" stroke="#2a1712" stroke-width="4" stroke-linecap="round" />
            </svg>
        </div>
    </section>
    <button type="button" class="t365__tat"><span class="t365__dang"><x-x365.icon ten="pause" />Cho dê đứng yên</span><span class="t365__bat"><x-x365.icon ten="play" />Cho dê cử động</span></button>
</div>
