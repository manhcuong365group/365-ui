import { useState } from "react"
import { Clock, MapPin, Navigation, Phone } from "lucide-react"

export type NoiLam = {
  ten: string
  vung: string
  diaChi: string
  gio: string
  dienThoai?: string
  chiDuong: string
  anh?: string
}
// Địa chỉ mẫu, không có thật; ảnh mặt tiền chỉ để minh hoạ. Thay bằng chi nhánh trong dữ liệu của web.
const NOI: NoiLam[] = [
  {
    ten: "Chi nhánh mẫu 1",
    vung: "Miền Nam",
    diaChi: "Số 1 đường Ví Dụ, phường Mẫu, TP. Hồ Chí Minh",
    gio: "8:00 đến 17:30, thứ Hai đến thứ Bảy",
    chiDuong: "/chi-duong/1",
    anh: "/anh365/mat-tien-cam-pha.webp",
  },
  {
    ten: "Chi nhánh mẫu 2",
    vung: "Miền Nam",
    diaChi: "Số 2 đường Ví Dụ, phường Mẫu, Cần Thơ",
    gio: "8:00 đến 17:30, thứ Hai đến thứ Bảy",
    chiDuong: "/chi-duong/2",
    anh: "/anh365/mat-tien-mong-cai.webp",
  },
  {
    ten: "Chi nhánh mẫu 3",
    vung: "Miền Trung",
    diaChi: "Số 3 đường Ví Dụ, phường Mẫu, Đà Nẵng",
    gio: "8:00 đến 17:30, thứ Hai đến thứ Bảy",
    chiDuong: "/chi-duong/3",
    anh: "/anh365/mat-tien-quang-yen.webp",
  },
  {
    ten: "Chi nhánh mẫu 4",
    vung: "Miền Bắc",
    diaChi: "Số 4 đường Ví Dụ, phường Mẫu, Hà Nội",
    gio: "8:00 đến 17:30, cả tuần",
    chiDuong: "/chi-duong/4",
    anh: "/anh365/mat-tien-van-don.webp",
  },
]

/** Danh sách chi nhánh theo vùng: địa chỉ, giờ mở cửa, nút gọi và chỉ đường. Chi nhánh không có số riêng thì gọi hotline chung. */
export default function ChiNhanh({
  tieuDe = "Chi nhánh gần bạn",
  ghiChu = "Địa chỉ là dữ liệu mẫu, ảnh mặt tiền chỉ để minh hoạ.",
  noi = NOI,
  dienThoai = "0365365911",
}: { tieuDe?: string; ghiChu?: string; noi?: NoiLam[]; dienThoai?: string } = {}) {
  const vung = ["Tất cả", ...new Set(noi.map((n) => n.vung))]
  const [dang, chon] = useState(0)
  return (
    <div className="t365-chi-nhanh">
      <section className="rong">
        <div className="dau-khoi">
          <h2>
            <MapPin />
            {tieuDe}
          </h2>
          <div className="chon" role="group" aria-label="Vùng">
            {vung.map((v, i) => (
              <button type="button" key={v} aria-pressed={i === dang} onClick={() => chon(i)}>
                {v}
              </button>
            ))}
          </div>
        </div>
        {ghiChu && <p className="phu">{ghiChu}</p>}
        <ul>
          {noi
            .filter((n) => !dang || n.vung === vung[dang])
            .map((n) => (
              <li key={n.ten}>
                {n.anh && <img src={n.anh} alt="" width={640} height={360} loading="lazy" />}
                <h3>{n.ten}</h3>
                <p>
                  <MapPin />
                  {n.diaChi}
                </p>
                <p>
                  <Clock />
                  {n.gio}
                </p>
                <div className="nuts">
                  <a
                    className="nut"
                    data-kieu="chinh"
                    href={"tel:" + (n.dienThoai ?? dienThoai)}
                    aria-label={"Gọi " + n.ten}
                  >
                    <Phone />
                    Gọi
                  </a>
                  <a
                    className="nut"
                    href={n.chiDuong}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={"Chỉ đường đến " + n.ten}
                  >
                    <Navigation />
                    Chỉ đường
                  </a>
                </div>
              </li>
            ))}
        </ul>
      </section>
      <style>{`

.t365-chi-nhanh {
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
  & [hidden] { display: none !important; }
  font-size: 16px;
  line-height: 24px;
  & h1 { margin: 0; font-size: 30px; font-weight: 600; line-height: 38px; letter-spacing: 0; text-wrap: balance; }
  & h2 { font-size: 24px; font-weight: 600; line-height: 32px; text-wrap: balance; }
  & h3 { font-weight: 600; }
  & figure { margin: 0; }
  & ol { margin: 0; padding: 0; list-style: none; }
  & img { display: block; max-width: 100%; }
  & .rong { width: 100%; max-width: 1296px; margin-inline: auto; padding-inline: 24px; }
  & .khoi { padding-block: 24px; }
  & .phu { color: var(--phu); font-size: 14px; line-height: 20px; }
  & .dau-khoi { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 4px 24px; margin-bottom: 16px; }
  & .dau-khoi h2 { display: flex; align-items: center; gap: 10px; }
  & .dau-khoi h2 svg { width: 22px; height: 22px; color: var(--dam); }
  & .dau-khoi > a { display: inline-flex; align-items: center; gap: 4px; min-height: 44px; color: var(--dam); font-size: 14px; font-weight: 600; }
  & .nuts { display: flex; flex-wrap: wrap; gap: 12px; }
  & .luoi { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 16px; }
  & .nut { min-height: 44px; font-size: 14px; }
  @container (max-width: 900px) { .rong { padding-inline: 16px; } .luoi { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
  @container (max-width: 640px) {
    h1 { font-size: 24px; line-height: 32px; }
    h2 { font-size: 20px; line-height: 28px; }
    .rong { padding-inline: 12px; }
    .khoi { padding-block: 16px; }
    .luoi { gap: 12px; }
    .nuts .nut { flex: 1 1 auto; }
  }
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  align-content: center;
  padding-block: 32px;
  & .chon { display: flex; flex-wrap: wrap; gap: 8px; }
  & .chon button { min-height: 44px; padding: 0 16px; border: 1px solid var(--vien-o); border-radius: 99px; font-size: 14px; font-weight: 500; }
  & .chon [aria-pressed="true"] { border-color: transparent; background: var(--nut); color: var(--tren); }
  & ul { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 290px), 1fr)); gap: 16px; }
  & section > .phu { margin: -8px 0 16px; }
  & li { display: flex; flex-direction: column; gap: 8px; overflow: hidden; padding: 20px; border: 1px solid var(--vien); border-radius: 12px; }
  & li img { width: calc(100% + 40px); max-width: none; height: auto; margin: -20px -20px 8px; aspect-ratio: 16 / 9; object-fit: cover; }
  & h3 { font-size: 18px; }
  & li[hidden] { display: none; }
  & li p { display: flex; gap: 10px; font-size: 14px; line-height: 20px; }
  & li p svg { margin-top: 2px; color: var(--dam); }
  & li .nuts { flex-wrap: nowrap; gap: 8px; margin-top: auto; padding-top: 8px; }
  & li .nut { flex: 1; padding-inline: 8px; }
  @container (max-width: 640px) { li { padding: 16px; } li img { width: calc(100% + 32px); margin: -16px -16px 4px; } .chon { flex-wrap: nowrap; gap: 6px; max-width: 100%; overflow-x: auto; scrollbar-width: none; } .chon button { padding-inline: 10px; white-space: nowrap; } }
}
@media (prefers-reduced-motion: reduce) {
  .t365-chi-nhanh * { animation-duration: 0s !important; transition: none !important; }
}
`}</style>
    </div>
  )
}
