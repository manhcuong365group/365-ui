import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react"
import { LoaderCircle, Pencil, Trash2, X } from "lucide-react"

/**
 * Hộp thoại: giữ phím Tab trong hộp, Esc hoặc bấm ra ngoài để đóng, đóng xong trả tiêu điểm về nút đã bấm.
 * `hoiLai` dùng cho việc không hoàn tác được: bấm ra ngoài không đóng, tiêu điểm vào nút an toàn.
 */
export function Hop({
  tieuDe,
  moTa,
  hoiLai,
  tinh,
  onDong,
  children,
}: {
  tieuDe: string
  moTa?: string
  hoiLai?: boolean
  /** Chỉ để trưng bày: không lấy tiêu điểm. */
  tinh?: boolean
  onDong: () => void
  children: ReactNode
}) {
  const id = useId()
  const hop = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (tinh) return
    const truoc = document.activeElement as HTMLElement | null
    ;(hop.current?.querySelector<HTMLElement>("[data-dau]") ?? hop.current)?.focus({
      preventScroll: true,
    })
    return () => truoc?.focus({ preventScroll: true })
  }, [tinh])
  return (
    <div className="nen" onPointerDown={(e) => !hoiLai && e.target === e.currentTarget && onDong()}>
      <div
        ref={hop}
        className="hop"
        role={hoiLai ? "alertdialog" : "dialog"}
        aria-modal="true"
        aria-labelledby={id}
        aria-describedby={moTa ? id + "m" : undefined}
        tabIndex={-1}
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            e.preventDefault()
            e.stopPropagation()
            onDong()
          }
          if (e.key !== "Tab") return
          const nut = [
            ...e.currentTarget.querySelectorAll<HTMLElement>(
              "button, input, select, textarea, a[href]",
            ),
          ].filter((x) => !x.matches(":disabled"))
          const [dau, cuoi] = [nut[0], nut[nut.length - 1]]
          const dang = document.activeElement
          if (e.shiftKey ? dang === dau || dang === hop.current : dang === cuoi) {
            e.preventDefault()
            ;(e.shiftKey ? cuoi : dau).focus()
          }
        }}
      >
        <h2 id={id}>{tieuDe}</h2>
        {moTa && <p id={id + "m"}>{moTa}</p>}
        {children}
        {!hoiLai && (
          <button type="button" className="dong" aria-label="Đóng" onClick={onDong}>
            <X />
          </button>
        )}
      </div>
    </div>
  )
}

type Phieu = { ma: string; ncc: string; kho: string }
// Dữ liệu giả
const PHIEU: Phieu[] = [
  { ma: "PN-1024", ncc: "Vật tư Minh An", kho: "Kho Hà Nội" },
  { ma: "PN-1020", ncc: "Điện lạnh Bình Minh", kho: "Kho Sài Gòn" },
  { ma: "PN-1017", ncc: "Thiết bị Tân Phú", kho: "Kho Đà Nẵng" },
]

/** Danh sách phiếu với hai hộp thoại: sửa kho nhận và hỏi lại trước khi xoá. */
export default function HopThoai({
  phieu = PHIEU,
  kho = ["Kho Hà Nội", "Kho Đà Nẵng", "Kho Sài Gòn"],
  moSan,
  onLuu = () => new Promise((xong) => setTimeout(xong, 600)),
  onXoa = () => new Promise((xong) => setTimeout(xong, 600)),
}: {
  phieu?: Phieu[]
  kho?: string[]
  /** Mở sẵn hộp hỏi xoá để trưng bày. */
  moSan?: boolean
  onLuu?: (ma: string, kho: string) => Promise<unknown>
  onXoa?: (ma: string) => Promise<unknown>
} = {}) {
  const [ds, dat] = useState(phieu)
  const [mo, datMo] = useState<{ viec: "sua" | "xoa"; p: Phieu } | null>(
    moSan ? { viec: "xoa", p: phieu[0] } : null,
  )
  const [dang, chay] = useState(false)
  const [bao, datBao] = useState("")
  const [loi, datLoi] = useState("")
  const tieuDe = useRef<HTMLHeadingElement>(null)
  const vuaXoa = useRef(false)
  useEffect(() => {
    // Nút Xoá của dòng vừa xoá không còn, đưa tiêu điểm về tiêu đề danh sách.
    if (!mo && vuaXoa.current) tieuDe.current?.focus({ preventScroll: true })
    vuaXoa.current = false
  }, [mo])
  function dong() {
    if (dang) return
    datMo(null)
    datLoi("")
  }
  async function lam(viec: () => Promise<unknown>, xong: () => void, chu: string) {
    if (dang) return
    chay(true)
    datLoi("")
    try {
      await viec()
      xong()
      datMo(null)
      datBao(chu)
    } catch {
      datLoi("Chưa làm được. Kiểm tra mạng rồi bấm lại.")
    }
    chay(false)
  }
  function luu(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const { ma } = mo!.p
    const moi = String(new FormData(e.currentTarget).get("kho"))
    void lam(
      () => onLuu(ma, moi),
      () => dat((x) => x.map((p) => (p.ma === ma ? { ...p, kho: moi } : p))),
      "Đã đổi " + ma + " sang " + moi,
    )
  }
  const xoa = () => {
    const { ma } = mo!.p
    void lam(
      () => onXoa(ma),
      () => {
        dat((x) => x.filter((p) => p.ma !== ma))
        vuaXoa.current = true
      },
      "Đã xoá " + ma,
    )
  }
  return (
    <div className="t365-hop">
      <section inert={!!mo}>
        <header>
          <h2 ref={tieuDe} tabIndex={-1}>
            Phiếu chờ duyệt
          </h2>
          <p role="status">{bao}</p>
        </header>
        {ds.map((p) => (
          <article key={p.ma}>
            <div>
              <b>{p.ma}</b>
              <p>
                {p.ncc}, {p.kho}
              </p>
            </div>
            <button
              type="button"
              className="nut"
              aria-label={"Sửa " + p.ma}
              onClick={() => datMo({ viec: "sua", p })}
            >
              <Pencil />
              Sửa
            </button>
            <button
              type="button"
              className="nut"
              aria-label={"Xoá " + p.ma}
              onClick={() => datMo({ viec: "xoa", p })}
            >
              <Trash2 />
              Xoá
            </button>
          </article>
        ))}
        {!ds.length && <p className="het">Không còn phiếu nào chờ duyệt.</p>}
      </section>
      {mo?.viec === "sua" && (
        <Hop
          tieuDe={"Sửa phiếu " + mo.p.ma}
          moTa="Đổi kho nhận hàng. Phiếu vẫn ở trạng thái chờ duyệt."
          onDong={dong}
        >
          <form onSubmit={luu}>
            <label>
              Kho nhận
              <select name="kho" className="o" data-dau defaultValue={mo.p.kho}>
                {kho.map((k) => (
                  <option key={k}>{k}</option>
                ))}
              </select>
            </label>
            {loi && (
              <p className="loi" role="alert">
                {loi}
              </p>
            )}
            <footer>
              <button type="button" className="nut" onClick={dong}>
                Huỷ
              </button>
              <button type="submit" className="nut" data-kieu="chinh" aria-disabled={dang}>
                {dang && <LoaderCircle className="quay" />}
                {dang ? "Đang lưu" : "Lưu"}
              </button>
            </footer>
          </form>
        </Hop>
      )}
      {mo?.viec === "xoa" && (
        <Hop
          hoiLai
          tinh={moSan}
          tieuDe={"Xoá phiếu " + mo.p.ma + "?"}
          moTa={"Phiếu của " + mo.p.ncc + " sẽ bị xoá và không lấy lại được."}
          onDong={dong}
        >
          {loi && (
            <p className="loi" role="alert">
              {loi}
            </p>
          )}
          <footer>
            <button type="button" className="nut" data-dau onClick={dong}>
              Giữ lại
            </button>
            <button
              type="button"
              className="nut"
              data-kieu="xoa"
              aria-disabled={dang}
              onClick={xoa}
            >
              {dang ? <LoaderCircle className="quay" /> : <Trash2 />}
              {dang ? "Đang xoá" : "Xoá phiếu"}
            </button>
          </footer>
        </Hop>
      )}
      <style>{`
.t365-hop {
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
  padding: 16px;
  & section { max-width: 720px; margin: 0 auto; border: 1px solid var(--vien); border-radius: 12px; background: var(--the); }
  & header { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 4px 16px; padding: 16px; }
  & h2 { font-size: 16px; font-weight: 600; line-height: 24px; outline-offset: 4px; }
  & header p, & article p { color: var(--phu); }
  & article { display: flex; align-items: center; gap: 8px; padding: 12px 16px; border-top: 1px solid var(--vien); }
  & article div { flex: 1; min-width: 0; }
  & b { font-weight: 600; }
  & .het { padding: 24px 16px; border-top: 1px solid var(--vien); color: var(--phu); text-align: center; }
  & .nen { position: fixed; inset: 0; z-index: 60; container-type: inline-size; display: grid; place-items: center; padding: 16px; background: var(--color-overlay,#0c2b2f85); animation: t365-hien .15s ease-out; }
  & .hop { position: relative; display: grid; gap: 8px; width: 100%; max-width: 440px; max-height: 100%; padding: 24px; overflow-y: auto; overscroll-behavior: contain; border-radius: 12px; background: var(--the); box-shadow: 0 24px 64px #0c2b2f38; outline: none; }
  & .hop h2 { padding-right: 32px; }
  & .hop > p { color: var(--phu); text-wrap: pretty; }
  & .dong { position: absolute; top: 8px; right: 8px; display: grid; place-items: center; width: 44px; height: 44px; border-radius: 12px; color: var(--phu); }
  & .dong:hover { background: var(--mo); }
  & form { display: grid; gap: 8px; margin-top: 8px; }
  & label { display: grid; gap: 4px; font-weight: 500; }
  & .o { width: 100%; height: 42px; padding: 0 12px; border: 1px solid var(--vien-o); border-radius: 12px; background: var(--the); font-weight: 400; }
  & .loi { color: var(--do) !important; }
  & .hop footer { display: flex; justify-content: flex-end; gap: 8px; margin-top: 8px; }
  @container (max-width: 640px) {
    article { flex-wrap: wrap; }
    article div { flex-basis: 100%; }
    article .nut { flex: 1; }
    .nen { place-items: end stretch; padding: 16px 0 0; }
    .hop { max-width: none; padding: 24px 16px calc(16px + env(safe-area-inset-bottom)); border-radius: 12px 12px 0 0; }
    .hop footer .nut { flex: 1; }
    .o { height: 44px; font-size: 16px; }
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
}
@keyframes t365-quay { to { rotate: 1turn; } }
@keyframes t365-hien { from { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .t365-hop * { animation-duration: 0s !important; transition: none !important; }
}
`}</style>
    </div>
  )
}
