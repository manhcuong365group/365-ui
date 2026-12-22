import type { ComponentType } from "react"
import { Bell, ChevronRight, Globe, KeyRound, LogOut, Printer, Smartphone } from "lucide-react"

export type Dong = {
  ten: string
  icon?: ComponentType
  /** Giá trị đang đặt, hiện bên phải. */
  gia?: string
  href?: string
  onBam?: () => void
  nguyHiem?: boolean
}

/** Mỗi dòng cả hàng bấm được. Có href là link mở trang, có onBam là nút. */
export function MucBam({ ten, icon: Icon, gia, href, onBam, nguyHiem }: Dong) {
  const trong = (
    <>
      {Icon && <Icon />}
      <span>{ten}</span>
      {gia && <small>{gia}</small>}
      {href && <ChevronRight />}
    </>
  )
  return (
    <li data-nguy={nguyHiem}>
      {href ? (
        <a href={href}>{trong}</a>
      ) : (
        <button type="button" onClick={onBam}>
          {trong}
        </button>
      )}
    </li>
  )
}

// Dữ liệu giả
const NHOM: { ten: string; dong: Dong[] }[] = [
  {
    ten: "Ứng dụng",
    dong: [
      { ten: "Thông báo", icon: Bell, gia: "Đang bật", href: "#thong-bao" },
      { ten: "Ngôn ngữ", icon: Globe, gia: "Tiếng Việt", href: "#ngon-ngu" },
      { ten: "Máy in", icon: Printer, gia: "Kho Hà Nội, tầng 1", href: "#may-in" },
    ],
  },
  {
    ten: "Bảo mật",
    dong: [
      { ten: "Đổi mật khẩu", icon: KeyRound, href: "#mat-khau" },
      { ten: "Thiết bị đã đăng nhập", icon: Smartphone, gia: "2", href: "#thiet-bi" },
      { ten: "Đăng xuất", icon: LogOut, nguyHiem: true },
    ],
  },
]
export default function CaiDat({
  nguoi = { ten: "Nhân viên A", vaiTro: "Thủ kho, Kho Hà Nội" },
  nhom = NHOM,
}: { nguoi?: { ten: string; vaiTro: string }; nhom?: typeof NHOM } = {}) {
  return (
    <div className="t365-muc-bam">
      <section>
        <a className="nguoi khung" href="#ho-so">
          <i aria-hidden="true">{nguoi.ten.split(" ").at(-1)![0]}</i>
          <span>
            <b>{nguoi.ten}</b>
            <small>{nguoi.vaiTro}</small>
          </span>
          <ChevronRight />
        </a>
        {nhom.map((n) => (
          <div key={n.ten}>
            <h2>{n.ten}</h2>
            <ul className="khung">
              {n.dong.map((d) => (
                <MucBam key={d.ten} {...d} />
              ))}
            </ul>
          </div>
        ))}
      </section>
      <style>{`

.t365-muc-bam {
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
  & > section { width: min(100%, 420px); }
  & .khung { overflow: hidden; border: 1px solid var(--vien); border-radius: 12px; background: var(--the); box-shadow: 0 1px 2px #1018280a; }
  & h2 { margin: 16px 16px 4px; color: var(--phu); font-size: 13px; font-weight: 600; }
  & a, & button { display: flex; align-items: center; gap: 12px; width: 100%; min-height: 48px; padding: 0 12px 0 16px; text-align: left; }
  & a:hover, & button:hover { background: var(--mo); }
  & :is(a, button):focus-visible { outline-offset: -3px; border-radius: 12px; }
  & li + li { border-top: 1px solid var(--vien); }
  & li span { flex: 1; }
  & li small { flex: 0 1 auto; max-width: 55%; overflow: hidden; color: var(--phu); font-size: 14px; text-align: right; text-overflow: ellipsis; white-space: nowrap; }
  & svg { width: 18px; height: 18px; color: var(--phu); }
  & svg:last-child { width: 16px; height: 16px; }
  & [data-nguy="true"], & [data-nguy="true"] svg { color: var(--do); }
  & .nguoi { min-height: 72px; }
  & .nguoi span { display: grid; flex: 1; min-width: 0; }
  & .nguoi b { font-size: 16px; font-weight: 600; line-height: 24px; }
  & .nguoi small { color: var(--phu); font-size: 13px; }
  & .nguoi i { display: grid; flex: none; place-items: center; width: 44px; height: 44px; border-radius: 50%; background: var(--nhat); color: var(--dam); font-size: 16px; font-style: normal; font-weight: 600; }
}
@media (prefers-reduced-motion: reduce) {
  .t365-muc-bam * { animation-duration: 0s !important; transition: none !important; }
}
`}</style>
    </div>
  )
}
