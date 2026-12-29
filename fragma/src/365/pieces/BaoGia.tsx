import { useId, useRef, useState, type FormEvent } from "react"
import { CircleCheck, LoaderCircle, Phone, TriangleAlert } from "lucide-react"

export type YeuCau = { ten: string; sdt: string; xe: string; nhuCau: string; ghiChu: string }
const soDep = (s: string) =>
  s.length === 10
    ? s.replace(/(\d{4})(\d{3})(\d{3})/, "$1 $2 $3")
    : s.replace(/^(1[89]00)(\d+)$/, "$1 $2")

const LOI_SDT = "Nhập 10 số bắt đầu bằng 0, hoặc +84 và 9 số."
const saiSdt = (v: string) =>
  !/^0\d{9}$/.test(v.replace(/[\s.-]/g, "").replace(/^\+84/, "0"))

/** `onGui` gọi máy chủ của web; ném lỗi thì giữ nguyên chữ đã nhập và mời khách gọi hotline. Bản xem thử không gửi đi đâu. */
export default function BaoGia({
  tieuDe = "Nhận báo giá theo xe",
  loiMoi = "Điền thông tin xe, nhân viên gọi lại báo giá.",
  dienThoai = "0365365911",
  nhuCau = ["Nâng cấp đèn", "Dán phim", "Dán PPF", "Camera"],
  onGui = () => new Promise((xong) => setTimeout(xong, 800)),
}: {
  tieuDe?: string
  loiMoi?: string
  dienThoai?: string
  nhuCau?: string[]
  onGui?: (y: YeuCau) => Promise<unknown>
} = {}) {
  const id = useId()
  const form = useRef<HTMLFormElement>(null)
  const xongRef = useRef<HTMLDivElement>(null)
  const [loi, baoLoi] = useState<{ ten?: string; sdt?: string }>({})
  const [buoc, dat] = useState<"nhap" | "dang" | "xong" | "hong">("nhap")
  const [so, luuSo] = useState("")
  async function gui(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (buoc === "dang") return
    const y = Object.fromEntries(new FormData(e.currentTarget)) as YeuCau
    y.sdt = y.sdt.replace(/[\s.-]/g, "").replace(/^\+84/, "0")
    const l: typeof loi = {}
    if (!y.ten.trim()) l.ten = "Nhập tên để nhân viên tiện xưng hô"
    if (saiSdt(y.sdt)) l.sdt = LOI_SDT
    baoLoi(l)
    const dau = Object.keys(l)[0]
    if (dau) {
      ;(form.current?.elements.namedItem(dau) as HTMLElement | null)?.focus()
      return
    }
    dat("dang")
    try {
      await onGui(y)
      luuSo(y.sdt)
      dat("xong")
      setTimeout(() => xongRef.current?.focus())
    } catch {
      dat("hong")
    }
  }
  const goi = (
    <a className="goi" href={"tel:" + dienThoai}>
      <Phone />
      {soDep(dienThoai)}
    </a>
  )
  return (
    <div className="t365-bao-gia">
      <section
        // Giữ focus ở ô đang gõ khi bấm nút, link, ô chọn: câu lỗi hiện ra không đẩy chỗ bấm đi mất.
        onMouseDown={(e) => {
          if ((e.target as Element).closest("button, a, .nhu-cau label")) e.preventDefault()
        }}
      >
        <header>
          <h2>{tieuDe}</h2>
          <p>{loiMoi}</p>
          <p className="gap">Cần gấp, gọi {goi}</p>
        </header>
        {buoc === "xong" ? (
          <div className="xong" ref={xongRef} tabIndex={-1} role="status">
            <CircleCheck />
            <b>Đã nhận yêu cầu</b>
            <p>Nhân viên sẽ gọi số {soDep(so)}.</p>
            <button type="button" className="nut" onClick={() => dat("nhap")}>
              Gửi yêu cầu khác
            </button>
          </div>
        ) : (
          <form ref={form} noValidate onSubmit={gui}>
            <div className="truong">
              <label htmlFor={id + "t"}>
                Họ tên <i aria-hidden="true">*</i>
              </label>
              <input
                id={id + "t"}
                className="o"
                name="ten"
                autoComplete="name"
                required
                aria-invalid={!!loi.ten}
                aria-describedby={loi.ten && id + "tl"}
              />
              {loi.ten && (
                <p className="loi" id={id + "tl"}>
                  {loi.ten}
                </p>
              )}
            </div>
            <div className="truong">
              <label htmlFor={id + "s"}>
                Số điện thoại <i aria-hidden="true">*</i>
              </label>
              <input
                id={id + "s"}
                className="o"
                name="sdt"
                type="tel"
                autoComplete="tel"
                required
                aria-invalid={!!loi.sdt}
                aria-describedby={loi.sdt && id + "sl"}
                onBlur={(e) => {
                  const v = e.target.value
                  if (v) baoLoi((l) => ({ ...l, sdt: saiSdt(v) ? LOI_SDT : undefined }))
                }}
                onChange={(e) => {
                  if (loi.sdt && !saiSdt(e.target.value))
                    baoLoi((l) => ({ ...l, sdt: undefined }))
                }}
              />
              {loi.sdt && (
                <p className="loi" id={id + "sl"} role="alert">
                  {loi.sdt}
                </p>
              )}
            </div>
            <div className="truong rong">
              <label htmlFor={id + "x"}>Dòng xe, đời xe</label>
              <input id={id + "x"} className="o" name="xe" placeholder="Ví dụ: Mazda CX-5 2025" />
            </div>
            <fieldset className="rong nhu-cau">
              <legend className="nhan">Bạn cần làm gì?</legend>
              <div>
                {nhuCau.map((n, i) => (
                  <label key={n}>
                    <input type="radio" name="nhuCau" value={n} defaultChecked={!i} />
                    {n}
                  </label>
                ))}
              </div>
            </fieldset>
            <div className="truong rong ghi-chu">
              <label htmlFor={id + "g"}>Ghi chú</label>
              <textarea id={id + "g"} className="o" name="ghiChu" rows={2} maxLength={500} />
            </div>
            {buoc === "hong" && (
              <p className="hong rong" role="alert">
                <TriangleAlert />
                <span>Chưa gửi được. Bấm gửi lại, hoặc gọi {goi}</span>
              </p>
            )}
            <button
              type="submit"
              className="nut rong"
              data-kieu="chinh"
              aria-disabled={buoc === "dang"}
            >
              {buoc === "dang" && <LoaderCircle className="quay" />}
              {buoc === "dang" ? "Đang gửi" : "Nhận báo giá"}
            </button>
          </form>
        )}
      </section>
      <style>{`
.t365-bao-gia {
  --chinh: var(--color-primary,#d0161d);
  --dam: var(--color-primary-hover,#c1141b);
  --nhat: var(--color-primary-soft,#fdf0f0);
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
  background: var(--the);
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
  align-items: center;
  padding: 16px;
  & section { display: grid; grid-template-columns: minmax(0, 2fr) minmax(0, 3fr); gap: 32px; width: 100%; max-width: 960px; margin: 0 auto; padding: 24px; border: 1px solid var(--vien); border-radius: 12px; background: var(--nhat); }
  & h2 { font-size: 24px; font-weight: 600; line-height: 32px; text-wrap: balance; }
  & header p { margin-top: 8px; font-size: 16px; line-height: 24px; text-wrap: pretty; }
  & .goi { display: inline-flex; align-items: center; gap: 4px; min-height: 24px; color: var(--dam); font-weight: 600; font-variant-numeric: tabular-nums; white-space: nowrap; }
  & .goi:hover { text-decoration: underline; text-underline-offset: 4px; }
  & form { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
  & .rong { grid-column: 1 / -1; }
  & legend { padding: 0; }
  & .nhu-cau { min-width: 0; }
  & .nhu-cau div { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 4px; }
  & .nhu-cau label { display: flex; align-items: center; gap: 8px; min-height: 44px; padding: 0 12px; border: 1px solid var(--vien-o); border-radius: 12px; background: var(--the); cursor: pointer; }
  & .nhu-cau label:has(:checked) { border-color: var(--dam); box-shadow: inset 0 0 0 1px var(--dam); }
  & .nhu-cau label:has(:focus-visible) { outline: 3px solid color-mix(in srgb, var(--dam) 60%, transparent); outline-offset: 1px; }
  & .nhu-cau input { width: 16px; height: 16px; outline: none; accent-color: var(--dam); }
  & .hong { display: flex; gap: 8px; color: var(--do); }
  & .hong svg { margin-top: 2px; }
  & .xong { display: grid; place-content: center; justify-items: center; gap: 8px; min-height: 280px; border-radius: 12px; background: var(--the); text-align: center; }
  & .xong > svg { width: 32px; height: 32px; color: var(--color-success,#16a34a); }
  & .xong b { font-size: 16px; font-weight: 600; }
  & .xong .nut { margin-top: 8px; }
  @container (max-width: 720px) {
    section { grid-template-columns: minmax(0, 1fr); gap: 16px; padding: 16px; }
    h2 { font-size: 20px; line-height: 28px; }
    header p { margin-top: 4px; font-size: 14px; line-height: 20px; }
  }
  @container (max-width: 480px) {
    form { grid-template-columns: minmax(0, 1fr); }
    .nhu-cau label { flex: 1 1 40%; padding: 0 8px; white-space: nowrap; }
  }

  & .truong { display: grid; align-content: start; gap: 4px; min-width: 0; }
  & label, & .nhan { font-weight: 500; }
  & label i { color: var(--do); font-style: normal; }
  & .o { width: 100%; min-width: 0; height: 42px; padding: 0 12px; border: 1px solid var(--vien-o); border-radius: 12px; background: var(--the); box-shadow: 0 1px 2px #1018280d; transition: border-color .15s, box-shadow .15s; }
  & textarea.o { display: block; height: auto; padding: 8px 12px; resize: vertical; }
  & .o::placeholder { color: var(--phu); opacity: 1; }
  & .o:hover { border-color: var(--phu); }
  & .o:focus { border-color: var(--dam); outline: none; box-shadow: 0 0 0 3px color-mix(in srgb, var(--dam) 30%, transparent); }
  & .o[aria-invalid="true"] { border-color: var(--do); }
  & .o[aria-invalid="true"]:focus { box-shadow: 0 0 0 3px color-mix(in srgb, var(--do) 25%, transparent); }
  & .o:disabled, & .o:read-only:not(select) { border-color: var(--vien); background: var(--mo); box-shadow: none; }
  & .goi-y { color: var(--phu); font-size: 13px; }
  & .loi { color: var(--do); font-size: 13px; }
  @container (max-width: 640px) { .o { height: 44px; font-size: 16px; } }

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

  & form > .nut { min-height: 48px; font-size: 16px; }
}
@keyframes t365-quay { to { rotate: 1turn; } }
@media (prefers-reduced-motion: reduce) {
  .t365-bao-gia * { animation-duration: 0s !important; transition: none !important; }
}
`}</style>
    </div>
  )
}
