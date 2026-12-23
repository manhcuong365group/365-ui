import { useState } from "react"
import { Bell, Building2, Check, LoaderCircle, Settings, UserRound } from "lucide-react"

type Cai = {
  ten: string
  email: string
  chiNhanh: string
  gio: string
  baoDuyet: boolean
  baoTre: boolean
  baoNgay: boolean
}
// Dữ liệu mẫu.
const CAI: Cai = {
  ten: "Nhân viên mẫu",
  email: "nhanvien@vi-du.vn",
  chiNhanh: "Chi nhánh mẫu 1",
  gio: "08:00",
  baoDuyet: true,
  baoTre: true,
  baoNgay: false,
}
const MUC = [
  { ten: "Tài khoản", chu: "Tên và email hiện trên phiếu.", icon: UserRound },
  { ten: "Nơi làm việc", chu: "Chi nhánh và giờ bắt đầu ca.", icon: Building2 },
  { ten: "Thông báo", chu: "Chọn việc cần báo cho bạn.", icon: Bell },
]
const GAT = [
  { khoa: "baoDuyet", ten: "Phiếu chờ tôi duyệt", chu: "Báo ngay khi có phiếu mới" },
  { khoa: "baoTre", ten: "Phiếu trễ hẹn giao", chu: "Báo trước 30 phút" },
  { khoa: "baoNgay", ten: "Tóm tắt cuối ngày", chu: "Một tin lúc 17:30" },
] as const

/** Trang cài đặt: mục bên trái, nội dung bên phải. Có đổi thì mới hiện thanh lưu, lưu hỏng thì giữ nguyên chữ đã sửa. */
export default function TrangCaiDat({
  cai = CAI,
  onLuu,
}: { cai?: Cai; onLuu?: (cai: Cai) => void | Promise<void> } = {}) {
  const [muc, chon] = useState(0)
  const [goc, datGoc] = useState(cai)
  const [moi, sua] = useState(cai)
  const [luu, ghi] = useState<"" | "dang" | "xong" | "hong">("")
  const doi = JSON.stringify(goc) !== JSON.stringify(moi)
  const dat = (x: Partial<Cai>) => (sua({ ...moi, ...x }), ghi(""))
  async function bamLuu() {
    if (luu === "dang") return
    ghi("dang")
    try {
      await (onLuu ? onLuu(moi) : new Promise((r) => setTimeout(r, 600)))
      datGoc(moi)
      ghi("xong")
    } catch {
      ghi("hong")
    }
  }
  const o = (khoa: "ten" | "email" | "gio", nhan: string, loai = "text") => (
    <label>
      {nhan}
      <input type={loai} value={moi[khoa]} onChange={(e) => dat({ [khoa]: e.target.value })} />
    </label>
  )
  return (
    <div className="t365-cai-dat">
      <h1>
        <Settings />
        Cài đặt
      </h1>
      <div className="cot">
        <nav aria-label="Mục cài đặt">
          {MUC.map(({ ten, icon: Icon }, i) => (
            <button
              type="button"
              key={ten}
              aria-current={i === muc ? "page" : undefined}
              onClick={() => chon(i)}
            >
              <Icon />
              {ten}
            </button>
          ))}
        </nav>
        <form className="khung" onSubmit={(e) => (e.preventDefault(), bamLuu())}>
          <header>
            <h2>{MUC[muc].ten}</h2>
            <p>{MUC[muc].chu}</p>
          </header>
          <div className="o">
            {muc === 0 && (
              <>
                {o("ten", "Họ tên")}
                {o("email", "Email", "email")}
              </>
            )}
            {muc === 1 && (
              <>
                <label>
                  Chi nhánh
                  <select value={moi.chiNhanh} onChange={(e) => dat({ chiNhanh: e.target.value })}>
                    <option>Chi nhánh mẫu 1</option>
                    <option>Chi nhánh mẫu 2</option>
                  </select>
                </label>
                {o("gio", "Giờ bắt đầu ca", "time")}
              </>
            )}
            {muc === 2 &&
              GAT.map((g) => (
                <label key={g.khoa} className="gat">
                  <span>
                    <b>{g.ten}</b>
                    {g.chu}
                  </span>
                  <input
                    type="checkbox"
                    role="switch"
                    checked={moi[g.khoa]}
                    onChange={() => dat({ [g.khoa]: !moi[g.khoa] })}
                  />
                </label>
              ))}
          </div>
          <footer>
            <p role="status" data-hong={luu === "hong"}>
              {luu === "xong"
                ? "Đã lưu"
                : luu === "hong"
                  ? "Chưa lưu được, bấm Lưu để thử lại"
                  : doi
                    ? "Có thay đổi chưa lưu"
                    : "Chưa có thay đổi"}
            </p>
            <button
              type="button"
              className="nut"
              disabled={!doi}
              onClick={() => (sua(goc), ghi(""))}
            >
              Bỏ thay đổi
            </button>
            <button
              type="submit"
              className="nut"
              data-kieu="chinh"
              disabled={!doi}
              aria-disabled={luu === "dang"}
            >
              {luu === "dang" ? (
                <>
                  <LoaderCircle className="quay" />
                  Đang lưu
                </>
              ) : (
                <>
                  <Check />
                  Lưu
                </>
              )}
            </button>
          </footer>
        </form>
      </div>
      <style>{`

.t365-cai-dat {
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
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  align-content: center;
  padding: 24px;
  & > :is(h1, .cot) { width: 100%; max-width: 1080px; margin-inline: auto; }
  & h1 { display: flex; align-items: center; gap: 10px; margin-block: 0 16px; font-size: 20px; font-weight: 600; line-height: 28px; }
  & h1 svg { width: 22px; height: 22px; color: var(--dam); }
  & .cot { display: grid; grid-template-columns: 220px minmax(0, 1fr); align-items: start; gap: 24px; }
  & nav { display: grid; gap: 4px; }
  & nav button { display: flex; align-items: center; gap: 12px; min-height: 44px; padding: 0 12px; border-radius: 12px; color: var(--phu); font-weight: 500; text-align: left; white-space: nowrap; }
  & nav button:hover { background: var(--mo); }
  & nav [aria-current] { background: var(--nhat); color: var(--dam); font-weight: 600; }
  & nav svg { width: 18px; height: 18px; }
  & header { padding: 20px 24px; border-bottom: 1px solid var(--vien); }
  & h2 { font-size: 16px; font-weight: 600; line-height: 24px; }
  & header p { color: var(--phu); }
  & .o { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); align-content: start; gap: 16px; min-height: 172px; padding: 20px 24px; }
  & label { display: grid; gap: 4px; align-content: start; font-weight: 600; }
  & :is(input:not([role]), select) { width: 100%; min-height: 44px; padding: 0 12px; border: 1px solid var(--vien-o); border-radius: 12px; background: var(--the); font-weight: 400; }
  & .gat { display: flex; align-items: center; justify-content: space-between; gap: 16px; grid-column: 1 / -1; min-height: 44px; color: var(--phu); font-weight: 400; cursor: pointer; }
  & .gat b { display: block; color: var(--chu); font-weight: 600; }
  & [role="switch"] { flex: none; appearance: none; width: 44px; height: 24px; border-radius: 99px; background: var(--color-fg-muted,#5b6f72); cursor: pointer; transition: background-color .15s; }
  & [role="switch"]::before { content: ""; display: block; width: 18px; height: 18px; margin: 3px; border-radius: 50%; background: #ffffff; transition: translate .15s; }
  & [role="switch"]:checked { background: var(--nut); }
  & [role="switch"]:checked::before { translate: 20px 0; }
  & footer { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; padding: 12px 24px; border-top: 1px solid var(--vien); }
  & footer p { flex: 1 1 160px; color: var(--phu); }
  & footer [data-hong="true"] { color: var(--do); }
  @container (max-width: 760px) {
    .cot { grid-template-columns: minmax(0, 1fr); gap: 12px; }
    nav { display: flex; overflow-x: auto; scrollbar-width: none; }
    nav button { flex: 1 0 auto; justify-content: center; gap: 8px; }
    header, .o, footer { padding-inline: 16px; }
    .o { grid-template-columns: minmax(0, 1fr); }
    :is(input:not([role]), select) { font-size: 16px; }
  }
  @container (max-width: 480px) { footer .nut { flex: 1; } footer p { flex-basis: 100%; } }
  @media (max-width: 640px) { & { padding: 16px 12px; } }
}
@keyframes t365-quay { to { rotate: 1turn; } }
@media (prefers-reduced-motion: reduce) {
  .t365-cai-dat * { animation-duration: 0s !important; transition: none !important; }
}
`}</style>
    </div>
  )
}
