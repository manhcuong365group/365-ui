import { useState } from "react"
import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  Inbox,
  Search,
  TriangleAlert,
} from "lucide-react"

export type Dong = {
  ma: string
  ncc: string
  kho: string
  ngay: string
  tien: number
  trangThai: TrangThai
}
type TrangThai = "Chờ duyệt" | "Đã nhập" | "Từ chối"
type Cot = "ma" | "ngay" | "tien"

// Dữ liệu giả
const PHIEU: Dong[] = [
  {
    ma: "PN-1024",
    ncc: "Vật tư Minh An",
    kho: "Hà Nội",
    ngay: "2026-12-22",
    tien: 48500000,
    trangThai: "Chờ duyệt",
  },
  {
    ma: "PN-1023",
    ncc: "Phụ tùng Hải Đăng",
    kho: "Sài Gòn",
    ngay: "2026-12-22",
    tien: 12750000,
    trangThai: "Đã nhập",
  },
  {
    ma: "PN-1022",
    ncc: "Thiết bị Tân Phú",
    kho: "Hà Nội",
    ngay: "2026-12-21",
    tien: 96200000,
    trangThai: "Đã nhập",
  },
  {
    ma: "PN-1021",
    ncc: "Vật tư Minh An",
    kho: "Đà Nẵng",
    ngay: "2026-12-21",
    tien: 7300000,
    trangThai: "Từ chối",
  },
  {
    ma: "PN-1020",
    ncc: "Điện lạnh Bình Minh",
    kho: "Sài Gòn",
    ngay: "2026-12-20",
    tien: 31900000,
    trangThai: "Chờ duyệt",
  },
  {
    ma: "PN-1019",
    ncc: "Phụ tùng Hải Đăng",
    kho: "Hà Nội",
    ngay: "2026-12-19",
    tien: 5450000,
    trangThai: "Đã nhập",
  },
  {
    ma: "PN-1018",
    ncc: "Thiết bị Tân Phú",
    kho: "Đà Nẵng",
    ngay: "2026-12-18",
    tien: 64000000,
    trangThai: "Đã nhập",
  },
  {
    ma: "PN-1017",
    ncc: "Điện lạnh Bình Minh",
    kho: "Hà Nội",
    ngay: "2026-12-18",
    tien: 18600000,
    trangThai: "Chờ duyệt",
  },
]
const boDau = (s: string) =>
  s.normalize("NFD").replace(/\p{M}/gu, "").replace(/đ/gi, "d").toLowerCase()

/** Bảng danh sách: lọc theo trạng thái, tìm không dấu, sắp xếp, phân trang. Khung hẹp hơn 640px thì mỗi dòng thành một thẻ. */
export default function BangDuLieu({
  tieuDe = "Phiếu nhập kho",
  dong = PHIEU,
  moiTrang = 5,
  dangTai = false,
  loi,
  onThuLai,
}: {
  tieuDe?: string
  dong?: Dong[]
  moiTrang?: number
  dangTai?: boolean
  /** Câu báo khi không tải được. */
  loi?: string
  onThuLai?: () => void
} = {}) {
  const [chu, tim] = useState("")
  const [loc, datLoc] = useState<TrangThai | "">("")
  const [xep, datXep] = useState<{ cot: Cot; giam: boolean }>({ cot: "ngay", giam: true })
  const [trang, sang] = useState(0)
  const khop = dong.filter((d) =>
    boDau(d.ma + " " + d.ncc + " " + d.kho).includes(boDau(chu.trim())),
  )
  const ds = khop
    .filter((d) => !loc || d.trangThai === loc)
    .sort((a, b) => {
      const [x, y] = [a[xep.cot], b[xep.cot]]
      return (x < y ? -1 : x > y ? 1 : 0) * (xep.giam ? -1 : 1)
    })
  const soTrang = Math.max(1, Math.ceil(ds.length / moiTrang))
  const o = Math.min(trang, soTrang - 1)
  const hien = ds.slice(o * moiTrang, (o + 1) * moiTrang)
  const trong = !dangTai && !loi && !hien.length
  const dau = (cot: Cot, ten: string, so = false) => {
    const Icon = xep.cot !== cot ? ArrowUpDown : xep.giam ? ArrowDown : ArrowUp
    return (
      <th
        scope="col"
        data-so={so}
        aria-sort={xep.cot !== cot ? "none" : xep.giam ? "descending" : "ascending"}
      >
        <button
          type="button"
          onClick={() => datXep({ cot, giam: xep.cot === cot ? !xep.giam : true })}
        >
          {ten}
          <Icon />
        </button>
      </th>
    )
  }
  return (
    <div className="t365-bang-dl">
      <section aria-label={tieuDe}>
        <header>
          <h2>{tieuDe}</h2>
          <label className="tim">
            <Search />
            <input
              type="search"
              aria-label="Tìm mã phiếu, nhà cung cấp"
              placeholder="Mã phiếu, nhà cung cấp"
              value={chu}
              onChange={(e) => {
                tim(e.target.value)
                sang(0)
              }}
            />
          </label>
        </header>
        <div className="loc" role="group" aria-label="Lọc theo trạng thái">
          {(["", "Chờ duyệt", "Đã nhập", "Từ chối"] as const).map((t) => (
            <button
              type="button"
              key={t}
              aria-pressed={loc === t}
              onClick={() => {
                datLoc(t)
                sang(0)
              }}
            >
              {t || "Tất cả"}{" "}
              {!dangTai && !loi && (
                <span>{khop.filter((d) => !t || d.trangThai === t).length}</span>
              )}
            </button>
          ))}
        </div>
        {loi ? (
          <div className="bao" role="alert">
            <TriangleAlert />
            <b>{loi}</b>
            <button type="button" className="nut" onClick={onThuLai}>
              Thử lại
            </button>
          </div>
        ) : trong ? (
          <div className="bao" role="status">
            <Inbox />
            <b>{dong.length ? "Không có phiếu nào khớp" : "Chưa có phiếu nhập"}</b>
            {!!dong.length && (
              <button
                type="button"
                className="nut"
                onClick={() => {
                  tim("")
                  datLoc("")
                }}
              >
                Bỏ lọc
              </button>
            )}
          </div>
        ) : (
          <div className="cuon">
            <table aria-busy={dangTai}>
              <caption>{dangTai ? "Đang tải " + tieuDe : tieuDe}</caption>
              <thead>
                <tr>
                  {dau("ma", "Mã phiếu")}
                  <th scope="col">Nhà cung cấp</th>
                  <th scope="col">Kho</th>
                  {dau("ngay", "Ngày")}
                  {dau("tien", "Số tiền (đ)", true)}
                  <th scope="col">Trạng thái</th>
                </tr>
              </thead>
              <tbody>
                {dangTai
                  ? Array.from({ length: moiTrang }, (_, i) => (
                      <tr key={i} className="cho">
                        {Array.from({ length: 6 }, (_, k) => (
                          <td key={k}>
                            <i />
                          </td>
                        ))}
                      </tr>
                    ))
                  : hien.map((d) => (
                      <tr key={d.ma}>
                        <td className="ma">
                          <a href={"#" + d.ma}>{d.ma}</a>
                        </td>
                        <td className="ncc" title={d.ncc}>
                          {d.ncc}
                        </td>
                        <td className="kho">{d.kho}</td>
                        <td className="ngay">{d.ngay.split("-").reverse().join("/")}</td>
                        <td className="tien">{d.tien.toLocaleString("vi-VN")}</td>
                        <td className="tt">
                          <span data-tt={d.trangThai}>{d.trangThai}</span>
                        </td>
                      </tr>
                    ))}
              </tbody>
            </table>
          </div>
        )}
        <footer>
          <p role="status">{dangTai ? "Đang tải" : loi ? "" : ds.length + " phiếu"}</p>
          {!dangTai && !loi && (
            <span>
              Trang {o + 1}/{soTrang}
            </span>
          )}
          <button
            type="button"
            className="nut"
            aria-label="Trang trước"
            disabled={!o || dangTai || !!loi}
            onClick={() => sang(o - 1)}
          >
            <ChevronLeft />
          </button>
          <button
            type="button"
            className="nut"
            aria-label="Trang sau"
            disabled={o + 1 >= soTrang || dangTai || !!loi}
            onClick={() => sang(o + 1)}
          >
            <ChevronRight />
          </button>
        </footer>
      </section>
      <style>{`
.t365-bang-dl {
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
  & section { overflow: hidden; border: 1px solid var(--vien); border-radius: 12px; background: var(--the); box-shadow: 0 1px 2px #1018280a; }
  & header { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px 16px; padding: 12px 16px 4px; }
  & h2 { font-size: 16px; font-weight: 600; line-height: 24px; }
  & .tim { display: flex; flex: 0 1 280px; align-items: center; gap: 8px; min-width: 0; height: 40px; padding: 0 12px; border: 1px solid var(--vien-o); border-radius: 12px; color: var(--phu); }
  & .tim:focus-within { border-color: var(--dam); box-shadow: 0 0 0 3px color-mix(in srgb, var(--dam) 30%, transparent); }
  & .tim input { flex: 1; min-width: 0; padding: 0; border: 0; outline: 0; background: none; color: var(--chu); }
  & .tim input::placeholder { color: var(--phu); opacity: 1; }
  & .loc { display: flex; gap: 4px; padding: 0 12px; overflow-x: auto; border-bottom: 1px solid var(--vien); }
  & .loc button { flex: none; min-height: 40px; padding: 0 8px; border-bottom: 2px solid transparent; color: var(--phu); }
  & .loc button:hover { color: var(--chu); }
  & .loc button:focus-visible { outline-offset: -3px; }
  & .loc [aria-pressed="true"] { border-color: var(--dam); color: var(--dam); font-weight: 600; }
  & .loc span { margin-left: 4px; font-size: 13px; font-variant-numeric: tabular-nums; }
  & .cuon { overflow-x: auto; }
  & table { width: 100%; border-collapse: collapse; text-align: left; }
  & caption { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
  & th { height: 40px; padding: 0 16px; background: var(--color-surface-subtle,#f6fafa); color: var(--phu); font-size: 13px; font-weight: 600; white-space: nowrap; }
  & th button { display: inline-flex; align-items: center; gap: 4px; min-height: 40px; font-weight: 600; }
  & th button:hover, & th:not([aria-sort="none"]) button { color: var(--chu); }
  & th svg { width: 14px; height: 14px; }
  & td { height: 44px; padding: 0 16px; border-top: 1px solid var(--vien); white-space: nowrap; }
  & tbody tr:hover { background: var(--color-surface-subtle,#f6fafa); }
  & .ma a { color: var(--dam); font-weight: 600; }
  & .ma a:hover { text-decoration: underline; text-underline-offset: 4px; }
  & .ncc { max-width: 260px; overflow: hidden; text-overflow: ellipsis; }
  & .ngay, & .tien { font-variant-numeric: tabular-nums; }
  & .tien, & [data-so="true"] { text-align: right; }
  & [data-tt] { display: inline-flex; align-items: center; gap: 8px; height: 24px; padding: 0 8px; border: 1px solid var(--vien); border-radius: 99px; font-size: 13px; }
  & [data-tt]::before { content: ""; width: 8px; height: 8px; border-radius: 50%; background: var(--color-warning,#d97706); }
  & [data-tt="Đã nhập"]::before { background: var(--color-success,#16a34a); }
  & [data-tt="Từ chối"]::before { background: var(--color-danger,#dc2626); }
  & .cho i { display: block; width: 70%; height: 12px; border-radius: 6px; background: var(--mo); animation: t365-cho 1.2s ease-in-out infinite alternate; }
  & .bao { display: grid; place-content: center; justify-items: center; gap: 12px; min-height: 220px; padding: 24px; text-align: center; }
  & .bao svg { width: 24px; height: 24px; color: var(--phu); }
  & .bao[role="alert"] svg { color: var(--do); }
  & .bao b { font-weight: 600; }
  & footer { display: flex; align-items: center; gap: 8px; padding: 8px 16px; border-top: 1px solid var(--vien); color: var(--phu); font-variant-numeric: tabular-nums; }
  & footer p { flex: 1; }
  @container (max-width: 640px) {
    .tim { flex: 1 1 100%; height: 44px; }
    .tim input { font-size: 16px; }
    .loc button { min-height: 44px; }
    thead { display: none; }
    table, tbody { display: block; }
    tr { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 4px 12px; padding: 12px 16px; border-top: 1px solid var(--vien); }
    tr:first-child { border-top: 0; }
    td { height: auto; padding: 0; border: 0; }
    .kho { display: none; }
    .ma a { display: inline-block; padding: 4px 0; }
    .tt { grid-area: 1 / 2; }
    .ngay { color: var(--phu); }
    .ncc { max-width: none; }
    .ngay { grid-area: 3 / 1; }
    .tien { grid-area: 2 / 2; font-weight: 600; }
    .cho td:nth-child(n + 4) { display: none; }
    .cho i { min-width: 80px; margin: 4px 0; }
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

  & footer .nut { width: 40px; padding: 0; }
  @container (max-width: 640px) { footer .nut { width: 44px; } }
}
@keyframes t365-cho { to { opacity: .45; } }
@media (prefers-reduced-motion: reduce) {
  .t365-bang-dl * { animation-duration: 0s !important; transition: none !important; }
}
`}</style>
    </div>
  )
}
