import {
  useEffect,
  useRef,
  useState,
  type ComponentType,
  type KeyboardEvent,
  type RefObject,
} from "react"
import { Copy, Ellipsis, FileText, Pencil, Printer, Trash2 } from "lucide-react"

export type Viec = {
  ten: string
  icon?: ComponentType
  /** Việc không lấy lại được: chữ đỏ, tự xuống cuối. */
  nguyHiem?: boolean
  khoa?: boolean
  chay?: () => void
}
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

/** Nút ba chấm của một dòng. ↑ ↓ đi trong menu, Esc đóng và trả tiêu điểm về nút. */
export function MenuDong({
  nhan,
  viec,
  moSan = false,
}: {
  /** Nói rõ dòng nào, ví dụ "Thao tác với PN-1024". */
  nhan: string
  viec: Viec[]
  moSan?: boolean
}) {
  const [mo, datMo] = useState(moSan)
  const goc = useRef<HTMLDivElement>(null)
  const nut = useRef<HTMLButtonElement>(null)
  const menu = useRef<HTMLDivElement>(null)
  const daBam = useRef(false)
  useNgoai(goc, mo && !moSan, () => datMo(false))
  useEffect(() => {
    if (mo && daBam.current)
      menu.current
        ?.querySelector<HTMLElement>("button:not(:disabled)")
        ?.focus({ preventScroll: true })
  }, [mo])
  function dong() {
    datMo(false)
    nut.current?.focus({ preventScroll: true })
  }
  const ds = [...viec.filter((v) => !v.nguyHiem), ...viec.filter((v) => v.nguyHiem)]
  return (
    <div className="ba-cham" ref={goc}>
      <button
        type="button"
        ref={nut}
        aria-label={nhan}
        aria-haspopup="menu"
        aria-expanded={mo}
        onClick={() => {
          daBam.current = true
          datMo(!mo)
        }}
      >
        <Ellipsis />
      </button>
      {mo && (
        <div
          role="menu"
          aria-label={nhan}
          ref={menu}
          onKeyDown={(e) => {
            if (e.key === "Tab") return datMo(false)
            if (e.key !== "Escape") return diPhim(e, "button:not(:disabled)")
            e.preventDefault()
            e.stopPropagation()
            dong()
          }}
        >
          {ds.map(({ ten, icon: Icon, nguyHiem, khoa, chay }) => (
            <button
              type="button"
              role="menuitem"
              tabIndex={-1}
              key={ten}
              data-nguy={nguyHiem}
              disabled={khoa}
              onClick={() => {
                dong()
                chay?.()
              }}
            >
              {Icon && <Icon />}
              {ten}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

// Dữ liệu giả
const PHIEU = [
  { ma: "PN-1024", ncc: "Vật tư Minh An", tt: "Chờ duyệt" },
  { ma: "PN-1023", ncc: "Phụ tùng Hải Đăng", tt: "Đã nhập" },
  { ma: "PN-1022", ncc: "Thiết bị Tân Phú", tt: "Đã nhập" },
]
export default function ViDu({ moSan }: { moSan?: boolean } = {}) {
  const [bao, datBao] = useState("Bấm nút ba chấm ở cuối dòng")
  return (
    <div className="t365-menu-dong">
      <section className="khung">
        <h2>Phiếu nhập kho</h2>
        <ul>
          {PHIEU.map((p, i) => (
            <li key={p.ma}>
              <b>{p.ma}</b>
              <span>{p.ncc}</span>
              <small>{p.tt}</small>
              <MenuDong
                nhan={"Thao tác với " + p.ma}
                moSan={moSan && !i}
                viec={[
                  { ten: "Mở phiếu", icon: FileText },
                  { ten: "Sửa phiếu", icon: Pencil, khoa: p.tt === "Đã nhập" },
                  { ten: "Nhân bản", icon: Copy },
                  { ten: "In phiếu", icon: Printer },
                  { ten: "Xoá phiếu", icon: Trash2, nguyHiem: true },
                ].map((v) => ({ ...v, chay: () => datBao(v.ten + ": " + p.ma) }))}
              />
            </li>
          ))}
        </ul>
        <p role="status">{bao}</p>
      </section>
      <style>{`

.t365-menu-dong {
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
  & .khung { overflow: visible; margin-bottom: 96px; }
  & h2 { padding: 16px 16px 8px; font-size: 16px; font-weight: 600; line-height: 24px; }
  & li { display: grid; grid-template-columns: 76px minmax(0, 1fr) auto 44px; align-items: center; gap: 12px; min-height: 48px; padding: 0 8px 0 16px; border-top: 1px solid var(--vien); }
  & li b { font-weight: 600; }
  & li > span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  & li small { color: var(--phu); font-size: 13px; }
  & section > p { padding: 12px 16px; border-top: 1px solid var(--vien); color: var(--phu); font-size: 13px; }
  & .ba-cham { position: relative; }
  & .ba-cham > button { display: grid; place-items: center; width: 44px; height: 44px; border-radius: 12px; color: var(--phu); }
  & .ba-cham > button:hover, & [aria-expanded="true"] { background: var(--mo); color: var(--chu); }
  & [role="menu"] { position: absolute; top: calc(100% + 4px); right: 0; z-index: 50; width: 200px; padding: 4px; border: 1px solid var(--vien); border-radius: 12px; background: var(--the); box-shadow: 0 8px 24px #1018281f; }
  & [role="menuitem"] { display: flex; align-items: center; gap: 12px; width: 100%; min-height: 40px; padding: 0 12px; border-radius: 8px; text-align: left; }
  & [role="menuitem"] svg { color: var(--phu); }
  & [role="menuitem"]:is(:hover, :focus) { background: var(--mo); outline: none; }
  & [role="menuitem"]:focus-visible { box-shadow: inset 0 0 0 2px var(--dam); }
  & [role="menuitem"]:disabled { background: none; color: var(--phu); opacity: .6; cursor: not-allowed; }
  & [data-nguy="true"] { position: relative; margin-top: 9px; color: var(--do); }
  & [data-nguy="true"] svg { color: inherit !important; }
  & [data-nguy="true"]::before { content: ""; position: absolute; inset: -5px -4px auto; border-top: 1px solid var(--vien); }
  @media (pointer: coarse) { & [role="menuitem"] { min-height: 44px; } }
  @container (max-width: 480px) { [role="menuitem"] { min-height: 44px; } li small { display: none; } li { grid-template-columns: 76px minmax(0, 1fr) 44px; } }
}
@media (prefers-reduced-motion: reduce) {
  .t365-menu-dong * { animation-duration: 0s !important; transition: none !important; }
}
`}</style>
    </div>
  )
}
