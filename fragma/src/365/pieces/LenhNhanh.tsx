/* Dựng từ CommandDeck của Fragma UI, commit 07b1b1a: https://github.com/minh-kendo25/Fragma-UI (MIT). */
import { useEffect, useId, useRef, useState, type ComponentType } from "react"
import { ClipboardList, Package, Plus, Search, Users, X } from "lucide-react"

export type Lenh = {
  id: string
  ten: string
  nhom?: string
  tuKhoa?: string
  icon?: ComponentType
  chay?: () => void
}

// Lệnh ví dụ. Chỉ đưa vào lệnh người dùng có quyền.
const VI_DU: Lenh[] = [
  { id: "tao-phieu", nhom: "Tạo mới", ten: "Tạo phiếu nhập", icon: Plus },
  { id: "phieu", nhom: "Mở trang", ten: "Phiếu nhập", icon: ClipboardList },
  { id: "ton", nhom: "Mở trang", ten: "Tồn kho", tuKhoa: "hàng còn", icon: Package },
  { id: "khach", nhom: "Mở trang", ten: "Khách hàng", tuKhoa: "crm", icon: Users },
]
const boDau = (s: string) =>
  s.normalize("NFD").replace(/\p{M}/gu, "").replace(/đ/gi, "d").toLowerCase()

/** Nút mở và hộp tìm lệnh. Ctrl+K mở, gõ không cần dấu, ↑ ↓ chọn, Enter chạy, Esc đóng. */
export default function LenhNhanh({
  lenh = VI_DU,
  nhan = "Tìm lệnh",
  moSan = false,
}: { lenh?: Lenh[]; nhan?: string; moSan?: boolean } = {}) {
  const id = useId()
  const [mo, datMo] = useState(moSan)
  const [chu, go] = useState("")
  const [o, den] = useState(0)
  const [vua, bao] = useState("")
  const nut = useRef<HTMLButtonElement>(null)
  const oTim = useRef<HTMLInputElement>(null)
  const goc = useRef<HTMLDivElement>(null)
  // Hộp mở sẵn thì không giành tiêu điểm của trang.
  const giuTieuDiem = useRef(moSan)
  function dong() {
    giuTieuDiem.current = false
    datMo(false)
    go("")
    den(0)
    nut.current?.focus({ preventScroll: true })
  }
  useEffect(() => {
    if (mo && !giuTieuDiem.current) oTim.current?.focus({ preventScroll: true })
    function phim(e: KeyboardEvent) {
      if (!(e.ctrlKey || e.metaKey) || e.key.toLowerCase() !== "k" || e.defaultPrevented) return
      const hop = document.querySelector("dialog[open]")
      if (hop && !hop.contains(goc.current)) return
      e.preventDefault()
      if (mo) dong()
      else datMo(true)
    }
    window.addEventListener("keydown", phim)
    return () => window.removeEventListener("keydown", phim)
  }, [mo])
  useEffect(() => {
    goc.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: "nearest" })
  }, [o])
  const tu = boDau(chu).split(/\s+/).filter(Boolean)
  const khop = lenh.filter((l) => {
    const het = boDau([l.ten, l.nhom, l.tuKhoa].join(" "))
    return tu.every((t) => het.includes(t))
  })
  // Lệnh cùng nhóm đứng liền nhau.
  const ds = [...new Set(khop.map((l) => l.nhom))].flatMap((n) => khop.filter((l) => l.nhom === n))
  function chay(l: Lenh) {
    dong()
    bao(l.ten)
    l.chay?.()
  }
  return (
    <div className="t365-lenh" ref={goc}>
      <button
        type="button"
        ref={nut}
        className="mo"
        aria-haspopup="dialog"
        aria-expanded={mo}
        onClick={() => datMo(true)}
      >
        <Search />
        {nhan}
        <kbd>Ctrl K</kbd>
      </button>
      <p role="status">{vua && "Đã chạy: " + vua}</p>
      {mo && (
        <div className="nen" onPointerDown={(e) => e.target === e.currentTarget && dong()}>
          <div
            className="hop"
            role="dialog"
            aria-modal="true"
            aria-label={nhan}
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                e.preventDefault()
                e.stopPropagation()
                dong()
              } else if (e.key === "Tab") {
                // Chỉ có ô tìm và nút đóng, Tab đi qua lại giữa hai chỗ.
                e.preventDefault()
                if (e.target === oTim.current) e.currentTarget.querySelector("button")?.focus()
                else oTim.current?.focus()
              } else if (e.target !== oTim.current || e.nativeEvent.isComposing || !ds.length)
                return
              else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
                e.preventDefault()
                den((o + (e.key === "ArrowDown" ? 1 : -1) + ds.length) % ds.length)
              } else if (e.key === "Enter") {
                e.preventDefault()
                chay(ds[o])
              }
            }}
          >
            <div className="tim">
              <Search />
              <input
                ref={oTim}
                role="combobox"
                aria-expanded="true"
                aria-controls={id}
                aria-activedescendant={ds.length ? id + o : undefined}
                aria-label="Tìm việc cần làm"
                placeholder="Tìm việc cần làm"
                autoComplete="off"
                value={chu}
                onChange={(e) => {
                  go(e.target.value)
                  den(0)
                }}
              />
              <button type="button" aria-label="Đóng" onClick={dong}>
                <X />
              </button>
            </div>
            <ul id={id} role="listbox" aria-label="Lệnh">
              {ds.map((l, i) => [
                l.nhom && l.nhom !== ds[i - 1]?.nhom && (
                  <li key={"nhom-" + l.nhom} role="presentation" className="nhom">
                    {l.nhom}
                  </li>
                ),
                <li
                  key={l.id}
                  id={id + i}
                  role="option"
                  aria-selected={i === o}
                  onPointerMove={() => den(i)}
                  onClick={() => chay(l)}
                >
                  {l.icon && <l.icon />}
                  {l.ten}
                </li>,
              ])}
            </ul>
            {!ds.length && <p role="status">Không có lệnh nào khớp. Thử từ khác.</p>}
          </div>
        </div>
      )}
      <style>{`
.t365-lenh {
  --chinh: var(--color-primary,#0d9488);
  --dam: var(--color-primary-hover,#0f766e);
  --nhat: var(--color-primary-soft,#f0fdfa);
  --tren: var(--color-primary-fg,#ffffff);
  --chu: var(--color-fg,#14282b);
  --phu: var(--color-fg-muted,#5b6f72);
  --nen: var(--color-surface,#ffffff);
  --vien: var(--color-border,#dfe9ea);
  position: relative;
  container-type: inline-size;
  width: 100%;
  min-height: 100%;
  background: var(--nen);
  color: var(--chu);
  font: 400 14px/20px var(--font-inter, "Inter Variable"), Inter, system-ui, sans-serif;
  &, & *, & *::before { box-sizing: border-box; }
  & button, & input { margin: 0; padding: 0; border: 0; background: none; color: inherit; font: inherit; }
  & button { cursor: pointer; }
  & :focus-visible { outline: 2px solid var(--dam); outline-offset: 2px; }
  & svg.lucide { flex: none; width: 20px; height: 20px; }
  display: grid;
  place-content: center;
  justify-items: center;
  gap: 8px;
  & .mo { display: flex; align-items: center; gap: 12px; min-height: 44px; padding: 0 12px; border: 1px solid var(--vien); border-radius: 12px; font-weight: 600; }
  & .mo:hover { background: var(--nhat); }
  & kbd { padding: 2px 6px; border: 1px solid var(--vien); border-radius: 6px; background: none; color: var(--phu); font: inherit; font-size: 12px; line-height: 16px; }
  & p { margin: 0; min-height: 20px; color: var(--phu); font: inherit; letter-spacing: 0; text-align: center; }
  & .nen { position: fixed; inset: 0; z-index: 60; display: flex; align-items: flex-start; justify-content: center; padding: min(12vh, 24px) 12px 12px; background: #0c2b2f85; }
  & .hop { display: flex; flex-direction: column; width: 100%; max-width: 520px; max-height: 100%; overflow: hidden; border-radius: 12px; background: var(--nen); box-shadow: 0 16px 48px #0c2b2f38; animation: t365-lenh .15s ease-out; }
  & .tim { display: flex; align-items: center; gap: 8px; padding: 4px 4px 4px 16px; border-bottom: 2px solid var(--vien); }
  & .tim:has(input:focus) { border-color: var(--chinh); }
  & .tim svg.lucide { color: var(--phu); }
  & input { flex: 1; min-width: 0; height: 44px; outline: none; font-size: 16px; }
  & .tim button { display: grid; place-items: center; width: 44px; height: 44px; border-radius: 8px; }
  & .tim :focus-visible { outline-offset: -4px; }
  & .tim input:focus-visible { outline: none; }
  & ul { margin: 0; padding: 8px; overflow-y: auto; list-style: none; }
  & ul:empty { display: none; }
  & .nhom { padding: 4px 12px; color: var(--phu); font-size: 13px; }
  & [role="option"] { display: flex; align-items: center; gap: 12px; min-height: 44px; padding: 0 12px; border-radius: 8px; cursor: pointer; }
  & [aria-selected="true"] { background: var(--nhat); box-shadow: inset 3px 0 0 var(--chinh); font-weight: 600; }
  & .hop > p { padding: 24px 16px; }
}
@keyframes t365-lenh { from { opacity: 0; transform: translateY(8px); } }
@media (prefers-reduced-motion: reduce) {
  .t365-lenh * { animation: none !important; transition: none !important; }
}
`}</style>
    </div>
  )
}
