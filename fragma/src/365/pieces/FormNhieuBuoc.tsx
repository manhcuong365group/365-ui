import { useEffect, useRef, useState } from "react"
import { ArrowLeft, ArrowRight, Check, CircleCheck, FilePlus2, LoaderCircle } from "lucide-react"

type Du = { khach: string; sdt: string; xe: string; viec: string; ngay: string; ghiChu: string }
const TRONG: Du = { khach: "", sdt: "", xe: "", viec: "", ngay: "", ghiChu: "" }
type O = {
  ten: keyof Du
  nhan: string
  loai?: string
  chon?: string[]
  dai?: boolean
  goiY?: string
  kiem?: (v: string) => string
}
const batBuoc = (chu: string) => (v: string) => (v.trim() ? "" : chu)
const BUOC: { ten: string; o: O[] }[] = [
  {
    ten: "Khách",
    o: [
      { ten: "khach", nhan: "Tên khách", kiem: batBuoc("Nhập tên khách") },
      {
        ten: "sdt",
        nhan: "Số điện thoại",
        loai: "tel",
        goiY: "10 số, ví dụ 0900 000 000",
        kiem: (v) =>
          /^0\d{9}$/.test(v.replace(/[\s.-]/g, "")) ? "" : "Số điện thoại cần đủ 10 số",
      },
      { ten: "xe", nhan: "Dòng xe và năm", dai: true, kiem: batBuoc("Nhập dòng xe") },
    ],
  },
  {
    ten: "Việc cần làm",
    o: [
      {
        ten: "viec",
        nhan: "Việc",
        chon: ["Dán phim cách nhiệt", "Lắp camera hành trình", "Độ bi LED"],
        kiem: batBuoc("Chọn việc cần làm"),
      },
      { ten: "ngay", nhan: "Ngày hẹn", loai: "date", kiem: batBuoc("Chọn ngày hẹn") },
      { ten: "ghiChu", nhan: "Ghi chú", loai: "textarea", dai: true },
    ],
  },
]

/** Form tạo phiếu ba bước: từng bước kiểm rồi mới đi tiếp, bước cuối xem lại. Quay lại không mất chữ đã nhập. */
export default function FormNhieuBuoc({
  tieuDe = "Tạo phiếu việc",
  onLuu,
}: { tieuDe?: string; onLuu?: (du: Du) => void | Promise<void> } = {}) {
  const [buoc, sang] = useState(0)
  const [du, dat] = useState(TRONG)
  const [loi, bao] = useState<Partial<Du>>({})
  const [luu, ghi] = useState<"" | "dang" | "xong" | "hong">("")
  const than = useRef<HTMLDivElement>(null)
  const daQua = useRef(false)
  const cuoi = buoc === BUOC.length
  useEffect(() => {
    if (daQua.current) than.current?.querySelector<HTMLElement>("h2")?.focus()
  }, [buoc, luu === "xong"])
  function di(n: number) {
    daQua.current = true
    sang(n)
  }
  async function tiep() {
    if (luu === "dang") return
    if (!cuoi) {
      const sai = Object.fromEntries(
        BUOC[buoc].o.map((o) => [o.ten, o.kiem?.(du[o.ten]) ?? ""]).filter(([, l]) => l),
      )
      bao(sai)
      const dau = Object.keys(sai)[0]
      if (dau) return than.current?.querySelector<HTMLElement>(`[name="${dau}"]`)?.focus()
      return di(buoc + 1)
    }
    ghi("dang")
    try {
      await (onLuu ? onLuu(du) : new Promise((r) => setTimeout(r, 700)))
      ghi("xong")
    } catch {
      ghi("hong")
    }
  }
  return (
    <div className="t365-form-buoc">
      <section className="khung">
        <h1>
          <FilePlus2 />
          {tieuDe}
        </h1>
        <ol className="buoc">
          {[...BUOC.map((b) => b.ten), "Xem lại"].map((t, i) => (
            <li
              key={t}
              data-xong={i < buoc || luu === "xong"}
              aria-current={i === buoc && luu !== "xong" ? "step" : undefined}
            >
              <b>{i < buoc || luu === "xong" ? <Check /> : i + 1}</b>
              {t}
            </li>
          ))}
        </ol>
        <div ref={than}>
          {luu === "xong" ? (
            <div className="xong" role="status">
              <CircleCheck />
              <h2 tabIndex={-1}>Đã tạo phiếu</h2>
              <p>
                {du.khach}, {du.viec.toLowerCase()}, hẹn {du.ngay.split("-").reverse().join("/")}
              </p>
              <button type="button" className="nut" onClick={() => (dat(TRONG), ghi(""), di(0))}>
                Tạo phiếu khác
              </button>
            </div>
          ) : (
            <form noValidate onSubmit={(e) => (e.preventDefault(), tiep())}>
              <h2 tabIndex={-1}>{cuoi ? "Xem lại trước khi lưu" : BUOC[buoc].ten}</h2>
              {!cuoi && (
                <div className="o">
                  {BUOC[buoc].o.map((o) => {
                    const sai = loi[o.ten]
                    const chung = {
                      id: "fb-" + o.ten,
                      name: o.ten,
                      value: du[o.ten],
                      "aria-invalid": !!sai,
                      "aria-describedby": sai || o.goiY ? "fb-" + o.ten + "-l" : undefined,
                      onChange: (e: { target: { value: string } }) => (
                        dat({ ...du, [o.ten]: e.target.value }),
                        bao({ ...loi, [o.ten]: "" })
                      ),
                    }
                    return (
                      <div key={o.ten} data-dai={!!o.dai}>
                        <label htmlFor={chung.id}>
                          {o.nhan}
                          {!o.kiem && <small> (không bắt buộc)</small>}
                        </label>
                        {o.chon ? (
                          <select {...chung}>
                            <option value="">Chọn</option>
                            {o.chon.map((c) => (
                              <option key={c}>{c}</option>
                            ))}
                          </select>
                        ) : o.loai === "textarea" ? (
                          <textarea {...chung} rows={3} />
                        ) : (
                          <input {...chung} type={o.loai ?? "text"} autoComplete="off" />
                        )}
                        {(sai || o.goiY) && (
                          <p id={chung["aria-describedby"]} data-loi={!!sai}>
                            {sai || o.goiY}
                          </p>
                        )}
                      </div>
                    )
                  })}
                </div>
              )}
              {cuoi && (
                <dl>
                  {BUOC.flatMap((b, i) =>
                    b.o.map((o) => (
                      <div key={o.ten}>
                        <dt>{o.nhan}</dt>
                        <dd>
                          {o.loai === "date"
                            ? du[o.ten].split("-").reverse().join("/")
                            : du[o.ten] || "Không có"}
                        </dd>
                        <button type="button" aria-label={"Sửa " + o.nhan} onClick={() => di(i)}>
                          Sửa
                        </button>
                      </div>
                    )),
                  )}
                </dl>
              )}
              {luu === "hong" && (
                <p className="hong" role="alert">
                  Chưa lưu được. Chữ đã nhập vẫn còn, bấm Lưu phiếu để thử lại.
                </p>
              )}
              <footer>
                {buoc > 0 && (
                  <button type="button" className="nut" onClick={() => di(buoc - 1)}>
                    <ArrowLeft />
                    Quay lại
                  </button>
                )}
                <button
                  type="submit"
                  className="nut"
                  data-kieu="chinh"
                  aria-disabled={luu === "dang"}
                >
                  {luu === "dang" ? (
                    <>
                      <LoaderCircle className="quay" />
                      Đang lưu
                    </>
                  ) : cuoi ? (
                    <>
                      <Check />
                      Lưu phiếu
                    </>
                  ) : (
                    <>
                      Tiếp theo
                      <ArrowRight />
                    </>
                  )}
                </button>
              </footer>
            </form>
          )}
        </div>
      </section>
      <style>{`

.t365-form-buoc {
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
  & > section { width: min(100%, 760px); }
  & .khung { overflow: hidden; border: 1px solid var(--vien); border-radius: 12px; background: var(--the); box-shadow: 0 1px 2px #1018280a; }
  & ol { margin: 0; padding: 0; list-style: none; }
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
  & .nut { min-height: 44px; }
  align-content: center;
  padding: 24px;
  & h1 { display: flex; align-items: center; gap: 10px; margin: 0; padding: 20px 24px 0; font-size: 20px; font-weight: 600; line-height: 28px; }
  & h1 svg { width: 22px; height: 22px; color: var(--dam); }
  & h2 { font-size: 16px; font-weight: 600; line-height: 24px; outline: none; }
  & .buoc { display: flex; gap: 8px; padding: 16px 24px; border-bottom: 1px solid var(--vien); }
  & .buoc li { display: flex; flex: 1; align-items: center; gap: 8px; color: var(--phu); font-weight: 500; }
  & .buoc li:last-child { flex: none; }
  & .buoc li:not(:last-child)::after { content: ""; flex: 1; border-top: 2px solid var(--vien); }
  & .buoc b { display: grid; flex: none; place-items: center; width: 28px; height: 28px; border: 1px solid var(--vien-o); border-radius: 50%; font-size: 13px; font-weight: 600; }
  & .buoc [aria-current] { color: var(--chu); font-weight: 600; }
  & .buoc [aria-current] b { border-color: var(--dam); color: var(--dam); }
  & .buoc [data-xong="true"] b { border-color: transparent; background: var(--nut); color: var(--tren); }
  & form { padding: 20px 24px 24px; }
  & .o { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; margin-top: 16px; }
  & [data-dai="true"] { grid-column: 1 / -1; }
  & label { display: block; margin-bottom: 4px; font-weight: 600; }
  & label small { color: var(--phu); font-size: 13px; font-weight: 400; }
  & :is(input, select, textarea) { width: 100%; min-height: 44px; padding: 0 12px; border: 1px solid var(--vien-o); border-radius: 12px; background: var(--the); }
  & textarea { padding-block: 10px; resize: vertical; }
  & [aria-invalid="true"] { border-color: var(--do); }
  & .o p { margin-top: 4px; color: var(--phu); font-size: 13px; }
  & .o p[data-loi="true"] { color: var(--do); }
  & dl { margin-top: 12px; border: 1px solid var(--vien); border-radius: 12px; }
  & dl div { display: grid; grid-template-columns: 160px minmax(0, 1fr) auto; align-items: center; gap: 12px; padding: 0 4px 0 16px; }
  & dl div + div { border-top: 1px solid var(--vien); }
  & dt { color: var(--phu); }
  & dd { font-weight: 500; overflow-wrap: anywhere; }
  & dl button { min-width: 44px; min-height: 44px; padding: 0 12px; border-radius: 8px; color: var(--dam); font-weight: 600; }
  & dl button:hover { background: var(--mo); }
  & .hong { margin-top: 16px; padding: 10px 16px; border-radius: 12px; background: #fee2e2; color: #991b1b; }
  & footer { display: flex; justify-content: flex-end; gap: 8px; margin-top: 24px; }
  & .xong { display: grid; justify-items: center; gap: 8px; padding: 48px 24px; text-align: center; }
  & .xong > svg { width: 44px; height: 44px; color: #15803d; }
  & .xong .nut { margin-top: 12px; }
  @container (max-width: 640px) {
    h1 { padding: 16px 16px 0; }
    .buoc { padding: 12px 16px; }
    .buoc li:not([aria-current]) { font-size: 0; gap: 0; }
    .buoc li:not(:last-child)::after { margin-left: 8px; }
    form { padding: 16px; }
    .o { grid-template-columns: minmax(0, 1fr); gap: 12px; }
    :is(input, select, textarea) { font-size: 16px; }
    dl div { grid-template-columns: 104px minmax(0, 1fr) auto; }
    footer .nut { flex: 1; }
  }
  @media (max-width: 640px) { & { padding: 12px; } }
}
@keyframes t365-quay { to { rotate: 1turn; } }
@media (prefers-reduced-motion: reduce) {
  .t365-form-buoc * { animation-duration: 0s !important; transition: none !important; }
}
`}</style>
    </div>
  )
}
