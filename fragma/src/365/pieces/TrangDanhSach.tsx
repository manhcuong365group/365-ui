import { useState } from "react"
import {
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Download,
  ListFilter,
  Plus,
  Search,
  X,
} from "lucide-react"

export type Phieu = {
  ma: string
  khach: string
  viec: string
  nguoi: string
  ngay: string
  tien: number
  trangThai: "Chờ duyệt" | "Đang làm" | "Đã xong" | "Đã huỷ"
}
// Dữ liệu mẫu: tên khách, người làm và số tiền đều là ví dụ.
const VIEC = ["Dán phim cách nhiệt", "Lắp camera hành trình", "Độ bi LED", "Phủ gầm"]
const TT = ["Chờ duyệt", "Đang làm", "Đã xong", "Đã huỷ"] as const
const PHIEU: Phieu[] = Array.from({ length: 23 }, (_, i) => ({
  ma: "PV-" + (1042 - i),
  khach: "Khách mẫu " + String.fromCharCode(65 + (i % 12)),
  viec: VIEC[i % 4],
  nguoi: ["Nhân viên 1", "Nhân viên 2", "Nhân viên 3"][i % 3],
  ngay: String(22 - (i % 20)).padStart(2, "0") + "/12/2026",
  tien: 1200000 * ((i % 7) + 1),
  trangThai: TT[[0, 1, 2, 2, 1, 0, 3][i % 7]],
}))
const thuong = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").replaceAll("đ", "d")
const MOI_TRANG = 8

/** Trang danh sách: tìm không dấu, lọc theo trạng thái và người làm, chọn nhiều dòng để làm một lần, phân trang. */
export default function TrangDanhSach({
  tieuDe = "Phiếu việc",
  phieu = PHIEU,
  dangTai,
  onTao,
  onXuat,
}: {
  tieuDe?: string
  phieu?: Phieu[]
  dangTai?: boolean
  onTao?: () => void
  onXuat?: (ma: string[]) => void
} = {}) {
  const [cau, go] = useState("")
  const [tt, locTT] = useState("")
  const [nguoi, locNguoi] = useState("")
  const [trang, sang] = useState(0)
  const [chon, dat] = useState<string[]>([])
  const [tin, bao] = useState("")
  const tu = thuong(cau).split(/\s+/).filter(Boolean)
  const quaTim = phieu.filter(
    (p) =>
      (!nguoi || p.nguoi === nguoi) &&
      tu.every((t) => thuong(p.ma + " " + p.khach + " " + p.viec).includes(t)),
  )
  const khop = quaTim.filter((p) => !tt || p.trangThai === tt)
  const soTrang = Math.max(1, Math.ceil(khop.length / MOI_TRANG))
  const o = Math.min(trang, soTrang - 1)
  const hien = khop.slice(o * MOI_TRANG, (o + 1) * MOI_TRANG)
  const caTrang = hien.length > 0 && hien.every((p) => chon.includes(p.ma))
  const doi = (viec: () => void) => (viec(), sang(0), dat([]), bao(""))
  const boLoc = () => doi(() => (go(""), locTT(""), locNguoi("")))
  return (
    <div className="t365-ds-trang">
      <header>
        <h1>
          <ClipboardList />
          {tieuDe}
        </h1>
        <button type="button" className="nut" data-kieu="chinh" onClick={onTao}>
          <Plus />
          Tạo phiếu
        </button>
      </header>
      <div className="tt" role="group" aria-label="Trạng thái">
        {["", ...TT].map((t) => (
          <button type="button" key={t} aria-pressed={tt === t} onClick={() => doi(() => locTT(t))}>
            {t || "Tất cả"} <small>{quaTim.filter((p) => !t || p.trangThai === t).length}</small>
          </button>
        ))}
      </div>
      <section className="khung">
        <div className="loc">
          <label className="tim">
            <Search />
            <input
              type="search"
              aria-label="Tìm phiếu"
              placeholder="Mã phiếu, khách, việc"
              value={cau}
              onChange={(e) => doi(() => go(e.target.value))}
            />
          </label>
          <label className="ai">
            <ListFilter />
            <select
              aria-label="Người làm"
              value={nguoi}
              onChange={(e) => doi(() => locNguoi(e.target.value))}
            >
              <option value="">Mọi người</option>
              {[...new Set(phieu.map((p) => p.nguoi))].map((n) => (
                <option key={n}>{n}</option>
              ))}
            </select>
          </label>
          {(cau || tt || nguoi) && (
            <button type="button" className="nut" data-kieu="chim" onClick={boLoc}>
              <X />
              Bỏ lọc
            </button>
          )}
        </div>
        {chon.length > 0 && (
          <div className="gop">
            <b>Đã chọn {chon.length} phiếu</b>
            <button
              type="button"
              className="nut"
              onClick={() => (onXuat?.(chon), bao("Đã xuất " + chon.length + " phiếu"), dat([]))}
            >
              <Download />
              Xuất Excel
            </button>
            <button type="button" className="nut" data-kieu="chim" onClick={() => dat([])}>
              Bỏ chọn
            </button>
          </div>
        )}
        <table aria-busy={dangTai}>
          <thead>
            <tr>
              <th>
                <label>
                  <input
                    type="checkbox"
                    aria-label="Chọn cả trang"
                    checked={caTrang}
                    disabled={!hien.length}
                    onChange={() => dat(caTrang ? [] : hien.map((p) => p.ma))}
                  />
                </label>
              </th>
              <th>Mã</th>
              <th>Khách và việc</th>
              <th>Người làm</th>
              <th>Ngày</th>
              <th className="so">Số tiền</th>
              <th>Trạng thái</th>
            </tr>
          </thead>
          <tbody>
            {dangTai &&
              Array.from({ length: 5 }, (_, i) => (
                <tr key={i} className="cho">
                  <td colSpan={7}>
                    <span />
                  </td>
                </tr>
              ))}
            {!dangTai &&
              hien.map((p) => (
                <tr key={p.ma} data-chon={chon.includes(p.ma)}>
                  <td>
                    <label>
                      <input
                        type="checkbox"
                        aria-label={"Chọn " + p.ma}
                        checked={chon.includes(p.ma)}
                        onChange={() =>
                          dat(
                            chon.includes(p.ma) ? chon.filter((x) => x !== p.ma) : [...chon, p.ma],
                          )
                        }
                      />
                    </label>
                  </td>
                  <td>
                    <a href={"/phieu/" + p.ma}>{p.ma}</a>
                  </td>
                  <td>
                    <b>{p.khach}</b>
                    <span>{p.viec}</span>
                  </td>
                  <td>{p.nguoi}</td>
                  <td>{p.ngay}</td>
                  <td className="so">{p.tien.toLocaleString("vi-VN")} đ</td>
                  <td>
                    <mark data-tt={TT.indexOf(p.trangThai)}>{p.trangThai}</mark>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
        {!dangTai && !khop.length && (
          <div className="het">
            <b>{phieu.length ? "Không có phiếu nào khớp" : "Chưa có phiếu nào"}</b>
            <p>{phieu.length ? "Bỏ bớt một điều kiện lọc." : "Tạo phiếu đầu tiên để bắt đầu."}</p>
            {phieu.length > 0 && (
              <button type="button" className="nut" onClick={boLoc}>
                Bỏ lọc
              </button>
            )}
          </div>
        )}
        <footer>
          <p role="status">
            {tin ||
              (khop.length
                ? o * MOI_TRANG +
                  1 +
                  " đến " +
                  (o * MOI_TRANG + hien.length) +
                  " trong " +
                  khop.length +
                  " phiếu"
                : "0 phiếu")}
          </p>
          <button
            type="button"
            className="nut"
            aria-label="Trang trước"
            disabled={!o}
            onClick={() => (sang(o - 1), dat([]))}
          >
            <ChevronLeft />
          </button>
          <span>
            {o + 1}/{soTrang}
          </span>
          <button
            type="button"
            className="nut"
            aria-label="Trang sau"
            disabled={o + 1 >= soTrang}
            onClick={() => (sang(o + 1), dat([]))}
          >
            <ChevronRight />
          </button>
        </footer>
      </section>
      <style>{`

.t365-ds-trang {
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
  padding: 24px;
  & h1 { display: flex; align-items: center; gap: 10px; margin: 0; font-size: 20px; font-weight: 600; line-height: 28px; }
  & h1 svg { width: 22px; height: 22px; color: var(--dam); }
  & header { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; }
  & .tt { display: flex; gap: 4px; margin: 16px 0 12px; overflow-x: auto; scrollbar-width: none; }
  & .tt button { flex: none; min-height: 44px; padding: 0 14px; border-radius: 12px; color: var(--phu); font-weight: 500; }
  & .tt button:hover { background: var(--mo); }
  & .tt [aria-pressed="true"] { background: var(--nhat); color: var(--dam); font-weight: 600; }
  & small { font-size: 13px; font-variant-numeric: tabular-nums; }
  & .loc { display: flex; flex-wrap: wrap; gap: 8px; padding: 12px 16px; }
  & .loc label { display: flex; align-items: center; gap: 8px; padding: 0 12px; border: 1px solid var(--vien-o); border-radius: 12px; }
  & .loc label:focus-within { border-color: var(--dam); box-shadow: 0 0 0 1px var(--dam); }
  & .loc label svg { color: var(--phu); }
  & .tim { flex: 1 1 240px; }
  & .loc :is(input, select) { width: 100%; min-width: 0; height: 42px; border: 0; background: none; outline: none; }
  & .gop { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; padding: 8px 16px; background: var(--nhat); }
  & .gop b { flex: 1; color: var(--dam); font-weight: 600; }
  & table { width: 100%; border-collapse: collapse; }
  & th { color: var(--phu); font-size: 13px; font-weight: 500; text-align: left; white-space: nowrap; }
  & th, & td { padding: 8px 12px; border-top: 1px solid var(--vien); }
  & th:last-child, & td:last-child { padding-right: 16px; }
  & :is(th, td):first-child { width: 56px; padding: 0 0 0 4px; }
  & td label, & th label { display: grid; place-items: center; width: 44px; height: 44px; cursor: pointer; }
  & [type="checkbox"] { width: 18px; height: 18px; accent-color: var(--nut); }
  & tbody tr:hover { background: var(--mo); }
  & [data-chon="true"] { background: var(--nhat); }
  & td a { display: inline-flex; align-items: center; min-height: 44px; color: var(--dam); font-weight: 600; }
  & td a:hover { text-decoration: underline; }
  & td b { display: block; font-weight: 600; }
  & td span { color: var(--phu); }
  & .so { text-align: right; font-variant-numeric: tabular-nums; white-space: nowrap; }
  & mark { display: inline-block; padding: 2px 10px; border-radius: 99px; background: #e0f2fe; color: #075985; font-size: 13px; font-weight: 500; white-space: nowrap; }
  & [data-tt="0"] { background: #fef3c7; color: #854d0e; }
  & [data-tt="2"] { background: #dcfce7; color: #166534; }
  & [data-tt="3"] { background: #f1f5f9; color: #475569; }
  & .cho span { display: block; height: 20px; margin: 10px 12px; border-radius: 8px; background: var(--mo); }
  & .het { display: grid; justify-items: center; gap: 4px; padding: 48px 16px; border-top: 1px solid var(--vien); color: var(--phu); text-align: center; }
  & .het b { color: var(--chu); font-size: 16px; font-weight: 600; }
  & .het .nut { margin-top: 12px; }
  & footer { display: flex; align-items: center; gap: 8px; padding: 12px 16px; border-top: 1px solid var(--vien); color: var(--phu); }
  & footer p { flex: 1; }
  & footer .nut { width: 44px; padding: 0; }
  @container (max-width: 800px) {
    table, tbody { display: block; }
    thead { display: none; }
    tbody tr { display: grid; grid-template-columns: 44px minmax(0, 1fr) auto; gap: 0 8px; align-items: center; padding: 12px 16px 12px 8px; border-top: 1px solid var(--vien); }
    td, td:last-child { padding: 0; border: 0; }
    :is(td):first-child { grid-row: span 3; width: auto; padding: 0; }
    td:nth-child(3) { grid-column: 2; }
    td:nth-child(4) { grid-area: 3 / 2; color: var(--phu); }
    td:nth-child(5) { grid-area: 1 / 3; justify-self: end; color: var(--phu); }
    td:nth-child(6) { grid-area: 2 / 3; font-weight: 600; }
    td:nth-child(7) { grid-area: 3 / 3; justify-self: end; }
    .cho td { grid-column: 1 / -1; }
  }
  @container (max-width: 640px) { .loc :is(input, select) { font-size: 16px; } .ai { flex: 1; } }
  @container (max-width: 480px) { header .nut { width: 100%; } .loc .tim { flex-basis: 100%; } }
  @media (max-width: 640px) { & { padding: 16px 12px; } }
}
@media (prefers-reduced-motion: reduce) {
  .t365-ds-trang * { animation-duration: 0s !important; transition: none !important; }
}
`}</style>
    </div>
  )
}
