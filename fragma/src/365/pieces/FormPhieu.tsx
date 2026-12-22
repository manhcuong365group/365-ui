import { useId, useRef, useState, type FormEvent, type ReactNode } from "react"
import { CircleCheck, LoaderCircle, TriangleAlert } from "lucide-react"

/** Nhãn, ô nhập, gợi ý và câu lỗi. Hàm con nhận sẵn các thuộc tính nối nhãn và lỗi cho trình đọc màn hình. */
export function Truong({
  nhan,
  batBuoc,
  goiY,
  loi,
  children,
}: {
  nhan: string
  batBuoc?: boolean
  goiY?: string
  loi?: string
  children: (o: {
    id: string
    className: string
    "aria-invalid": boolean
    "aria-describedby"?: string
    required?: boolean
  }) => ReactNode
}) {
  const id = useId()
  return (
    <div className="truong">
      <label htmlFor={id}>
        {nhan} {batBuoc && <i aria-hidden="true">*</i>}
      </label>
      {children({
        id,
        className: "o",
        "aria-invalid": !!loi,
        "aria-describedby": loi || goiY ? id + "p" : undefined,
        required: batBuoc,
      })}
      {(loi || goiY) && (
        <p id={id + "p"} className={loi ? "loi" : "goi-y"}>
          {loi || goiY}
        </p>
      )}
    </div>
  )
}

type Loi = Partial<Record<"ncc" | "ngay" | "soLuong" | "donGia", string>>
const so = (s: string) => Number(s.replace(/\./g, ""))
const chamNghin = (s: string) =>
  s
    .replace(/\D/g, "")
    .replace(/^0+(?=\d)/, "")
    .replace(/\B(?=(\d{3})+$)/g, ".")
function ngayDung(s: string) {
  const [d, m, y] = s.split("/").map(Number)
  const t = new Date(y, m - 1, d)
  return /^\d{2}\/\d{2}\/\d{4}$/.test(s) && t.getDate() === d && t.getMonth() === m - 1
}

/** `onLuu` gửi lên máy chủ; ném lỗi thì giữ nguyên chữ đã nhập và hiện câu báo. */
export default function FormPhieu({
  ma = "PN-1025",
  nhaCungCap = ["Vật tư Minh An", "Phụ tùng Hải Đăng", "Thiết bị Tân Phú"],
  kho = ["Kho Hà Nội", "Kho Đà Nẵng", "Kho Sài Gòn"],
  khoa = false,
  onLuu = () => new Promise((xong) => setTimeout(xong, 800)),
}: {
  ma?: string
  nhaCungCap?: string[]
  kho?: string[]
  /** Khoá cả form, ví dụ phiếu đã duyệt. */
  khoa?: boolean
  onLuu?: (phieu: Record<string, FormDataEntryValue>) => Promise<unknown>
} = {}) {
  const [loi, baoLoi] = useState<Loi>({})
  const [soLuong, datSoLuong] = useState("20")
  const [donGia, datDonGia] = useState("1.250.000")
  const [buoc, dat] = useState<"nhap" | "dang" | "xong" | "hong">("nhap")
  const form = useRef<HTMLFormElement>(null)
  async function luu(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (buoc === "dang") return
    const p = Object.fromEntries(new FormData(e.currentTarget))
    const l: Loi = {}
    if (!p.ncc) l.ncc = "Chọn nhà cung cấp"
    if (!ngayDung(String(p.ngay))) l.ngay = "Nhập ngày dạng 22/12/2026"
    if (!so(soLuong)) l.soLuong = "Số lượng phải lớn hơn 0"
    if (!so(donGia)) l.donGia = "Đơn giá phải lớn hơn 0"
    baoLoi(l)
    const dau = Object.keys(l)[0]
    if (dau) {
      dat("nhap")
      ;(form.current?.elements.namedItem(dau) as HTMLElement | null)?.focus()
      return
    }
    dat("dang")
    try {
      await onLuu(p)
      dat("xong")
    } catch {
      dat("hong")
    }
  }
  return (
    <div className="t365-phieu">
      <form
        ref={form}
        noValidate
        onSubmit={luu}
        onReset={() => {
          baoLoi({})
          datSoLuong("")
          datDonGia("")
          dat("nhap")
        }}
      >
        <header>
          <h2>Tạo phiếu nhập</h2>
          <p>{khoa ? "Phiếu đã duyệt nên không sửa được." : "Ô có dấu * là bắt buộc."}</p>
        </header>
        <fieldset disabled={khoa}>
          <Truong nhan="Mã phiếu" goiY="Hệ thống tự cấp">
            {(o) => <input {...o} name="ma" value={ma} readOnly />}
          </Truong>
          <Truong nhan="Nhà cung cấp" batBuoc loi={loi.ncc}>
            {(o) => (
              <select {...o} name="ncc" defaultValue="">
                <option value="">Chọn nhà cung cấp</option>
                {nhaCungCap.map((x) => (
                  <option key={x}>{x}</option>
                ))}
              </select>
            )}
          </Truong>
          <Truong nhan="Ngày nhập" batBuoc loi={loi.ngay}>
            {(o) => (
              <input
                {...o}
                name="ngay"
                inputMode="numeric"
                placeholder="dd/mm/yyyy"
                defaultValue="22/12/2026"
              />
            )}
          </Truong>
          <Truong nhan="Kho nhận">
            {(o) => (
              <select {...o} name="kho">
                {kho.map((x) => (
                  <option key={x}>{x}</option>
                ))}
              </select>
            )}
          </Truong>
          <Truong nhan="Số lượng" batBuoc loi={loi.soLuong}>
            {(o) => (
              <input
                {...o}
                name="soLuong"
                inputMode="numeric"
                value={soLuong}
                onChange={(e) => datSoLuong(chamNghin(e.target.value))}
              />
            )}
          </Truong>
          <Truong nhan="Đơn giá (đ)" batBuoc loi={loi.donGia}>
            {(o) => (
              <input
                {...o}
                name="donGia"
                inputMode="numeric"
                value={donGia}
                onChange={(e) => datDonGia(chamNghin(e.target.value))}
              />
            )}
          </Truong>
          <div className="rong">
            <Truong nhan="Ghi chú">
              {(o) => (
                <textarea
                  {...o}
                  name="ghiChu"
                  rows={2}
                  maxLength={500}
                  placeholder="Ví dụ: hàng giao thiếu 2 thùng"
                />
              )}
            </Truong>
          </div>
        </fieldset>
        <footer>
          <p role="status" data-buoc={buoc}>
            {buoc === "xong" ? (
              <>
                <CircleCheck /> Đã lưu phiếu {ma}
              </>
            ) : buoc === "hong" ? (
              <>
                <TriangleAlert /> Chưa lưu được. Kiểm tra mạng rồi bấm Lưu phiếu lại.
              </>
            ) : (
              <>
                Thành tiền{" "}
                <b>{((so(soLuong) || 0) * (so(donGia) || 0)).toLocaleString("vi-VN")} đ</b>
              </>
            )}
          </p>
          <button type="reset" className="nut" disabled={khoa}>
            Xoá trắng
          </button>
          <button
            type="submit"
            className="nut"
            data-kieu="chinh"
            disabled={khoa}
            aria-disabled={buoc === "dang"}
          >
            {buoc === "dang" && <LoaderCircle className="quay" />}
            {buoc === "dang" ? "Đang lưu" : "Lưu phiếu"}
          </button>
        </footer>
      </form>
      <style>{`
.t365-phieu {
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
  & form { max-width: 1024px; margin: 0 auto; border: 1px solid var(--vien); border-radius: 12px; background: var(--the); }
  & header { padding: 16px 16px 0; }
  & h2 { font-size: 16px; font-weight: 600; line-height: 24px; }
  & header p { color: var(--phu); }
  & fieldset { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px 16px; min-width: 0; padding: 16px; }
  & .rong { grid-column: 1 / -1; }
  & footer { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; padding: 12px 16px; border-top: 1px solid var(--vien); }
  & footer p { display: flex; flex: 1 1 200px; align-items: center; gap: 8px; color: var(--phu); }
  & footer b { color: var(--chu); font-weight: 600; font-variant-numeric: tabular-nums; }
  & [data-buoc="xong"] { color: var(--chu); }
  & [data-buoc="xong"] svg { color: var(--color-success,#16a34a); }
  & [data-buoc="hong"] { color: var(--do); }
  @container (min-width: 800px) { fieldset { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
  @container (max-width: 480px) {
    fieldset { grid-template-columns: minmax(0, 1fr); }
    footer .nut { flex: 1; }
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
}
@keyframes t365-quay { to { rotate: 1turn; } }
@media (prefers-reduced-motion: reduce) {
  .t365-phieu * { animation-duration: 0s !important; transition: none !important; }
}
`}</style>
    </div>
  )
}
