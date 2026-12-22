import { cloneElement, useId, useState, type ReactElement } from "react"
import { Bold, Italic, List, Printer, Redo2, Undo2 } from "lucide-react"

/** Chữ ngắn hiện khi rê chuột hoặc dùng phím Tab. Điện thoại không rê chuột được nên việc quan trọng phải viết thẳng ra trang. */
export function ChuGiaiThich({
  chu,
  phim,
  hienSan = false,
  children,
}: {
  chu: string
  /** Phím tắt, ví dụ "Ctrl P". */
  phim?: string
  hienSan?: boolean
  children: ReactElement<{ "aria-describedby"?: string }>
}) {
  const id = useId()
  const [hien, dat] = useState(hienSan)
  return (
    <span
      className="boc"
      onPointerEnter={(e) => e.pointerType === "mouse" && dat(true)}
      onPointerLeave={() => dat(hienSan)}
      onFocus={(e) => e.target.matches(":focus-visible") && dat(true)}
      onBlur={() => dat(hienSan)}
      onKeyDown={(e) => {
        if (e.key !== "Escape" || !hien || hienSan) return
        e.preventDefault()
        e.stopPropagation()
        dat(false)
      }}
    >
      {cloneElement(children, { "aria-describedby": hien ? id : undefined })}
      {hien && (
        <span role="tooltip" id={id}>
          {chu}
          {phim && <kbd>{phim}</kbd>}
        </span>
      )}
    </span>
  )
}

const NUT = [
  { ten: "Hoàn tác", phim: "Ctrl Z", icon: Undo2 },
  { ten: "Làm lại", phim: "Ctrl Y", icon: Redo2 },
  { ten: "Chữ đậm", phim: "Ctrl B", icon: Bold },
  { ten: "Chữ nghiêng", phim: "Ctrl I", icon: Italic },
  { ten: "Danh sách", icon: List },
  { ten: "In phiếu", phim: "Ctrl P", icon: Printer },
]
export default function ViDu({ moSan }: { moSan?: boolean } = {}) {
  return (
    <div className="t365-giai-thich">
      <section className="khung">
        <div className="thanh" role="toolbar" aria-label="Soạn ghi chú">
          {NUT.map(({ ten, phim, icon: Icon }, i) => (
            <ChuGiaiThich key={ten} chu={ten} phim={phim} hienSan={moSan && i === 2}>
              <button type="button" aria-label={ten}>
                <Icon />
              </button>
            </ChuGiaiThich>
          ))}
        </div>
        <p>Thùng số 3 bị móp một góc, đã chụp ảnh gửi nhà cung cấp.</p>
        <footer>
          Tồn{" "}
          <ChuGiaiThich chu="Tồn tối thiểu: xuống dưới mức này thì cần đặt thêm hàng">
            <button type="button" className="tat">
              TTT
            </button>
          </ChuGiaiThich>
          của mã VT-204 là 200 m
        </footer>
      </section>
      <style>{`

.t365-giai-thich {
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
  & > section { width: min(100%, 520px); }
  & .khung { overflow: hidden; border: 1px solid var(--vien); border-radius: 12px; background: var(--the); box-shadow: 0 1px 2px #1018280a; }
  & .khung { overflow: visible; }
  & .thanh { display: flex; flex-wrap: wrap; padding: 4px; border-bottom: 1px solid var(--vien); }
  & .boc { position: relative; display: inline-block; }
  & .thanh button { display: grid; place-items: center; width: 44px; height: 44px; border-radius: 12px; }
  & .thanh button:hover { background: var(--mo); }
  & section > p { min-height: 96px; padding: 16px; }
  & footer { padding: 4px 16px; border-top: 1px solid var(--vien); color: var(--phu); line-height: 44px; }
  & .tat { min-width: 44px; min-height: 44px; color: var(--chu); font-weight: 500; text-decoration: underline dotted; text-underline-offset: 4px; cursor: help; }
  & [role="tooltip"] { position: absolute; bottom: calc(100% + 4px); left: 50%; z-index: 70; display: flex; align-items: center; gap: 8px; width: max-content; max-width: 240px; padding: 6px 12px; border-radius: 8px; background: var(--chu); color: #ffffff; font-size: 13px; line-height: 18px; translate: -50% 0; pointer-events: none; animation: t365-hien .12s ease-out; }
  & [role="tooltip"]::after { content: ""; position: absolute; top: calc(100% - 5px); left: calc(50% - 5px); width: 10px; height: 10px; border-radius: 2px; background: var(--chu); rotate: 45deg; }
  & .thanh .boc:first-child [role="tooltip"] { left: 0; translate: 0 0; }
  & .thanh .boc:first-child [role="tooltip"]::after { left: 17px; }
  & kbd { padding: 0 4px; border-radius: 4px; background: #ffffff26; font: inherit; font-size: 12px; }
}
@keyframes t365-hien { from { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .t365-giai-thich * { animation-duration: 0s !important; transition: none !important; }
}
`}</style>
    </div>
  )
}
