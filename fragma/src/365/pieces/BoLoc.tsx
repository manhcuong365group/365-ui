import { useId, useState } from "react"
import { ChevronDown, Inbox, Search, SlidersHorizontal, X } from "lucide-react"

type Phieu = { ma: string; ncc: string; kho: string; tt: string; nguoi: string; loai: string }
// Dữ liệu giả
const PHIEU: Phieu[] = [
  {
    ma: "PN-1024",
    ncc: "Vật tư Minh An",
    kho: "Hà Nội",
    tt: "Chờ duyệt",
    nguoi: "Nhân viên A",
    loai: "Mua mới",
  },
  {
    ma: "PN-1023",
    ncc: "Phụ tùng Hải Đăng",
    kho: "Sài Gòn",
    tt: "Đã nhập",
    nguoi: "Nhân viên B",
    loai: "Mua mới",
  },
  {
    ma: "PN-1022",
    ncc: "Thiết bị Tân Phú",
    kho: "Hà Nội",
    tt: "Đã nhập",
    nguoi: "Nhân viên A",
    loai: "Trả lại",
  },
  {
    ma: "PN-1021",
    ncc: "Vật tư Minh An",
    kho: "Đà Nẵng",
    tt: "Từ chối",
    nguoi: "Nhân viên B",
    loai: "Trả lại",
  },
]
const LOC = [
  { id: "tt", ten: "Trạng thái" },
  { id: "kho", ten: "Kho" },
  { id: "nguoi", ten: "Người lập", them: true },
  { id: "loai", ten: "Loại phiếu", them: true },
] as const
type Khoa = (typeof LOC)[number]["id"]
const boDau = (s: string) =>
  s.normalize("NFD").replace(/\p{M}/gu, "").replace(/đ/gi, "d").toLowerCase()

/** Ô tìm và hai bộ lọc hay dùng nằm ngoài, còn lại sau nút Lọc thêm. Lọc đang bật hiện thành thẻ gỡ được. */
export default function BoLoc({
  phieu = PHIEU,
  locSan = { kho: "Hà Nội" },
}: { phieu?: Phieu[]; locSan?: Partial<Record<Khoa, string>> } = {}) {
  const id = useId()
  const [chu, tim] = useState("")
  const [loc, dat] = useState(locSan)
  const [mo, datMo] = useState(false)
  const doi = (k: Khoa, v: string) => dat(({ [k]: _, ...con }) => (v ? { ...con, [k]: v } : con))
  const bat = LOC.filter((l) => loc[l.id])
  const an = bat.filter((l) => "them" in l).length
  const ds = phieu.filter(
    (p) =>
      boDau(p.ma + " " + p.ncc).includes(boDau(chu.trim())) &&
      bat.every((l) => p[l.id] === loc[l.id]),
  )
  const oChon = ({ id: k, ten }: (typeof LOC)[number]) => (
    <label className="chon" key={k}>
      <span>{ten}</span>
      <select value={loc[k] ?? ""} data-bat={!!loc[k]} onChange={(e) => doi(k, e.target.value)}>
        <option value="">Tất cả</option>
        {[...new Set(phieu.map((p) => p[k]))].map((v) => (
          <option key={v}>{v}</option>
        ))}
      </select>
      <ChevronDown />
    </label>
  )
  return (
    <div className="t365-loc">
      <section className="khung">
        <form role="search" aria-label="Lọc phiếu nhập" onSubmit={(e) => e.preventDefault()}>
          <label className="tim">
            <Search />
            <input
              type="search"
              aria-label="Tìm mã phiếu, nhà cung cấp"
              placeholder="Mã phiếu, nhà cung cấp"
              value={chu}
              onChange={(e) => tim(e.target.value)}
            />
          </label>
          {LOC.filter((l) => !("them" in l)).map(oChon)}
          <button
            type="button"
            className="nut"
            aria-expanded={mo}
            aria-controls={id}
            onClick={() => datMo(!mo)}
          >
            <SlidersHorizontal />
            Lọc thêm
            {an > 0 && <em>{an}</em>}
          </button>
          <div className="them" id={id} hidden={!mo}>
            {LOC.filter((l) => "them" in l).map(oChon)}
          </div>
        </form>
        <div className="bat">
          <p role="status">{ds.length} phiếu</p>
          {bat.map((l) => (
            <button
              type="button"
              key={l.id}
              aria-label={"Bỏ lọc " + l.ten + ": " + loc[l.id]}
              onClick={() => doi(l.id, "")}
            >
              <span>
                {l.ten}: <b>{loc[l.id]}</b>
                <X />
              </span>
            </button>
          ))}
          {bat.length > 1 && (
            <button type="button" className="xoa" onClick={() => dat({})}>
              Xoá hết lọc
            </button>
          )}
        </div>
        <ul>
          {ds.map((p) => (
            <li key={p.ma}>
              <b>{p.ma}</b>
              <span>{p.ncc}</span>
              <small>
                {p.kho}, {p.tt.toLowerCase()}
              </small>
            </li>
          ))}
          {!ds.length && (
            <li className="het">
              <Inbox />
              Không có phiếu nào khớp. Bỏ bớt lọc để xem thêm.
            </li>
          )}
        </ul>
      </section>
      <style>{`

.t365-loc {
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
  & > section { width: min(100%, 860px); }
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
  & form { display: flex; flex-wrap: wrap; gap: 8px; padding: 12px 16px; }
  & .tim { display: flex; flex: 1 1 220px; align-items: center; gap: 8px; height: 40px; padding: 0 12px; border: 1px solid var(--vien-o); border-radius: 12px; color: var(--phu); }
  & .tim:focus-within { border-color: var(--dam); box-shadow: 0 0 0 3px color-mix(in srgb, var(--dam) 30%, transparent); }
  & .tim input { flex: 1; min-width: 0; padding: 0; border: 0; outline: 0; background: none; color: var(--chu); }
  & .tim input::placeholder { color: var(--phu); opacity: 1; }
  & .chon { position: relative; flex: 0 1 184px; }
  & .chon span { position: absolute; top: 4px; left: 13px; color: var(--phu); font-size: 12px; line-height: 14px; pointer-events: none; }
  & .chon svg { position: absolute; right: 12px; bottom: 12px; color: var(--phu); pointer-events: none; }
  & select { width: 100%; height: 40px; padding: 16px 32px 2px 9px; border: 1px solid var(--vien-o); border-radius: 12px; appearance: none; background: var(--the); cursor: pointer; text-overflow: ellipsis; }
  & select[data-bat="true"] { border-color: var(--dam); font-weight: 600; }
  & em { display: grid; place-items: center; min-width: 20px; height: 20px; padding: 0 4px; border-radius: 99px; background: var(--nut); color: var(--tren); font-size: 12px; font-style: normal; }
  & .nut[aria-expanded="true"] { background: var(--mo); }
  & .them { display: flex; flex-basis: 100%; flex-wrap: wrap; gap: 8px; }
  & .them[hidden] { display: none; }
  & .bat { display: flex; flex-wrap: wrap; align-items: center; gap: 0 8px; min-height: 44px; padding: 0 16px; border-top: 1px solid var(--vien); }
  & .bat p { margin-right: 8px; color: var(--phu); font-variant-numeric: tabular-nums; }
  & .bat button { min-height: 44px; }
  & .bat button span { display: flex; align-items: center; gap: 4px; height: 28px; padding: 0 8px 0 12px; border-radius: 99px; background: var(--nhat); color: var(--dam); font-size: 13px; }
  & .bat button:hover span { background: var(--mo); }
  & .bat b { font-weight: 600; }
  & .bat svg { width: 14px; height: 14px; }
  & .bat .xoa { color: var(--dam); font-size: 13px; font-weight: 600; }
  & .bat .xoa:hover { text-decoration: underline; text-underline-offset: 4px; }
  & li { display: grid; grid-template-columns: 80px minmax(0, 1fr) auto; align-items: center; gap: 12px; min-height: 44px; padding: 0 16px; border-top: 1px solid var(--vien); }
  & li b { font-weight: 600; }
  & li span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  & li small { color: var(--phu); font-size: 13px; }
  & .het { display: flex; justify-content: center; min-height: 88px; color: var(--phu); }
  @container (max-width: 640px) {
    .tim { flex-basis: 100%; height: 44px; }
    .tim input, select { font-size: 16px; }
    .chon { flex: 1 1 40%; }
    select { height: 44px; padding-top: 18px; }
    form > .nut { flex: 1 1 100%; }
  }
}
@media (prefers-reduced-motion: reduce) {
  .t365-loc * { animation-duration: 0s !important; transition: none !important; }
}
`}</style>
    </div>
  )
}
