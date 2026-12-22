import { useEffect, useId, useRef, useState, type RefObject } from "react"
import { Check, ChevronsUpDown, LoaderCircle, X } from "lucide-react"

export type Muc = { ma: string; ten: string }
const boDau = (s: string) =>
  s.normalize("NFD").replace(/\p{M}/gu, "").replace(/đ/gi, "d").toLowerCase()
/** Bấm ra ngoài khối thì gọi dong. */
function useNgoai(o: RefObject<HTMLElement | null>, mo: boolean, dong: () => void) {
  useEffect(() => {
    if (!mo) return
    const bam = (e: PointerEvent) => !o.current?.contains(e.target as Node) && dong()
    document.addEventListener("pointerdown", bam)
    return () => document.removeEventListener("pointerdown", bam)
  })
}

/** Ô chọn cho danh sách dài hơn 7 mục. Gõ không cần dấu, ↑ ↓ chọn, Enter lấy, Esc đóng. */
export function ChonTim({
  nhan,
  muc,
  chon,
  onChon,
  goiY = "Gõ mã hoặc tên",
  dangTai,
  khoa,
  loi,
  moSan = false,
}: {
  nhan: string
  muc: Muc[]
  chon: string
  onChon: (ma: string) => void
  goiY?: string
  dangTai?: boolean
  khoa?: boolean
  loi?: string
  moSan?: boolean
}) {
  const id = useId()
  const goc = useRef<HTMLDivElement>(null)
  const oGo = useRef<HTMLInputElement>(null)
  const hop = useRef<HTMLUListElement>(null)
  const [mo, datMo] = useState(moSan)
  const [chu, go] = useState<string | null>(null)
  const [o, den] = useState(0)
  const dangChon = muc.find((m) => m.ma === chon)
  const nhanMuc = (m?: Muc) => (m ? m.ma + " · " + m.ten : "")
  const tu = boDau(chu ?? "")
    .split(/\s+/)
    .filter(Boolean)
  const ds = muc.filter((m) => tu.every((t) => boDau(m.ma + " " + m.ten).includes(t)))
  function dong() {
    datMo(false)
    go(null)
  }
  function moRa() {
    if (khoa || mo) return
    den(Math.max(0, muc.indexOf(dangChon!)))
    datMo(true)
  }
  function lay(m: Muc) {
    onChon(m.ma)
    dong()
  }
  useNgoai(goc, mo && !moSan, dong)
  useEffect(() => {
    // Cuộn trong hộp, không kéo cả trang.
    const x = hop.current?.children[o] as HTMLElement | undefined
    if (!x || !hop.current) return
    const h = hop.current
    if (x.offsetTop < h.scrollTop) h.scrollTop = x.offsetTop
    else if (x.offsetTop + x.offsetHeight > h.scrollTop + h.clientHeight)
      h.scrollTop = x.offsetTop + x.offsetHeight - h.clientHeight
  }, [o, mo])
  return (
    <div className="chon-tim" ref={goc}>
      <label htmlFor={id}>{nhan}</label>
      <div className="o">
        <input
          id={id}
          ref={oGo}
          role="combobox"
          autoComplete="off"
          aria-autocomplete="list"
          aria-expanded={mo}
          aria-controls={id + "ds"}
          aria-activedescendant={mo && ds[o] ? id + ds[o].ma : undefined}
          aria-invalid={!!loi}
          aria-describedby={loi ? id + "loi" : undefined}
          placeholder={goiY}
          disabled={khoa}
          value={chu ?? nhanMuc(dangChon)}
          onClick={moRa}
          onBlur={(e) => !goc.current?.contains(e.relatedTarget) && dong()}
          onChange={(e) => {
            go(e.target.value)
            den(0)
            datMo(true)
          }}
          onKeyDown={(e) => {
            if (e.nativeEvent.isComposing) return
            if (e.key === "Escape" && mo) {
              e.preventDefault()
              e.stopPropagation()
              dong()
            } else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
              e.preventDefault()
              if (!mo) moRa()
              else if (ds.length)
                den((o + (e.key === "ArrowDown" ? 1 : -1) + ds.length) % ds.length)
            } else if (e.key === "Enter" && mo) {
              e.preventDefault()
              if (ds[o]) lay(ds[o])
            }
          }}
        />
        {dangTai ? (
          <LoaderCircle className="quay" />
        ) : chon && !khoa ? (
          <button
            type="button"
            aria-label={"Bỏ chọn " + nhan.toLowerCase()}
            onClick={() => {
              onChon("")
              go(null)
              oGo.current?.focus()
            }}
          >
            <X />
          </button>
        ) : (
          <ChevronsUpDown />
        )}
      </div>
      {loi && (
        <p id={id + "loi"} className="loi">
          {loi}
        </p>
      )}
      {mo && (
        <div className="tha">
          <ul id={id + "ds"} ref={hop} role="listbox" aria-label={nhan}>
            {!dangTai &&
              ds.map((m, i) => (
                <li
                  key={m.ma}
                  id={id + m.ma}
                  role="option"
                  aria-selected={m.ma === chon}
                  data-o={i === o}
                  onPointerMove={() => den(i)}
                  onPointerDown={(e) => e.preventDefault()}
                  onClick={() => lay(m)}
                >
                  <b>{m.ma}</b>
                  <span>{m.ten}</span>
                  {m.ma === chon && <Check />}
                </li>
              ))}
          </ul>
          {(dangTai || !ds.length) && (
            <p role="status">
              {dangTai ? "Đang tải danh sách" : "Không có mục nào khớp “" + chu + "”"}
            </p>
          )}
        </div>
      )}
    </div>
  )
}

// Dữ liệu giả
const NCC: Muc[] = [
  { ma: "NCC-012", ten: "Vật tư Minh An" },
  { ma: "NCC-015", ten: "Phụ tùng Hải Đăng" },
  { ma: "NCC-021", ten: "Thiết bị Tân Phú" },
  { ma: "NCC-024", ten: "Điện lạnh Bình Minh" },
  { ma: "NCC-030", ten: "Công ty Thương mại và Dịch vụ Kỹ thuật Ô tô Đại Thành Phát" },
  { ma: "NCC-033", ten: "Kính Xuân Hoà" },
  { ma: "NCC-041", ten: "Bao bì Thuận Phong" },
  { ma: "NCC-046", ten: "Dụng cụ Sơn Hà" },
]
export default function ViDu({
  muc = NCC,
  dangTai,
  khoa,
  loi,
  moSan,
}: { muc?: Muc[]; dangTai?: boolean; khoa?: boolean; loi?: string; moSan?: boolean } = {}) {
  const [chon, dat] = useState(loi ? "" : "NCC-015")
  return (
    <div className="t365-chon-tim">
      <section className="khung">
        <h2>Phiếu nhập mới</h2>
        <ChonTim
          nhan="Nhà cung cấp"
          muc={muc}
          chon={chon}
          onChon={dat}
          dangTai={dangTai}
          khoa={khoa}
          loi={chon ? "" : loi}
          moSan={moSan}
        />
      </section>
      <style>{`

.t365-chon-tim {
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
  & > section { width: min(100%, 480px); }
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
  align-content: start;
  min-height: max(100%, 400px);
  padding-top: clamp(16px, 8cqi, 64px);
  & .khung { overflow: visible; padding: 16px; }
  & h2 { margin-bottom: 12px; font-size: 16px; font-weight: 600; line-height: 24px; }
  & .chon-tim { position: relative; }
  & label { display: block; margin-bottom: 4px; font-weight: 500; }
  & .o { display: flex; align-items: center; height: 42px; padding-right: 12px; border: 1px solid var(--vien-o); border-radius: 12px; background: var(--the); color: var(--phu); }
  & .o:focus-within { border-color: var(--dam); box-shadow: 0 0 0 3px color-mix(in srgb, var(--dam) 30%, transparent); }
  & .o:has([aria-invalid="true"]) { border-color: var(--do); }
  & .o:has(:disabled) { background: var(--mo); }
  & input { flex: 1; min-width: 0; height: 100%; padding: 0 12px; border: 0; outline: 0; background: none; color: var(--chu); text-overflow: ellipsis; }
  & input::placeholder { color: var(--phu); opacity: 1; }
  & input:disabled { opacity: 1; -webkit-text-fill-color: var(--phu); cursor: not-allowed; }
  & .o button { display: grid; place-items: center; width: 44px; height: 44px; margin-right: -12px; border-radius: 12px; }
  & .o button:hover { color: var(--chu); }
  & .loi { margin-top: 4px; color: var(--do); font-size: 13px; }
  & .tha { position: absolute; top: calc(100% + 4px); right: 0; left: 0; z-index: 50; overflow: hidden; border: 1px solid var(--vien); border-radius: 12px; background: var(--the); box-shadow: 0 8px 24px #1018281f; }
  & .tha ul { position: relative; max-height: 272px; padding: 4px; overflow-y: auto; overscroll-behavior: contain; }
  & .tha ul:empty { display: none; }
  & .tha p { padding: 16px; color: var(--phu); }
  & li { display: flex; align-items: center; gap: 12px; min-height: 44px; padding: 8px 12px; border-radius: 8px; cursor: pointer; }
  & li[data-o="true"] { background: var(--mo); }
  & li b { flex: none; width: 68px; white-space: nowrap; font-weight: 600; font-variant-numeric: tabular-nums; }
  & li span { flex: 1; min-width: 0; }
  & li svg { color: var(--dam); }
  @container (max-width: 640px) { input { font-size: 16px; } .o { height: 44px; } }
}
@keyframes t365-quay { to { rotate: 1turn; } }
@media (prefers-reduced-motion: reduce) {
  .t365-chon-tim * { animation-duration: 0s !important; transition: none !important; }
}
`}</style>
    </div>
  )
}
