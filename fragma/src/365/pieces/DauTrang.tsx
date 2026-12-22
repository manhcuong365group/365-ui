import { useEffect, useRef, useState, type ReactNode, type RefObject } from "react"
import { ArrowLeft, Ellipsis, FileDown, Plus, Printer } from "lucide-react"
/** Bấm ra ngoài khối thì gọi dong. */
function useNgoai(o: RefObject<HTMLElement | null>, mo: boolean, dong: () => void) {
  useEffect(() => {
    if (!mo) return
    const bam = (e: PointerEvent) => !o.current?.contains(e.target as Node) && dong()
    document.addEventListener("pointerdown", bam)
    return () => document.removeEventListener("pointerdown", bam)
  })
}

/** Đầu trang: nút quay về, tiêu đề, một câu mô tả, nút bên phải. `dinh` giữ đầu trang ở trên khi cuộn. */
export function DauTrang({
  tieuDe,
  moTa,
  ve,
  dinh,
  phu = [],
  children,
}: {
  tieuDe: string
  moTa?: string
  ve?: { ten: string; href: string }
  dinh?: boolean
  /** Việc phụ. Màn hình hẹp tự gom vào nút ba chấm. */
  phu?: { ten: string; icon?: ReactNode; chay?: () => void }[]
  /** Nút chính, chỉ một. */
  children?: ReactNode
}) {
  const [mo, datMo] = useState(false)
  const goc = useRef<HTMLDivElement>(null)
  useNgoai(goc, mo, () => datMo(false))
  return (
    <header className="dau" data-dinh={dinh}>
      <div className="chu">
        {ve && (
          <a href={ve.href}>
            <ArrowLeft />
            {ve.ten}
          </a>
        )}
        <h1>{tieuDe}</h1>
        {moTa && <p>{moTa}</p>}
      </div>
      <div
        className="viec"
        ref={goc}
        onKeyDown={(e) => {
          if (e.key !== "Escape" || !mo) return
          e.preventDefault()
          e.stopPropagation()
          datMo(false)
        }}
      >
        <div className="phu" data-mo={mo}>
          {phu.map((v) => (
            <button
              type="button"
              className="nut"
              key={v.ten}
              onClick={() => {
                datMo(false)
                v.chay?.()
              }}
            >
              {v.icon}
              {v.ten}
            </button>
          ))}
        </div>
        {!!phu.length && (
          <button
            type="button"
            className="nut them"
            aria-label="Việc khác"
            aria-expanded={mo}
            onClick={() => datMo(!mo)}
          >
            <Ellipsis />
          </button>
        )}
        {children}
      </div>
    </header>
  )
}

const NCC = ["Vật tư Minh An", "Phụ tùng Hải Đăng", "Thiết bị Tân Phú", "Điện lạnh Bình Minh"]
/** Cuộn danh sách để thấy đầu trang đứng yên. Dữ liệu giả. */
export default function ViDu({ dinh = true }: { dinh?: boolean } = {}) {
  return (
    <div className="t365-dau-trang">
      <DauTrang
        tieuDe="Phiếu nhập kho"
        moTa="Hàng về ba kho, mới nhất ở trên"
        ve={{ ten: "Kho", href: "#kho" }}
        dinh={dinh}
        phu={[
          { ten: "In", icon: <Printer /> },
          { ten: "Xuất Excel", icon: <FileDown /> },
        ]}
      >
        <button type="button" className="nut" data-kieu="chinh">
          <Plus />
          Tạo phiếu
        </button>
      </DauTrang>
      <ul>
        {Array.from({ length: 16 }, (_, i) => (
          <li key={i}>
            <b>PN-{1024 - i}</b>
            <span>{NCC[i % 4]}</span>
          </li>
        ))}
      </ul>
      <style>{`

.t365-dau-trang {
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
  & .dau { display: flex; flex-wrap: wrap; align-items: end; justify-content: space-between; gap: 12px; padding: 8px 24px 16px; border-bottom: 1px solid var(--vien); background: var(--the); }
  & [data-dinh="true"] { position: sticky; top: 0; z-index: 25; }
  & .chu { min-width: 0; }
  & .chu a { display: inline-flex; align-items: center; gap: 4px; min-height: 44px; color: var(--phu); font-weight: 500; }
  & .chu a:hover { color: var(--dam); }
  & h1 { margin: 0; color: inherit; font: inherit; font-size: 20px; font-weight: 600; line-height: 28px; letter-spacing: 0; overflow-wrap: anywhere; }
  & .dau p { color: var(--phu); }
  & .viec { position: relative; display: flex; gap: 8px; }
  & .phu { display: flex; gap: 8px; }
  & .them { display: none !important; width: 44px; padding: 0 !important; }
  & ul { margin: 16px 24px; border: 1px solid var(--vien); border-radius: 12px; background: var(--the); }
  & li { display: flex; align-items: center; gap: 16px; min-height: 44px; padding: 0 16px; }
  & li + li { border-top: 1px solid var(--vien); }
  & li b { width: 72px; color: var(--dam); font-weight: 600; }
  @container (max-width: 640px) {
    .dau { flex-wrap: nowrap; padding: 4px 16px 12px; }
    .dau p { display: none; }
    ul { margin: 12px 16px; }
    .them { display: inline-flex !important; }
    .phu { position: absolute; top: calc(100% + 4px); right: 0; z-index: 50; display: none; gap: 0; min-width: 200px; padding: 4px; border: 1px solid var(--vien); border-radius: 12px; background: var(--the); box-shadow: 0 8px 24px #1018281f; }
    .phu[data-mo="true"] { display: grid; }
    .phu .nut { justify-content: flex-start; padding: 0 12px; border: 0; border-radius: 8px; box-shadow: none; font-weight: 400; }
  }
}
@keyframes t365-quay { to { rotate: 1turn; } }
@media (prefers-reduced-motion: reduce) {
  .t365-dau-trang * { animation-duration: 0s !important; transition: none !important; }
}
`}</style>
    </div>
  )
}
