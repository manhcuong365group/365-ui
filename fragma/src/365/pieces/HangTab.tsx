import { useId, useState, type KeyboardEvent, type ReactNode } from "react"
import { Inbox } from "lucide-react"

export type Tab = { id: string; ten: string; so?: number; khoa?: boolean; noiDung: ReactNode }
/** Phím mũi tên, Home, End đi giữa các mục khớp với chon. */
function diPhim(e: KeyboardEvent<HTMLElement>, chon: string) {
  const ds = [...e.currentTarget.querySelectorAll<HTMLElement>(chon)]
  const i = ds.indexOf(document.activeElement as HTMLElement)
  const den = {
    ArrowDown: i + 1,
    ArrowRight: i + 1,
    ArrowUp: i - 1,
    ArrowLeft: i - 1,
    Home: 0,
    End: -1,
  }[e.key]
  if (den === undefined || !ds.length) return
  e.preventDefault()
  ds.at(den % ds.length)?.focus()
}

/** Tab gạch chân. Mũi tên trái phải đổi tab, nhiều tab thì cuộn ngang. Mỗi tab một địa chỉ thì đổi nút thành link. */
export function HangTab({ nhan, tab, dau }: { nhan: string; tab: Tab[]; dau?: string }) {
  const id = useId()
  const [o, den] = useState(dau ?? tab[0].id)
  return (
    <>
      <div
        className="hang"
        role="tablist"
        aria-label={nhan}
        onKeyDown={(e) => diPhim(e, "[role=tab]:not(:disabled)")}
      >
        {tab.map((t) => (
          <button
            type="button"
            role="tab"
            key={t.id}
            id={id + t.id}
            aria-selected={t.id === o}
            aria-controls={id + "p"}
            tabIndex={t.id === o ? 0 : -1}
            disabled={t.khoa}
            onFocus={(e) => {
              den(t.id)
              const h = e.currentTarget.parentElement!
              h.scrollTo({ left: e.currentTarget.offsetLeft - h.clientWidth / 3 })
            }}
            onClick={() => den(t.id)}
          >
            {t.ten}
            {t.so !== undefined && <span>{t.so}</span>}
          </button>
        ))}
      </div>
      <div role="tabpanel" id={id + "p"} aria-labelledby={id + o} tabIndex={0}>
        {tab.find((t) => t.id === o)?.noiDung}
      </div>
    </>
  )
}

const Hang = ({ ds }: { ds: [string, string, string][] }) => (
  <ul>
    {ds.map(([a, b, c]) => (
      <li key={a}>
        <b>{a}</b>
        <span>{b}</span>
        <small>{c}</small>
      </li>
    ))}
  </ul>
)
// Dữ liệu giả
const TAB: Tab[] = [
  {
    id: "hang",
    ten: "Dòng hàng",
    so: 3,
    noiDung: (
      <Hang
        ds={[
          ["VT-204", "Dây nguồn 2 lõi", "120 m"],
          ["VT-311", "Giắc cắm chống nước", "48 cái"],
          ["VT-087", "Keo tản nhiệt", "12 tuýp"],
        ]}
      />
    ),
  },
  {
    id: "tien",
    ten: "Thanh toán",
    so: 1,
    noiDung: <Hang ds={[["PC-0457", "Chuyển khoản 22/12/2026", "48.500.000 đ"]]} />,
  },
  {
    id: "tep",
    ten: "Tệp đính kèm",
    so: 0,
    noiDung: (
      <p className="trong">
        <Inbox />
        Phiếu này chưa có tệp
      </p>
    ),
  },
  { id: "ls", ten: "Lịch sử", khoa: true, noiDung: null },
]
export default function ViDu({ tab = TAB }: { tab?: Tab[] } = {}) {
  return (
    <div className="t365-tab">
      <section className="khung">
        <h2>Phiếu PN-1024</h2>
        <HangTab nhan="Các phần của phiếu" tab={tab} />
      </section>
      <style>{`

.t365-tab {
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
  & h2 { padding: 16px 16px 4px; font-size: 16px; font-weight: 600; line-height: 24px; }
  & .hang { position: relative; display: flex; gap: 8px; padding: 0 8px; overflow-x: auto; border-bottom: 1px solid var(--vien); scrollbar-width: none; }
  & [role="tab"] { flex: none; min-height: 44px; padding: 0 8px; border-bottom: 2px solid transparent; color: var(--phu); font-weight: 500; }
  & [role="tab"]:hover { color: var(--chu); }
  & [role="tab"]:focus-visible { outline-offset: -3px; border-radius: 8px; }
  & [aria-selected="true"] { border-color: var(--dam); color: var(--dam); font-weight: 600; }
  & [role="tab"]:disabled { opacity: .55; cursor: not-allowed; }
  & [role="tab"] span { margin-left: 8px; padding: 0 8px; border-radius: 99px; background: var(--mo); color: var(--chu); font-size: 13px; font-weight: 500; font-variant-numeric: tabular-nums; }
  & [role="tabpanel"] { min-height: 132px; }
  & [role="tabpanel"]:focus-visible { outline-offset: -3px; }
  & li { display: flex; align-items: center; gap: 12px; min-height: 44px; padding: 0 16px; }
  & li + li { border-top: 1px solid var(--vien); }
  & li b { flex: none; width: 68px; font-weight: 600; }
  & li span { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  & li small { color: var(--phu); font-size: 13px; font-variant-numeric: tabular-nums; }
  & .trong { display: grid; place-content: center; justify-items: center; gap: 8px; min-height: 132px; color: var(--phu); }
}
@media (prefers-reduced-motion: reduce) {
  .t365-tab * { animation-duration: 0s !important; transition: none !important; }
}
`}</style>
    </div>
  )
}
