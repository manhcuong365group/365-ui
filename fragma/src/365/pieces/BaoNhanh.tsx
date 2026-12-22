import { useEffect, useRef, useState } from "react"
import { CircleCheck, CircleX, Info, X } from "lucide-react"

export type Bao = {
  id: number
  kieu: "xong" | "loi" | "tin"
  chu: string
  phu?: string
  /** Nút việc tiếp theo, ví dụ Hoàn tác. */
  viec?: { ten: string; chay: () => void }
}
const HINH = { xong: CircleCheck, loi: CircleX, tin: Info }

/** Một thông báo. Rê chuột hoặc đưa tiêu điểm vào thì dừng đếm giờ. Lỗi không tự tắt. */
function MotBao({ b, giay, onTat }: { b: Bao; giay: number; onTat: () => void }) {
  const [giu, datGiu] = useState(false)
  const tat = useRef(onTat)
  useEffect(() => {
    tat.current = onTat
  })
  useEffect(() => {
    if (giu || !giay || b.kieu === "loi") return
    const t = setTimeout(() => tat.current(), giay * 1000)
    return () => clearTimeout(t)
  }, [giu, giay, b.kieu])
  const Icon = HINH[b.kieu]
  return (
    <li
      data-kieu={b.kieu}
      onPointerEnter={() => datGiu(true)}
      onPointerLeave={() => datGiu(false)}
      onFocus={() => datGiu(true)}
      onBlur={() => datGiu(false)}
    >
      <Icon />
      <p>
        <b>{b.chu}</b>
        {b.phu && <span>{b.phu}</span>}
      </p>
      {b.viec && (
        <button
          type="button"
          className="viec"
          onClick={() => {
            b.viec!.chay()
            onTat()
          }}
        >
          {b.viec.ten}
        </button>
      )}
      <button type="button" className="tat" aria-label={"Tắt: " + b.chu} onClick={onTat}>
        <X />
      </button>
    </li>
  )
}
/** Đặt một lần ở khung trang. Tối đa ba thông báo, cái mới nằm dưới cùng. */
export function KhayBao({
  bao,
  giay = 5,
  onTat,
}: {
  bao: Bao[]
  giay?: number
  onTat: (id: number) => void
}) {
  return (
    <ul className="khay" role="log" aria-label="Thông báo" aria-live="polite">
      {bao.slice(-3).map((b) => (
        <MotBao key={b.id} b={b} giay={giay} onTat={() => onTat(b.id)} />
      ))}
    </ul>
  )
}

const SAN: Bao[] = [
  { id: 1, kieu: "xong", chu: "Đã lưu phiếu PN-1024" },
  { id: 2, kieu: "loi", chu: "Chưa gửi được email", phu: "Kiểm tra mạng rồi gửi lại" },
]
export default function ViDu({ moSan }: { moSan?: boolean } = {}) {
  const [bao, dat] = useState<Bao[]>(moSan ? SAN : [])
  const so = useRef(10)
  const them = (b: Omit<Bao, "id">) => dat((d) => [...d, { ...b, id: so.current++ }])
  const tat = (id: number) => dat((d) => d.filter((b) => b.id !== id))
  return (
    <div className="t365-bao-nhanh">
      <section className="khung">
        <h2>Phiếu PN-1024</h2>
        <p>Bấm một việc để xem thông báo ở góc màn hình.</p>
        <div className="nuts">
          <button
            type="button"
            className="nut"
            data-kieu="chinh"
            onClick={() => them({ kieu: "xong", chu: "Đã lưu phiếu PN-1024" })}
          >
            Lưu phiếu
          </button>
          <button
            type="button"
            className="nut"
            onClick={() =>
              them({ kieu: "loi", chu: "Chưa gửi được email", phu: "Kiểm tra mạng rồi gửi lại" })
            }
          >
            Gửi email
          </button>
          <button
            type="button"
            className="nut"
            onClick={() =>
              them({
                kieu: "tin",
                chu: "Đã xoá một dòng hàng",
                viec: {
                  ten: "Hoàn tác",
                  chay: () => them({ kieu: "xong", chu: "Đã lấy lại dòng hàng" }),
                },
              })
            }
          >
            Xoá dòng
          </button>
        </div>
      </section>
      <KhayBao bao={bao} giay={moSan ? 0 : 5} onTat={tat} />
      <style>{`

.t365-bao-nhanh {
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
  & > section { width: min(100%, 520px); }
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
  & section { padding: 16px; }
  & h2 { font-size: 16px; font-weight: 600; line-height: 24px; }
  & section p { color: var(--phu); }
  & .nuts { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 16px; }
  & .khay { position: fixed; right: 16px; bottom: 16px; z-index: 70; display: grid; gap: 8px; width: min(360px, 100% - 32px); }
  & li { display: flex; align-items: center; gap: 12px; min-height: 48px; padding: 0 0 0 16px; border: 1px solid var(--vien); border-radius: 12px; background: var(--the); box-shadow: 0 8px 24px #1018281f; animation: t365-len .2s ease-out; }
  & li p { flex: 1; min-width: 0; padding: 12px 0; color: var(--chu); }
  & li b { display: block; font-weight: 500; }
  & li span { color: var(--phu); font-size: 13px; }
  & li > svg { color: var(--color-info,#0284c7); }
  & [data-kieu="xong"] > svg { color: var(--color-success,#16a34a); }
  & [data-kieu="loi"] > svg { color: var(--color-danger,#dc2626); }
  & .viec { min-height: 44px; padding: 0 8px; border-radius: 8px; color: var(--dam); font-weight: 600; }
  & .viec:hover { background: var(--mo); }
  & .tat { display: grid; place-items: center; width: 44px; height: 44px; margin-left: -8px; border-radius: 12px; color: var(--phu); }
  & .tat:hover { color: var(--chu); }
  @container (max-width: 480px) { .nuts .nut { flex: 1; } }
}
@keyframes t365-len { from { opacity: 0; translate: 0 8px; } }
@media (prefers-reduced-motion: reduce) {
  .t365-bao-nhanh * { animation-duration: 0s !important; transition: none !important; }
}
`}</style>
    </div>
  )
}
