import { useState, type ComponentType } from "react"
import {
  ChevronDown,
  ClipboardCheck,
  FileChartColumn,
  Package,
  PackageCheck,
  PackageOpen,
  Printer,
  RotateCcw,
  Truck,
  Users,
  Wrench,
} from "lucide-react"

export type O = { ten: string; icon: ComponentType; href: string; so?: number }
// Chỉ đưa vào chức năng người dùng có quyền.
const O_MENU: O[] = [
  { ten: "Nhập kho", icon: PackageCheck, href: "#nhap", so: 3 },
  { ten: "Xuất kho", icon: Truck, href: "#xuat", so: 7 },
  { ten: "Tồn kho", icon: Package, href: "#ton" },
  { ten: "Kiểm kê", icon: ClipboardCheck, href: "#kiem-ke" },
  { ten: "Bảo hành", icon: Wrench, href: "#bao-hanh" },
  { ten: "Trả hàng", icon: RotateCcw, href: "#tra-hang" },
  { ten: "Khách hàng", icon: Users, href: "#khach" },
  { ten: "Báo cáo", icon: FileChartColumn, href: "#bao-cao" },
  { ten: "In tem", icon: Printer, href: "#in-tem" },
  { ten: "Chuyển kho", icon: PackageOpen, href: "#chuyen-kho" },
]

/** Lưới 4 cột mở nhanh chức năng. Quá 8 ô thì thu lại, bấm Xem thêm để mở hết. */
export default function LuoiMenu({
  tieuDe = "Kho Hà Nội",
  muc = O_MENU,
  toiDa = 8,
}: { tieuDe?: string; muc?: O[]; toiDa?: number } = {}) {
  const [het, mo] = useState(false)
  return (
    <div className="t365-luoi-menu">
      <section className="khung" aria-label={tieuDe}>
        <h2>{tieuDe}</h2>
        <ul>
          {(het ? muc : muc.slice(0, toiDa)).map(({ ten, icon: Icon, href, so }) => (
            <li key={ten}>
              <a href={href}>
                <i>
                  <Icon />
                </i>
                {!!so && (
                  <em>
                    {so}
                    <span className="an"> việc chờ, </span>
                  </em>
                )}
                <span>{ten}</span>
              </a>
            </li>
          ))}
        </ul>
        {muc.length > toiDa && (
          <button type="button" aria-expanded={het} onClick={() => mo(!het)}>
            {het ? "Thu gọn" : "Xem thêm " + (muc.length - toiDa)}
            <ChevronDown />
          </button>
        )}
      </section>
      <style>{`

.t365-luoi-menu {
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
  & > section { width: min(100%, 390px); }
  & .khung { overflow: hidden; border: 1px solid var(--vien); border-radius: 12px; background: var(--the); box-shadow: 0 1px 2px #1018280a; }
  & .an { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
  & h2 { padding: 16px 16px 0; font-size: 16px; font-weight: 600; line-height: 24px; }
  & ul { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 4px; padding: 8px; }
  & a { position: relative; display: grid; justify-items: center; align-content: start; gap: 8px; height: 100%; min-height: 88px; padding: 8px 2px; border-radius: 12px; font-size: 13px; line-height: 16px; text-align: center; }
  & a:hover { background: var(--mo); }
  & i { display: grid; place-items: center; width: 44px; height: 44px; border-radius: 12px; background: var(--nhat); color: var(--dam); }
  & i svg { width: 22px; height: 22px; }
  & em { position: absolute; top: 4px; left: calc(50% + 12px); min-width: 20px; padding: 0 4px; border: 1px solid var(--the); border-radius: 99px; background: var(--color-danger,#dc2626); color: #ffffff; font-size: 12px; font-style: normal; font-weight: 600; line-height: 18px; }
  & section > button { display: flex; align-items: center; justify-content: center; gap: 4px; width: 100%; min-height: 44px; border-top: 1px solid var(--vien); color: var(--dam); font-weight: 600; }
  & section > button:hover { background: var(--mo); }
  & section > button:focus-visible { outline-offset: -3px; }
  & [aria-expanded="true"] svg { rotate: 180deg; }
}
@media (prefers-reduced-motion: reduce) {
  .t365-luoi-menu * { animation-duration: 0s !important; transition: none !important; }
}
`}</style>
    </div>
  )
}
