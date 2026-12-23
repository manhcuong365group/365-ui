import { MessageCircle, Phone } from "lucide-react"

/** 0365365911 thành 0365 365 911, 19009365 thành 1900 9365. */
const soDep = (s: string) =>
  s.length === 10
    ? s.replace(/(\d{4})(\d{3})(\d{3})/, "$1 $2 $3")
    : s.replace(/^(1[89]00)(\d+)$/, "$1 $2")

export default function GoiZalo({
  tieuDe = "Cần tư vấn cho xe của bạn?",
  loiMoi = "Cho biết dòng xe và đời xe, nhân viên báo giá đúng loại xe đó.",
  dienThoai = "0365365911",
  zalo = "https://zalo.me/0365365911",
  anh = "/anh365/xuong-dan-phim.webp",
}: { tieuDe?: string; loiMoi?: string; dienThoai?: string; zalo?: string; anh?: string } = {}) {
  return (
    <div className="t365-goi-zalo">
      <section>
        <div className="chu">
          <h2>{tieuDe}</h2>
          <p>{loiMoi}</p>
          <div className="nuts">
            <a className="nut" data-kieu="chinh" href={"tel:" + dienThoai}>
              <Phone />
              Gọi {soDep(dienThoai)}
            </a>
            <a className="nut" href={zalo} target="_blank" rel="noopener noreferrer">
              <MessageCircle />
              Nhắn Zalo
            </a>
          </div>
        </div>
        {anh && (
          <img src={anh} alt="Xe trong xưởng dán phim" width={800} height={533} loading="lazy" />
        )}
      </section>
      <style>{`
.t365-goi-zalo {
  --chinh: var(--color-primary,#d0161d);
  --dam: var(--color-primary-hover,#c1141b);
  --nhat: var(--color-primary-soft,#fdf0f0);
  --tren: var(--color-primary-fg,#ffffff);
  --nut: color-mix(in srgb, var(--chinh) 85%, black);
  --chu: var(--color-fg,#14282b);
  --phu: var(--color-fg-muted,#5b6f72);
  --the: var(--color-surface,#ffffff);
  --mo: var(--color-surface-muted,#eaf2f2);
  --vien: var(--color-border,#dfe9ea);
  --vien-o: var(--color-border-strong,#c5d6d8);
  --do: var(--color-danger-hover,#b91c1c);
  container-type: inline-size;
  width: 100%;
  min-height: 100%;
  background: var(--the);
  color: var(--chu);
  font: 400 14px/20px var(--font-inter, "Inter Variable"), Inter, system-ui, sans-serif;
  text-align: left;
  &, & *, & *::before, & *::after { box-sizing: border-box; }
  & h2, & h3, & p, & ul, & dl, & dd, & fieldset { margin: 0; padding: 0; border: 0; color: inherit; font: inherit; letter-spacing: 0; list-style: none; }
  & button, & input, & select, & textarea { margin: 0; color: inherit; font: inherit; }
  & button { padding: 0; border: 0; background: none; cursor: pointer; }
  & a { color: inherit; text-decoration: none; }
  & svg { flex: none; width: 16px; height: 16px; }
  & :focus-visible { outline: 3px solid color-mix(in srgb, var(--dam) 60%, transparent); outline-offset: 1px; }
  display: grid;
  align-items: center;
  padding: 16px;
  & section { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); overflow: hidden; border: 1px solid var(--vien); border-radius: 12px; background: var(--nhat); }
  & .chu { display: grid; align-content: center; padding: 48px 32px; }
  & h2 { font-size: 24px; font-weight: 600; line-height: 32px; text-wrap: balance; }
  & .chu p { margin-top: 8px; color: color-mix(in srgb, var(--chu) 80%, transparent); font-size: 16px; line-height: 24px; text-wrap: pretty; }
  & .nuts { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 24px; }
  & img { display: block; width: 100%; height: 100%; min-height: 0; object-fit: cover; }
  @container (max-width: 640px) {
    section { grid-template-columns: minmax(0, 1fr); }
    .chu { padding: 24px 16px; }
    h2 { font-size: 20px; line-height: 28px; }
    .nuts .nut { flex: 1 1 100%; }
    img { grid-row: 1; height: 180px; }
  }

  & .nut { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 40px; padding: 0 16px; border: 1px solid var(--vien-o); border-radius: 12px; background: var(--the); box-shadow: 0 1px 2px #1018280d; font-weight: 600; white-space: nowrap; transition: background-color .15s, border-color .15s; }
  & .nut:hover { background: var(--mo); }
  & .nut[data-kieu="chinh"] { border-color: transparent; background: var(--nut); color: var(--tren); }
  & .nut[data-kieu="chinh"]:hover { background: color-mix(in srgb, var(--chinh) 74%, black); }
  & .nut[data-kieu="xoa"] { border-color: transparent; background: var(--color-danger,#dc2626); color: #ffffff; }
  & .nut[data-kieu="xoa"]:hover { background: var(--do); }
  & .nut[data-kieu="chim"] { border-color: transparent; background: none; box-shadow: none; }
  & .nut[data-kieu="chim"]:hover { background: var(--mo); }
  & .nut:disabled, & .nut[aria-disabled="true"] { opacity: .55; cursor: not-allowed; }
  & .quay { animation: t365-quay .8s linear infinite; }
  @media (pointer: coarse) { & .nut { min-height: 44px; } }
  @container (max-width: 640px) { .nut { min-height: 44px; } }

  & .nuts .nut { min-height: 48px; font-size: 16px; font-variant-numeric: tabular-nums; }
  --dem: #14181d;
  & section { position: relative; grid-template-columns: minmax(0, 7fr) minmax(0, 6fr); min-height: 420px; border: 0; background: var(--dem); }
  & .chu { position: relative; z-index: 1; margin-right: -72px; padding: 56px 120px 56px 48px; background: linear-gradient(120deg, #232a32, var(--dem) 60%); clip-path: polygon(0 0, 100% 0, calc(100% - 96px) 100%, 0 100%); color: #fff; }
  & section::after { content: ""; position: absolute; inset: 0; background: var(--chinh); clip-path: polygon(calc(53.85% + 72px) 0, calc(53.85% + 86px) 0, calc(53.85% - 10px) 100%, calc(53.85% - 24px) 100%); }
  & h2 { font-size: 40px; line-height: 48px; }
  & .chu p { max-width: 40ch; margin-top: 12px; color: #d5dbe1; font-size: 18px; line-height: 28px; }
  & .nuts { gap: 12px; margin-top: 32px; }
  & .nuts .nut { min-height: 56px; padding: 0 24px; font-size: 18px; }
  & .nuts .nut:not([data-kieu]) { border-color: #ffffff8c; background: none; color: #fff; }
  & .nuts .nut:not([data-kieu]):hover { background: #ffffff24; }
  & .nut:focus-visible { outline-color: #fff; }
  @container (max-width: 820px) {
    section { grid-template-columns: minmax(0, 1fr); min-height: 0; }
    section::after { display: none; }
    img { grid-row: 1; height: 230px; }
    .chu { margin: -36px 0 0; padding: 60px 20px 28px; clip-path: polygon(0 36px, 100% 0, 100% 100%, 0 100%); border-top: 0; }
    h2 { font-size: 30px; line-height: 38px; }
    .chu p { font-size: 16px; line-height: 24px; }
  }
}
@media (prefers-reduced-motion: reduce) {
  .t365-goi-zalo * { animation-duration: 0s !important; transition: none !important; }
}
`}</style>
    </div>
  )
}
