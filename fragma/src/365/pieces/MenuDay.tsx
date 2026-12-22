import { useState, type ComponentType } from "react"
import { ClipboardList, House, Package, Plus, UserRound } from "lucide-react"

export type MucDay = {
  id: string
  ten: string
  icon: ComponentType
  /** Số việc chờ, trên 99 thì ghi 99+. */
  so?: number
  /** Việc chính, chỉ một mục. */
  chinh?: boolean
}

/** Thanh dưới đáy điện thoại, tối đa 5 mục. Mỗi mục một địa chỉ thì đổi nút thành link. */
export function MenuDay({
  muc,
  dang,
  onDoi,
}: {
  muc: MucDay[]
  dang: string
  onDoi: (id: string) => void
}) {
  return (
    <nav className="day" aria-label="Menu chính">
      {muc.map(({ id, ten, icon: Icon, so, chinh }) => (
        <button
          type="button"
          key={id}
          data-chinh={chinh}
          aria-current={id === dang ? "page" : undefined}
          onClick={() => onDoi(id)}
        >
          <i>
            <Icon />
            {!!so && (
              <em>
                {so > 99 ? "99+" : so}
                <span className="an"> việc chờ</span>
              </em>
            )}
          </i>
          {ten}
        </button>
      ))}
    </nav>
  )
}

const MUC: MucDay[] = [
  { id: "tong-quan", ten: "Tổng quan", icon: House },
  { id: "phieu", ten: "Phiếu", icon: ClipboardList, so: 12 },
  { id: "tao", ten: "Tạo phiếu", icon: Plus, chinh: true },
  { id: "ton", ten: "Tồn kho", icon: Package },
  { id: "toi", ten: "Cá nhân", icon: UserRound },
]
// Dữ liệu giả
const TRANG: Record<string, [string, string][]> = {
  "tong-quan": [
    ["Phiếu chờ duyệt", "12"],
    ["Phiếu xuất hôm nay", "18"],
    ["Mặt hàng sắp hết", "23"],
  ],
  phieu: [
    ["PN-1024", "Chờ duyệt"],
    ["PN-1023", "Đã nhập"],
    ["PX-0381", "Đang soạn"],
  ],
  tao: [
    ["Phiếu nhập", "Nhận hàng về kho"],
    ["Phiếu xuất", "Giao hàng đi"],
  ],
  ton: [
    ["Dây nguồn 2 lõi", "1.240 m"],
    ["Giắc cắm chống nước", "316 cái"],
    ["Keo tản nhiệt", "48 tuýp"],
  ],
  toi: [
    ["Nhân viên A", "Kho Hà Nội"],
    ["Ca làm", "08:00 đến 17:00"],
  ],
}
export default function ViDu({ muc = MUC }: { muc?: MucDay[] } = {}) {
  const [dang, den] = useState("tong-quan")
  return (
    <div className="t365-menu-day">
      <div className="may">
        <main>
          <h2>{muc.find((m) => m.id === dang)?.ten}</h2>
          <ul>
            {TRANG[dang]?.map(([a, b]) => (
              <li key={a}>
                <span>{a}</span>
                <b>{b}</b>
              </li>
            ))}
          </ul>
        </main>
        <MenuDay muc={muc} dang={dang} onDoi={den} />
      </div>
      <style>{`

.t365-menu-day {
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
  & .may { position: relative; display: flex; flex-direction: column; width: min(100%, 390px); height: 440px; overflow: hidden; border: 1px solid var(--vien); border-radius: 16px; background: var(--color-canvas,#f3f8f8); box-shadow: 0 1px 2px #1018280a; }
  & .an { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
  & main { flex: 1; min-height: 0; padding: 16px; overflow-y: auto; }
  & h2 { font-size: 20px; font-weight: 600; line-height: 28px; }
  & ul { margin-top: 12px; border: 1px solid var(--vien); border-radius: 12px; background: var(--the); }
  & li { display: flex; align-items: center; justify-content: space-between; gap: 12px; min-height: 48px; padding: 0 16px; }
  & li + li { border-top: 1px solid var(--vien); }
  & li b { font-weight: 600; font-variant-numeric: tabular-nums; }
  /* Trong app: position: fixed; bottom: 0 và chừa padding-bottom cho nội dung. */
  & .day { display: flex; padding: 4px 4px env(safe-area-inset-bottom); border-top: 1px solid var(--vien); background: var(--the); }
  & .day button { display: grid; flex: 1 1 0; justify-items: center; gap: 2px; min-width: 0; min-height: 56px; padding: 4px 0; border-radius: 12px; color: var(--phu); font-size: 12px; line-height: 16px; white-space: nowrap; }
  & .day i { position: relative; display: grid; place-items: center; width: 44px; height: 28px; border-radius: 99px; transition: background-color .15s; }
  & .day svg { width: 20px; height: 20px; }
  & .day button:hover { color: var(--chu); }
  & .day [aria-current="page"] { color: var(--dam); font-weight: 600; }
  & .day [aria-current="page"] i { background: var(--nhat); }
  & .day [data-chinh="true"] i { background: var(--nut) !important; color: var(--tren); }
  & em { position: absolute; top: -4px; left: 24px; min-width: 18px; padding: 0 4px; border: 1px solid var(--the); border-radius: 99px; background: var(--color-danger,#dc2626); color: #ffffff; font-size: 12px; font-style: normal; font-weight: 600; line-height: 16px; text-align: center; }
}
@media (prefers-reduced-motion: reduce) {
  .t365-menu-day * { animation-duration: 0s !important; transition: none !important; }
}
`}</style>
    </div>
  )
}
