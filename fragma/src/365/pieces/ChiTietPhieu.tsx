import { useState } from "react"
import {
  ArrowLeft,
  Check,
  CircleCheck,
  FileText,
  History,
  Package,
  Printer,
  Send,
  User,
} from "lucide-react"

type Mon = { ten: string; so: number; gia: number }
type Viec = { ai: string; chu: string; luc: string }
// Dữ liệu mẫu: khách, nhân viên, món và giá đều là ví dụ.
const MON: Mon[] = [
  { ten: "Phim kính lái (mẫu)", so: 1, gia: 3200000 },
  { ten: "Phim sườn và lưng (mẫu)", so: 1, gia: 4700000 },
  { ten: "Công dán", so: 1, gia: 0 },
]
const LICH_SU: Viec[] = [
  { ai: "Nhân viên 1", chu: "gửi phiếu chờ duyệt", luc: "22/12/2026 09:40" },
  { ai: "Nhân viên 2", chu: "thêm món Phim sườn và lưng", luc: "22/12/2026 09:12" },
  { ai: "Nhân viên 1", chu: "tạo phiếu", luc: "22/12/2026 08:55" },
]
const tien = (n: number) => (n ? n.toLocaleString("vi-VN") + " đ" : "Không tính")

/** Trang chi tiết phiếu: việc chính ở đầu trang, món và tổng tiền, thông tin khách, ghi chú kèm lịch sử. */
export default function ChiTietPhieu({
  ma = "PV-1042",
  khach = { ten: "Khách mẫu A", dienThoai: "0900 000 000", xe: "Xe ví dụ, biển số mẫu" },
  tin = [
    { ten: "Người làm", chu: "Nhân viên 1" },
    { ten: "Hẹn giao", chu: "23/12/2026 16:00" },
    { ten: "Chi nhánh", chu: "Chi nhánh mẫu" },
  ],
  mon = MON,
  lichSu = LICH_SU,
  daDuyet = false,
  onDuyet,
}: {
  ma?: string
  khach?: { ten: string; dienThoai: string; xe: string }
  tin?: { ten: string; chu: string }[]
  mon?: Mon[]
  lichSu?: Viec[]
  daDuyet?: boolean
  onDuyet?: () => void | Promise<void>
} = {}) {
  const [duyet, dat] = useState<"" | "dang" | "xong" | "loi">(daDuyet ? "xong" : "")
  const [ghi, go] = useState("")
  const [viec, them] = useState(lichSu)
  const luu = (chu: string) => them((v) => [{ ai: "Bạn", chu, luc: "Vừa xong" }, ...v])
  async function bamDuyet() {
    if (duyet === "dang") return
    dat("dang")
    try {
      await onDuyet?.()
      dat("xong")
      luu("duyệt phiếu")
    } catch {
      dat("loi")
    }
  }
  return (
    <div className="t365-ct-phieu">
      <a className="ve" href="/phieu">
        <ArrowLeft />
        Danh sách phiếu
      </a>
      <header>
        <div>
          <h1>
            <FileText />
            Phiếu {ma}
          </h1>
          <mark data-xong={duyet === "xong"}>{duyet === "xong" ? "Đã duyệt" : "Chờ duyệt"}</mark>
        </div>
        <div className="nuts">
          <button type="button" className="nut" onClick={() => print()}>
            <Printer />
            In phiếu
          </button>
          {duyet !== "xong" && (
            <button
              type="button"
              className="nut"
              data-kieu="chinh"
              aria-disabled={duyet === "dang"}
              onClick={bamDuyet}
            >
              <Check />
              {duyet === "dang" ? "Đang duyệt" : "Duyệt phiếu"}
            </button>
          )}
        </div>
      </header>
      <p className="bao" role="status" data-loi={duyet === "loi"}>
        {duyet === "xong" && (
          <>
            <CircleCheck />
            Phiếu đã duyệt, thợ có thể bắt đầu.
          </>
        )}
        {duyet === "loi" && "Chưa duyệt được. Kiểm tra mạng rồi bấm lại."}
      </p>
      <div className="cot">
        <div>
          <section className="khung">
            <h2>
              <Package />
              Món trong phiếu
            </h2>
            <table>
              <thead>
                <tr>
                  <th>Món</th>
                  <th>SL</th>
                  <th>Đơn giá</th>
                  <th>Thành tiền</th>
                </tr>
              </thead>
              <tbody>
                {mon.map((m) => (
                  <tr key={m.ten}>
                    <td>{m.ten}</td>
                    <td>{m.so}</td>
                    <td>{tien(m.gia)}</td>
                    <td>{tien(m.gia * m.so)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="tong">
              Tổng cộng<b>{tien(mon.reduce((s, m) => s + m.gia * m.so, 0))}</b>
            </p>
          </section>
          <section className="khung">
            <h2>
              <History />
              Ghi chú và lịch sử
            </h2>
            <form
              onSubmit={(e) => {
                e.preventDefault()
                if (ghi.trim()) (luu("ghi: " + ghi.trim()), go(""))
              }}
            >
              <input
                aria-label="Ghi chú"
                placeholder="Viết ghi chú cho phiếu"
                value={ghi}
                onChange={(e) => go(e.target.value)}
              />
              <button type="submit" className="nut">
                <Send />
                Ghi
              </button>
            </form>
            <ol>
              {viec.map((v, i) => (
                <li key={viec.length - i}>
                  <p>
                    <b>{v.ai}</b> {v.chu}
                  </p>
                  <time>{v.luc}</time>
                </li>
              ))}
            </ol>
          </section>
        </div>
        <aside>
          <section className="khung">
            <h2>
              <User />
              Khách
            </h2>
            <p className="ten">{khach.ten}</p>
            <a href={"tel:" + khach.dienThoai.replaceAll(" ", "")}>{khach.dienThoai}</a>
            <p>{khach.xe}</p>
          </section>
          <section className="khung">
            <h2>
              <FileText />
              Thông tin phiếu
            </h2>
            <dl>
              {tin.map((t) => (
                <div key={t.ten}>
                  <dt>{t.ten}</dt>
                  <dd>{t.chu}</dd>
                </div>
              ))}
            </dl>
          </section>
        </aside>
      </div>
      <style>{`

.t365-ct-phieu {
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
  padding: 16px 24px 24px;
  & .ve { display: inline-flex; align-items: center; gap: 8px; min-height: 44px; color: var(--phu); }
  & .ve:hover { color: var(--dam); }
  & header, & header > div, & h1, & h2 { display: flex; align-items: center; gap: 12px; }
  & header { flex-wrap: wrap; justify-content: space-between; }
  & h1 { gap: 10px; margin: 0; font-size: 20px; font-weight: 600; line-height: 28px; }
  & h1 svg { width: 22px; height: 22px; }
  & :is(h1, h2) svg { color: var(--dam); }
  & h2 { gap: 8px; padding: 14px 16px; font-weight: 600; }
  & mark { padding: 2px 10px; border-radius: 99px; background: #fef3c7; color: #854d0e; font-size: 13px; font-weight: 500; }
  & mark[data-xong="true"] { background: #dcfce7; color: #166534; }
  & .bao { display: flex; align-items: center; gap: 8px; margin-top: 12px; padding: 10px 16px; border-radius: 12px; background: #dcfce7; color: #166534; font-weight: 500; }
  & .bao:empty { display: none; }
  & .bao[data-loi="true"] { background: #fee2e2; color: #991b1b; }
  & .cot { display: grid; grid-template-columns: minmax(0, 1fr) 320px; align-items: start; gap: 16px; margin-top: 16px; }
  & .cot > * { display: grid; gap: 16px; }
  & table { width: 100%; border-collapse: collapse; }
  & th, & td { padding: 10px 16px; border-top: 1px solid var(--vien); text-align: right; font-variant-numeric: tabular-nums; }
  & th { color: var(--phu); font-size: 13px; font-weight: 500; }
  & :is(th, td):first-child { text-align: left; }
  & :is(th, td):not(:first-child) { white-space: nowrap; }
  & .tong { display: flex; justify-content: space-between; padding: 12px 16px; border-top: 1px solid var(--vien); font-weight: 600; }
  & .tong b { font-size: 16px; font-variant-numeric: tabular-nums; }
  & form { display: flex; gap: 8px; padding: 0 16px 16px; }
  & input { flex: 1; min-width: 0; min-height: 44px; padding: 0 12px; border: 1px solid var(--vien-o); border-radius: 12px; background: var(--the); }
  & ol li { position: relative; padding: 0 16px 16px 40px; }
  & ol li::before { content: ""; position: absolute; top: 6px; left: 18px; width: 8px; height: 8px; border-radius: 50%; background: var(--dam); }
  & ol li:not(:last-child)::after { content: ""; position: absolute; top: 18px; bottom: -2px; left: 21px; border-left: 2px solid var(--vien); }
  & ol p { overflow-wrap: anywhere; }
  & b, & .ten { font-weight: 600; }
  & time { color: var(--phu); font-size: 13px; }
  & aside .khung { padding-bottom: 12px; }
  & aside :is(p, a) { display: flex; align-items: center; padding: 4px 16px; }
  & aside a { min-height: 44px; color: var(--dam); font-weight: 600; }
  & dl div { display: flex; justify-content: space-between; gap: 16px; padding: 6px 16px; }
  & dt { color: var(--phu); }
  & dd { font-weight: 500; text-align: right; }
  @container (max-width: 860px) { .cot { grid-template-columns: minmax(0, 1fr); } }
  @container (max-width: 640px) {
    input { font-size: 16px; }
    header .nuts { width: 100%; }
    header .nut { flex: 1; }
    th, td { padding: 10px 8px; }
    :is(th, td):first-child { padding-left: 16px; }
    :is(th, td):last-child { padding-right: 16px; }
    :is(th, td):nth-child(3) { display: none; }
  }
  @media (max-width: 640px) { & { padding: 8px 12px 16px; } }
}
@media (prefers-reduced-motion: reduce) {
  .t365-ct-phieu * { animation-duration: 0s !important; transition: none !important; }
}
`}</style>
    </div>
  )
}
