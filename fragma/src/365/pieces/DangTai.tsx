import { LoaderCircle } from "lucide-react"

/** Khung xám đúng chỗ, đúng cỡ của nội dung sắp hiện để trang không nhảy. */
export const Xuong = ({ rong = "100%", cao = 12 }: { rong?: string; cao?: number }) => (
  <i className="xuong" style={{ width: rong, height: cao }} />
)
/** Vòng quay cho chỗ nhỏ. Luôn có chữ đi kèm. */
export const VongQuay = ({ chu }: { chu: string }) => (
  <span className="vong">
    <LoaderCircle className="quay" />
    {chu}
  </span>
)

export default function DangTai({ soDong = 4 }: { soDong?: number } = {}) {
  return (
    <div className="t365-dang-tai">
      <section className="khung" aria-busy="true" aria-label="Phiếu nhập kho">
        <header>
          <h2>Phiếu nhập kho</h2>
          <p role="status">
            <VongQuay chu="Đang tải phiếu" />
          </p>
        </header>
        <ul aria-hidden="true">
          {Array.from({ length: soDong }, (_, i) => (
            <li key={i}>
              <Xuong rong="40px" cao={40} />
              <div>
                <Xuong rong={["55%", "42%", "64%", "48%"][i % 4]} />
                <Xuong rong={["30%", "36%", "24%", "32%"][i % 4]} cao={10} />
              </div>
              <Xuong rong="72px" />
            </li>
          ))}
        </ul>
      </section>
      <style>{`

.t365-dang-tai {
  --chinh: var(--color-primary,#0d9488);
  --dam: var(--color-primary-hover,#0f766e);
  --nhat: var(--color-primary-soft,#f0fdfa);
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
  background: var(--color-canvas,#f3f8f8);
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
  align-content: center;
  justify-items: center;
  padding: 16px;
  & > section { width: min(100%, 640px); }
  & .khung { overflow: hidden; border: 1px solid var(--vien); border-radius: 12px; background: var(--the); box-shadow: 0 1px 2px #1018280a; }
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
  & header { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 12px 16px; }
  & h2 { font-size: 16px; font-weight: 600; line-height: 24px; }
  & .vong { display: inline-flex; align-items: center; gap: 8px; color: var(--phu); font-size: 13px; }
  & li { display: flex; align-items: center; gap: 12px; min-height: 60px; padding: 0 16px; border-top: 1px solid var(--vien); }
  & li div { display: grid; flex: 1; gap: 8px; }
  & .xuong { display: block; flex: none; border-radius: 6px; background: var(--mo); animation: t365-cho 1.2s ease-in-out infinite alternate; }
  & li:nth-child(even) .xuong { animation-delay: .2s; }
}
@keyframes t365-cho { to { opacity: .45; } }
@keyframes t365-quay { to { rotate: 1turn; } }
@media (prefers-reduced-motion: reduce) {
  .t365-dang-tai * { animation-duration: 0s !important; transition: none !important; }
}
`}</style>
    </div>
  )
}
