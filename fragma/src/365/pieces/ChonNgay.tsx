import { useEffect, useId, useRef, useState, type RefObject } from "react"
import { CalendarDays, ChevronLeft, ChevronRight } from "lucide-react"

// Ngày lưu dạng yyyy-mm-dd, hiện dd/mm/yyyy. Tính theo UTC để không lệch múi giờ máy.
const so2 = (n: number) => String(n).padStart(2, "0")
const iso = (d: Date) => d.toISOString().slice(0, 10)
const cong = (s: string, ngay: number) => {
  const d = new Date(s)
  d.setUTCDate(d.getUTCDate() + ngay)
  return iso(d)
}
const doiThang = (s: string, n: number) => {
  const [nam, thang, ngay] = s.split("-").map(Number)
  const cuoi = new Date(Date.UTC(nam, thang + n, 0)).getUTCDate()
  return iso(new Date(Date.UTC(nam, thang - 1 + n, Math.min(ngay, cuoi))))
}
const hien = (s: string) => s.split("-").reverse().join("/")
/** "22/12/2026" thành "2026-12-22". Ngày không có thật thì trả về rỗng. */
const doc = (s: string) => {
  const m = s.match(/^(\d\d)\/(\d\d)\/(\d{4})$/)
  if (!m) return ""
  const kq = m[3] + "-" + m[2] + "-" + m[1]
  const d = new Date(kq)
  return !isNaN(+d) && iso(d) === kq ? kq : ""
}
/** Tự thêm dấu gạch khi gõ số. */
const them = (s: string) => {
  const so = s.replace(/\D/g, "").slice(0, 8)
  return [so.slice(0, 2), so.slice(2, 4), so.slice(4)].filter(Boolean).join("/")
}
export const homNayVN = () =>
  new Date().toLocaleDateString("sv-SE", { timeZone: "Asia/Ho_Chi_Minh" })
/** Bấm ra ngoài khối thì gọi dong. */
function useNgoai(o: RefObject<HTMLElement | null>, mo: boolean, dong: () => void) {
  useEffect(() => {
    if (!mo) return
    const bam = (e: PointerEvent) => !o.current?.contains(e.target as Node) && dong()
    document.addEventListener("pointerdown", bam)
    return () => document.removeEventListener("pointerdown", bam)
  })
}

/** Gõ ngày hoặc chọn trên lịch. Trong lịch: mũi tên đi từng ngày, PageUp và PageDown đổi tháng. */
export function ChonNgay({
  nhan,
  ngay,
  onDoi,
  homNay = homNayVN(),
  tu,
  den,
  khoa,
  moSan = false,
}: {
  nhan: string
  /** yyyy-mm-dd hoặc rỗng */
  ngay: string
  onDoi: (ngay: string) => void
  homNay?: string
  tu?: string
  den?: string
  khoa?: boolean
  moSan?: boolean
}) {
  const id = useId()
  const goc = useRef<HTMLDivElement>(null)
  const nut = useRef<HTMLButtonElement>(null)
  const luoi = useRef<HTMLDivElement>(null)
  const [chu, go] = useState<string | null>(null)
  const [mo, datMo] = useState(moSan)
  const [o, denO] = useState(ngay || homNay)
  const [sai, bao] = useState("")
  const ngoai = (d: string) => (!!tu && d < tu) || (!!den && d > den)
  const dau = o.slice(0, 8) + "01"
  const batDau = cong(dau, -((new Date(dau).getUTCDay() + 6) % 7))
  const [nam, thang] = o.split("-")
  function dong() {
    datMo(false)
    nut.current?.focus({ preventScroll: true })
  }
  function nhan1(d: string) {
    onDoi(d)
    go(null)
    bao("")
    dong()
  }
  useNgoai(goc, mo && !moSan, () => datMo(false))
  const lanDau = useRef(true)
  useEffect(() => {
    if (mo && !(moSan && lanDau.current))
      luoi.current?.querySelector<HTMLElement>('[tabindex="0"]')?.focus({ preventScroll: true })
    lanDau.current = false
  }, [mo, o, moSan])
  return (
    <div className="chon-ngay" ref={goc}>
      <label htmlFor={id}>{nhan}</label>
      <div className="o">
        <input
          id={id}
          inputMode="numeric"
          autoComplete="off"
          placeholder="dd/mm/yyyy"
          disabled={khoa}
          aria-invalid={!!sai}
          aria-describedby={sai ? id + "l" : undefined}
          value={chu ?? (ngay && hien(ngay))}
          onChange={(e) => {
            // Đang xoá thì để nguyên, đang gõ thì tự thêm dấu gạch.
            go(
              e.target.value.length < (chu ?? hien(ngay)).length
                ? e.target.value
                : them(e.target.value),
            )
            bao("")
          }}
          onBlur={() => {
            if (chu === null) return
            const d = doc(chu)
            if (chu && !d) return bao("Ngày chưa đúng. Ví dụ: 22/12/2026")
            if (d && ngoai(d))
              return bao(
                "Chỉ nhận " + (tu ? "từ " + hien(tu) : "") + (den ? " đến " + hien(den) : ""),
              )
            onDoi(d)
            go(null)
          }}
        />
        <button
          type="button"
          ref={nut}
          disabled={khoa}
          aria-label={"Mở lịch chọn " + nhan.toLowerCase()}
          aria-expanded={mo}
          onClick={() => {
            denO(doc(chu ?? "") || ngay || homNay)
            datMo(!mo)
          }}
        >
          <CalendarDays />
        </button>
      </div>
      {sai && (
        <p className="loi" id={id + "l"} role="alert">
          {sai}
        </p>
      )}
      {mo && (
        <div
          className="lich"
          role="dialog"
          aria-label={"Chọn " + nhan.toLowerCase()}
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              e.preventDefault()
              e.stopPropagation()
              return dong()
            }
            if (!luoi.current?.contains(e.target as Node)) return
            const moi =
              e.key === "PageUp" || e.key === "PageDown"
                ? doiThang(o, e.key === "PageUp" ? -1 : 1)
                : { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key]
            if (!moi) return
            e.preventDefault()
            denO(typeof moi === "string" ? moi : cong(o, moi))
          }}
        >
          <div className="thang">
            <button type="button" aria-label="Tháng trước" onClick={() => denO(doiThang(o, -1))}>
              <ChevronLeft />
            </button>
            <b aria-live="polite">
              Tháng {+thang}, {nam}
            </b>
            <button type="button" aria-label="Tháng sau" onClick={() => denO(doiThang(o, 1))}>
              <ChevronRight />
            </button>
          </div>
          <div className="thu" aria-hidden="true">
            {["T2", "T3", "T4", "T5", "T6", "T7", "CN"].map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
          <div className="ngay" ref={luoi}>
            {Array.from({ length: 42 }, (_, i) => cong(batDau, i))
              .filter((d, i, ds) => i < 35 || ds[35].slice(5, 7) === thang)
              .map((d) => (
                <button
                  type="button"
                  key={d}
                  tabIndex={d === o ? 0 : -1}
                  aria-label={hien(d)}
                  aria-pressed={d === ngay}
                  aria-current={d === homNay ? "date" : undefined}
                  data-ngoai={d.slice(5, 7) !== thang}
                  disabled={ngoai(d)}
                  onClick={() => nhan1(d)}
                >
                  {+d.slice(8)}
                </button>
              ))}
          </div>
          <button
            type="button"
            className="hom-nay"
            disabled={ngoai(homNay)}
            onClick={() => nhan1(homNay)}
          >
            Hôm nay, {hien(homNay)}
          </button>
        </div>
      )}
    </div>
  )
}

export default function ViDu({
  ngay = "2026-12-24",
  homNay = "2026-12-22",
  khoa,
  moSan,
}: { ngay?: string; homNay?: string; khoa?: boolean; moSan?: boolean } = {}) {
  const [giao, dat] = useState(ngay)
  return (
    <div className="t365-chon-ngay">
      <section className="khung">
        <h2>Hẹn giao phiếu PX-0381</h2>
        <ChonNgay
          nhan="Ngày giao"
          ngay={giao}
          onDoi={dat}
          homNay={homNay}
          tu={homNay}
          khoa={khoa}
          moSan={moSan}
        />
      </section>
      <style>{`

.t365-chon-ngay {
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
  & > section { width: min(100%, 400px); }
  & .khung { overflow: hidden; border: 1px solid var(--vien); border-radius: 12px; background: var(--the); box-shadow: 0 1px 2px #1018280a; }
  align-content: start;
  min-height: max(100%, 520px);
  & .khung { overflow: visible; padding: 16px; }
  & h2 { margin-bottom: 12px; font-size: 16px; font-weight: 600; line-height: 24px; }
  & .chon-ngay { position: relative; }
  & label { display: block; margin-bottom: 4px; font-weight: 500; }
  & .o { display: flex; height: 44px; border: 1px solid var(--vien-o); border-radius: 12px; background: var(--the); }
  & .o:focus-within { border-color: var(--dam); box-shadow: 0 0 0 3px color-mix(in srgb, var(--dam) 30%, transparent); }
  & .o:has([aria-invalid="true"]) { border-color: var(--do); }
  & .o:has(:disabled) { background: var(--mo); color: var(--phu); }
  & input { flex: 1; min-width: 0; padding: 0 12px; border: 0; outline: 0; background: none; font-variant-numeric: tabular-nums; }
  & input::placeholder { color: var(--phu); opacity: 1; }
  & .o button { display: grid; place-items: center; width: 44px; height: 44px; margin: -1px -1px -1px 0; border-radius: 12px; color: var(--phu); }
  & .o button:not(:disabled):hover { color: var(--dam); }
  & .loi { margin-top: 4px; color: var(--do); font-size: 13px; }
  & .lich { position: absolute; top: calc(100% + 4px); left: 0; z-index: 50; width: min(100%, 332px); padding: 8px; border: 1px solid var(--vien); border-radius: 12px; background: var(--the); box-shadow: 0 8px 24px #1018281f; }
  & .thang { display: flex; align-items: center; justify-content: space-between; }
  & .thang b { font-weight: 600; }
  & .thang button { display: grid; place-items: center; width: 44px; height: 44px; border-radius: 12px; color: var(--phu); }
  & .thang button:hover { background: var(--mo); }
  & .thu, & .ngay { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); }
  & .thu { padding: 4px 0; color: var(--phu); font-size: 12px; text-align: center; }
  & .ngay button { height: 44px; border-radius: 12px; font-variant-numeric: tabular-nums; }
  & .ngay button:hover { background: var(--mo); }
  & .ngay button:focus-visible { outline-offset: -3px; }
  & .ngay [data-ngoai="true"] { color: var(--phu); }
  & .ngay [aria-current="date"] { color: var(--dam); font-weight: 600; box-shadow: inset 0 0 0 1px var(--dam); }
  & .ngay [aria-pressed="true"] { background: var(--nut) !important; color: var(--tren); font-weight: 600; }
  & .ngay :disabled { color: color-mix(in srgb, var(--phu) 55%, transparent); background: none; cursor: not-allowed; }
  & .hom-nay { width: 100%; height: 44px; margin-top: 4px; border-radius: 12px; color: var(--dam); font-weight: 600; }
  & .hom-nay:hover { background: var(--mo); }
  @container (max-width: 640px) { input { font-size: 16px; } }
}
@media (prefers-reduced-motion: reduce) {
  .t365-chon-ngay * { animation-duration: 0s !important; transition: none !important; }
}
`}</style>
    </div>
  )
}
