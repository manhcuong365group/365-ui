import { useState } from "react"
import { Check, FilePlus2, Pencil, Undo2 } from "lucide-react"

const HINH = { tao: FilePlus2, sua: Pencil, duyet: Check, tra: Undo2 }
export type Lan = {
  viec: keyof typeof HINH
  nguoi: string
  chu: string
  /** Dạng ISO kèm múi giờ. */
  luc: string
  /** Giá trị trước và sau. */
  doi?: { o: string; cu: string; moi: string }[]
  lyDo?: string
}
// Dữ liệu giả
const LAN: Lan[] = [
  {
    viec: "duyet",
    nguoi: "Trưởng kho ví dụ",
    chu: "duyệt phiếu",
    luc: "2026-12-22T09:05:00+07:00",
  },
  {
    viec: "sua",
    nguoi: "Nhân viên A",
    chu: "sửa số lượng",
    luc: "2026-12-21T16:30:00+07:00",
    doi: [{ o: "Dây nguồn 2 lõi", cu: "100 m", moi: "120 m" }],
    lyDo: "Đếm lại khi nhận hàng",
  },
  {
    viec: "tra",
    nguoi: "Trưởng kho ví dụ",
    chu: "trả lại phiếu",
    luc: "2026-12-21T16:02:00+07:00",
    lyDo: "Thiếu ảnh thùng số 3",
  },
  { viec: "tao", nguoi: "Nhân viên A", chu: "tạo phiếu", luc: "2026-12-21T15:10:00+07:00" },
]
const gio = (s: string) =>
  new Intl.DateTimeFormat("vi-VN", {
    timeZone: "Asia/Ho_Chi_Minh",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  })
    .formatToParts(new Date(s))
    .reduce((o, p) => ({ ...o, [p.type]: p.value }), {} as Record<string, string>)

/** Ai làm gì, lúc nào, giá trị trước và sau. Mới nhất ở trên. */
export default function LichSu({ lan = LAN, dau = 3 }: { lan?: Lan[]; dau?: number } = {}) {
  const [het, mo] = useState(false)
  return (
    <div className="t365-lich-su">
      <section className="khung">
        <h2>Lịch sử phiếu PN-1024</h2>
        {!lan.length && <p className="trong">Chưa có thay đổi nào</p>}
        <ol>
          {(het ? lan : lan.slice(0, dau)).map((l) => {
            const Icon = HINH[l.viec]
            const g = gio(l.luc)
            return (
              <li key={l.luc} data-viec={l.viec}>
                <i>
                  <Icon />
                </i>
                <div>
                  <p>
                    <b>{l.nguoi}</b> {l.chu}
                  </p>
                  <time dateTime={l.luc}>
                    {g.day}/{g.month}/{g.year}, {g.hour}:{g.minute}
                  </time>
                  {l.doi?.map((d) => (
                    <p className="doi" key={d.o}>
                      {d.o}: <s>{d.cu}</s> <span className="an">đổi thành</span> <b>{d.moi}</b>
                    </p>
                  ))}
                  {l.lyDo && <p className="ly-do">Lý do: {l.lyDo}</p>}
                </div>
              </li>
            )
          })}
        </ol>
        {lan.length > dau && !het && (
          <button type="button" onClick={() => mo(true)}>
            Xem thêm {lan.length - dau} lần
          </button>
        )}
      </section>
      <style>{`

.t365-lich-su {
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
  & > section { width: min(100%, 560px); }
  & .khung { overflow: hidden; border: 1px solid var(--vien); border-radius: 12px; background: var(--the); box-shadow: 0 1px 2px #1018280a; }
  & .an { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
  & ol { margin: 0; padding: 0; list-style: none; }
  & h2 { padding: 16px; font-size: 16px; font-weight: 600; line-height: 24px; }
  & .trong { padding: 0 16px 24px; color: var(--phu); }
  & ol { padding: 0 16px; }
  & li { position: relative; display: flex; gap: 12px; padding-bottom: 16px; }
  & li:not(:last-child)::before { content: ""; position: absolute; top: 36px; bottom: 4px; left: 15px; width: 2px; background: var(--vien); }
  & i { display: grid; flex: none; place-items: center; width: 32px; height: 32px; border-radius: 50%; background: var(--mo); color: var(--phu); }
  & [data-viec="duyet"] i { background: var(--nut); color: var(--tren); }
  & [data-viec="tra"] i { background: color-mix(in srgb, var(--color-danger,#dc2626) 10%, var(--the)); color: var(--do); }
  & li div { min-width: 0; }
  & b { font-weight: 600; }
  & time { color: var(--phu); font-size: 13px; font-variant-numeric: tabular-nums; }
  & .doi { margin-top: 4px; padding: 4px 12px; border-radius: 8px; background: var(--color-surface-subtle,#f6fafa); }
  & s { color: var(--phu); }
  & .ly-do { margin-top: 4px; color: var(--phu); }
  & section > button { width: 100%; min-height: 44px; border-top: 1px solid var(--vien); color: var(--dam); font-weight: 600; }
  & section > button:hover { background: var(--mo); }
  & section > button:focus-visible { outline-offset: -3px; }
}
@media (prefers-reduced-motion: reduce) {
  .t365-lich-su * { animation-duration: 0s !important; transition: none !important; }
}
`}</style>
    </div>
  )
}
