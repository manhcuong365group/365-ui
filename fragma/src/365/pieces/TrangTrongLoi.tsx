import { useState, type ComponentType } from "react"
import { ArrowLeft, Construction, Inbox, Lock, RotateCw, SearchX, ServerCrash } from "lucide-react"

const LOAI: Record<
  string,
  { tab: string; so?: string; ten: string; chu: string; icon: ComponentType; nut: string }
> = {
  trong: {
    tab: "Trống",
    ten: "Chưa có phiếu nào",
    chu: "Tạo phiếu đầu tiên, phiếu mới sẽ hiện ở đây.",
    icon: Inbox,
    nut: "Tạo phiếu",
  },
  "404": {
    tab: "404",
    so: "404",
    ten: "Không có trang này",
    chu: "Địa chỉ gõ sai, hoặc phiếu đã bị xoá.",
    icon: SearchX,
    nut: "Về trang tổng quan",
  },
  "403": {
    tab: "403",
    so: "403",
    ten: "Bạn chưa có quyền xem",
    chu: "Nhờ quản lý của bạn mở quyền cho mục này.",
    icon: Lock,
    nut: "Về trang tổng quan",
  },
  "500": {
    tab: "500",
    so: "500",
    ten: "Hệ thống đang lỗi",
    chu: "Dữ liệu đã lưu vẫn còn. Thử lại sau một phút, vẫn lỗi thì báo người phụ trách.",
    icon: ServerCrash,
    nut: "Tải lại",
  },
  "bao-tri": {
    tab: "Bảo trì",
    ten: "Đang bảo trì",
    chu: "Ghi giờ mở lại thật ở đây, ví dụ 21:30 hôm nay.",
    icon: Construction,
    nut: "Tải lại",
  },
}

/** Trang trống và trang lỗi: nói chuyện gì xảy ra, dữ liệu còn không và làm gì tiếp. `loai` cố định thì ẩn hàng chọn. */
export default function TrangTrongLoi({
  loai,
  maLoi = "MAU-0001",
  onBam,
}: { loai?: keyof typeof LOAI; maLoi?: string; onBam?: (loai: string) => void } = {}) {
  const [xem, chon] = useState("404")
  const k = String(loai ?? xem)
  const { so, ten, chu, icon: Icon, nut } = LOAI[k]
  return (
    <div className="t365-trong-loi">
      {!loai && (
        <div className="chon" role="group" aria-label="Loại trang">
          {["trong", "404", "403", "500", "bao-tri"].map((l) => (
            <button type="button" key={l} aria-pressed={l === k} onClick={() => chon(l)}>
              {LOAI[l].tab}
            </button>
          ))}
        </div>
      )}
      <section>
        <i>
          <Icon />
        </i>
        {so && <p className="so">Lỗi {so}</p>}
        <h1>{ten}</h1>
        <p>{chu}</p>
        <div className="nuts">
          <button type="button" className="nut" data-kieu="chinh" onClick={() => onBam?.(k)}>
            {nut === "Tải lại" && <RotateCw />}
            {nut}
          </button>
          {(k === "404" || k === "403") && (
            <button type="button" className="nut" onClick={() => onBam?.("lui")}>
              <ArrowLeft />
              Quay lại
            </button>
          )}
        </div>
        {k === "500" && <p className="ma">Mã lỗi để báo: {maLoi}</p>}
      </section>
      <style>{`

.t365-trong-loi {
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
  grid-template-rows: auto minmax(0, 1fr);
  min-height: max(100%, 480px);
  padding: 16px;
  & .chon { display: flex; justify-self: center; gap: 4px; max-width: 100%; padding: 4px; overflow-x: auto; border-radius: 12px; background: var(--mo); }
  & .chon button { min-height: 44px; padding: 0 14px; border-radius: 8px; color: var(--phu); font-weight: 500; white-space: nowrap; }
  & .chon [aria-pressed="true"] { background: var(--the); box-shadow: 0 1px 2px #10182826; color: var(--chu); font-weight: 600; }
  & section { display: grid; grid-row: 2; align-content: center; justify-items: center; gap: 8px; padding: 32px 0; text-align: center; }
  & section i { display: grid; place-items: center; width: 80px; height: 80px; margin-bottom: 8px; border-radius: 24px; background: var(--nhat); color: var(--dam); }
  & section i svg { width: 38px; height: 38px; stroke-width: 1.6; }
  & .so { color: var(--dam); font-weight: 600; }
  & h1 { margin: 0; font-size: 24px; font-weight: 600; line-height: 32px; text-wrap: balance; }
  & section > p { max-width: 46ch; text-wrap: pretty; }
  & section > p:not(.so) { color: var(--phu); }
  & .nuts { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; margin-top: 12px; }
  & .ma { margin-top: 8px; font-size: 13px; }
  @container (min-width: 720px) {
    section { gap: 12px; }
    section i { width: 144px; height: 144px; margin-bottom: 16px; }
    section i svg { width: 68px; height: 68px; }
    h1 { font-size: 36px; line-height: 44px; }
    section > p { font-size: 18px; line-height: 28px; }
    .nuts { margin-top: 16px; }
  }
}
@media (prefers-reduced-motion: reduce) {
  .t365-trong-loi * { animation-duration: 0s !important; transition: none !important; }
}
`}</style>
    </div>
  )
}
