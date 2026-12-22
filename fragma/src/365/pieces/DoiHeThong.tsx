import { useEffect, useRef, useState, type KeyboardEvent, type RefObject } from "react"
import { ArrowUpRight, Check, ChevronsUpDown } from "lucide-react"

export type HeThong = { ma: string; ten: string; moTa: string; href: string; mau: string }
// Mỗi hệ thống tự truyền danh sách người dùng có quyền vào. Địa chỉ dưới đây là ví dụ.
const HE_THONG: HeThong[] = [
  { ma: "kho", ten: "Kho", moTa: "Nhập, xuất, tồn", href: "#kho", mau: "#0f766e" },
  { ma: "nhan-su", ten: "Nhân sự", moTa: "Chấm công, lương", href: "#nhan-su", mau: "#92400e" },
  { ma: "crm", ten: "CRM", moTa: "Khách và cơ hội", href: "#crm", mau: "#be123c" },
  { ma: "dat-hang", ten: "Đặt hàng", moTa: "Đơn mua, đơn bán", href: "#dat-hang", mau: "#1d4ed8" },
]
/** Bấm ra ngoài khối thì gọi dong. */
function useNgoai(o: RefObject<HTMLElement | null>, mo: boolean, dong: () => void) {
  useEffect(() => {
    if (!mo) return
    const bam = (e: PointerEvent) => !o.current?.contains(e.target as Node) && dong()
    document.addEventListener("pointerdown", bam)
    return () => document.removeEventListener("pointerdown", bam)
  })
}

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

/** Nút trên thanh đầu trang để sang hệ thống 365 khác. Esc đóng, phím mũi tên đi giữa các hệ thống. */
export default function DoiHeThong({
  heThong = HE_THONG,
  dang = "kho",
  cong = "#cong",
  moSan = false,
}: { heThong?: HeThong[]; dang?: string; cong?: string; moSan?: boolean } = {}) {
  const [mo, datMo] = useState(moSan)
  const goc = useRef<HTMLDivElement>(null)
  const nut = useRef<HTMLButtonElement>(null)
  const hop = useRef<HTMLDivElement>(null)
  const daBam = useRef(false)
  const hien = heThong.find((h) => h.ma === dang) ?? heThong[0]
  useNgoai(goc, mo && !moSan, () => datMo(false))
  useEffect(() => {
    if (mo && daBam.current)
      hop.current?.querySelector<HTMLElement>("[aria-current]")?.focus({ preventScroll: true })
  }, [mo])
  const o = (h: HeThong) => (
    <i style={{ background: h.mau }} aria-hidden="true">
      {h.ten[0]}
    </i>
  )
  return (
    <div className="t365-he-thong">
      <header>
        <div
          className="doi"
          ref={goc}
          onKeyDown={(e) => {
            if (!mo) return
            if (e.key !== "Escape") return diPhim(e, ".tha a")
            e.preventDefault()
            e.stopPropagation()
            datMo(false)
            nut.current?.focus()
          }}
        >
          <button
            type="button"
            ref={nut}
            aria-expanded={mo}
            aria-label={"Đổi hệ thống, đang ở " + hien.ten}
            onClick={() => {
              daBam.current = true
              datMo(!mo)
            }}
          >
            {o(hien)}
            <b>{hien.ten}</b>
            <ChevronsUpDown />
          </button>
          {mo && (
            <div className="tha" ref={hop}>
              <p>Hệ thống của bạn</p>
              <ul>
                {heThong.map((h) => (
                  <li key={h.ma}>
                    <a href={h.href} aria-current={h.ma === hien.ma ? "true" : undefined}>
                      {o(h)}
                      <span>
                        <b>{h.ten}</b>
                        <small>{h.moTa}</small>
                      </span>
                      {h.ma === hien.ma && <Check />}
                    </a>
                  </li>
                ))}
              </ul>
              <a className="cong" href={cong}>
                Mở Cổng 365
                <ArrowUpRight />
              </a>
            </div>
          )}
        </div>
        <span>Phiếu nhập kho</span>
      </header>
      <main>
        <h2>Việc cần làm hôm nay</h2>
        <ul>
          <li>
            Phiếu chờ duyệt <b>12</b>
          </li>
          <li>
            Phiếu xuất đang soạn <b>7</b>
          </li>
          <li>
            Mặt hàng sắp hết <b>23</b>
          </li>
        </ul>
      </main>
      <style>{`

.t365-he-thong {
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
  min-height: max(100%, 380px);
  & header { display: flex; align-items: center; gap: 16px; height: 56px; padding: 0 12px; border-bottom: 1px solid var(--vien); background: var(--the); }
  & header > span { padding-left: 16px; border-left: 1px solid var(--vien); color: var(--phu); }
  & main { max-width: 640px; margin: 24px auto; padding: 0 16px; }
  & h2 { font-size: 16px; font-weight: 600; line-height: 24px; }
  & main ul { margin-top: 8px; border: 1px solid var(--vien); border-radius: 12px; background: var(--the); }
  & main li { display: flex; align-items: center; justify-content: space-between; min-height: 48px; padding: 0 16px; }
  & main li + li { border-top: 1px solid var(--vien); }
  & .doi { position: relative; }
  & b { font-weight: 600; }
  & i { display: grid; flex: none; place-items: center; width: 32px; height: 32px; border-radius: 8px; color: #ffffff; font-style: normal; font-weight: 600; }
  & .doi > button { display: flex; align-items: center; gap: 8px; min-height: 44px; padding: 0 8px 0 6px; border-radius: 12px; }
  & .doi > button:hover, & [aria-expanded="true"] { background: var(--mo); }
  & .doi > button svg { color: var(--phu); }
  & .tha { position: absolute; top: calc(100% + 8px); left: 0; z-index: 50; width: 288px; padding: 4px; border: 1px solid var(--vien); border-radius: 12px; background: var(--the); box-shadow: 0 8px 24px #1018281f; animation: t365-tha .12s ease-out; }
  & .tha p { padding: 8px 8px 4px; color: var(--phu); font-size: 13px; }
  & .tha a { display: flex; align-items: center; gap: 12px; min-height: 48px; padding: 4px 12px 4px 8px; border-radius: 8px; }
  & .tha a:hover { background: var(--mo); }
  & .tha a:focus-visible { outline-offset: -3px; }
  & .tha a > svg { margin-left: auto; color: var(--dam); }
  & .tha a span { display: grid; min-width: 0; }
  & .tha b { font-weight: 500; }
  & small { color: var(--phu); font-size: 13px; line-height: 18px; }
  & .tha .cong { margin-top: 9px; color: var(--dam); font-weight: 600; box-shadow: 0 -5px 0 -4px var(--vien); }
}
@keyframes t365-tha { from { opacity: 0; translate: 0 -4px; } }
@media (prefers-reduced-motion: reduce) {
  .t365-he-thong * { animation-duration: 0s !important; transition: none !important; }
}
`}</style>
    </div>
  )
}
