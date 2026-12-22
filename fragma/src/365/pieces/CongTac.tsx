import { useId, useState, type ReactNode } from "react"
import { LoaderCircle } from "lucide-react"

/** Gạt là có hiệu lực ngay, không cần nút Lưu. Trong form có nút Lưu thì dùng ô tick. */
export function CongTac({
  nhan,
  moTa,
  bat,
  dang,
  khoa,
  onDoi,
}: {
  nhan: string
  moTa?: ReactNode
  bat: boolean
  dang?: boolean
  khoa?: boolean
  onDoi: (bat: boolean) => void
}) {
  const id = useId()
  return (
    <div className="dong-cai" data-khoa={khoa}>
      <label htmlFor={id}>
        <b>{nhan}</b>
        {moTa && <span id={id + "m"}>{moTa}</span>}
      </label>
      {dang && <LoaderCircle className="quay" aria-hidden />}
      <button
        type="button"
        id={id}
        role="switch"
        aria-checked={bat}
        aria-describedby={moTa ? id + "m" : undefined}
        aria-busy={dang}
        disabled={khoa}
        onClick={() => !dang && onDoi(!bat)}
      >
        <i />
      </button>
    </div>
  )
}

type Cai = { id: string; nhan: string; moTa?: string; bat: boolean; khoa?: boolean }
const CAI: Cai[] = [
  { id: "duyet", nhan: "Phiếu chờ duyệt", moTa: "Báo khi có phiếu mới cần bạn duyệt", bat: true },
  { id: "ton", nhan: "Tồn kho thấp", moTa: "Báo khi hàng xuống dưới mức tối thiểu", bat: false },
  { id: "bc", nhan: "Báo cáo cuối ngày", moTa: "Gửi email lúc 18:00", bat: true },
  {
    id: "bao-mat",
    nhan: "Đăng nhập lạ",
    moTa: "Quản trị viên đặt, không tắt được",
    bat: true,
    khoa: true,
  },
]

/** Lưu lỗi thì công tắc tự trở lại như cũ và báo ngay dưới danh sách. */
export default function CaiThongBao({
  cai = CAI,
  onDoi = () => new Promise((xong) => setTimeout(xong, 500)),
}: { cai?: Cai[]; onDoi?: (id: string, bat: boolean) => Promise<unknown> } = {}) {
  const [ds, dat] = useState(cai)
  const [dang, chay] = useState<string[]>([])
  const [bao, datBao] = useState<{ chu: string; loi?: boolean }>()
  async function doi(c: Cai, bat: boolean) {
    const ghi = (b: boolean) => dat((x) => x.map((m) => (m.id === c.id ? { ...m, bat: b } : m)))
    ghi(bat)
    datBao(undefined)
    chay((d) => [...d, c.id])
    try {
      await onDoi(c.id, bat)
      datBao({ chu: (bat ? "Đã bật: " : "Đã tắt: ") + c.nhan })
    } catch {
      ghi(!bat)
      datBao({ chu: "Chưa lưu được “" + c.nhan + "”. Kiểm tra mạng rồi gạt lại.", loi: true })
    }
    chay((d) => d.filter((x) => x !== c.id))
  }
  return (
    <div className="t365-cong-tac">
      <section className="khung">
        <h2>Thông báo gửi cho tôi</h2>
        {ds.map((c) => (
          <CongTac key={c.id} {...c} dang={dang.includes(c.id)} onDoi={(b) => doi(c, b)} />
        ))}
        <p role="status" data-loi={bao?.loi}>
          {bao?.chu ?? "Thay đổi được lưu ngay"}
        </p>
      </section>
      <style>{`

.t365-cong-tac {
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
  & h2 { padding: 16px 16px 8px; font-size: 16px; font-weight: 600; line-height: 24px; }
  & .dong-cai { display: flex; align-items: center; gap: 12px; padding: 0 8px 0 16px; }
  & .dong-cai + .dong-cai { border-top: 1px solid var(--vien); }
  & label { flex: 1; min-width: 0; padding: 12px 0; cursor: pointer; }
  & label b { display: block; font-weight: 500; }
  & label span { color: var(--phu); font-size: 13px; }
  & [data-khoa="true"] label { cursor: default; }
  & [role="switch"] { display: grid; flex: none; place-items: center; width: 60px; height: 44px; border-radius: 12px; }
  & i { display: block; width: 44px; height: 24px; padding: 2px; border-radius: 99px; background: color-mix(in srgb, var(--phu) 80%, white); transition: background-color .2s; }
  & i::before { content: ""; display: block; width: 20px; height: 20px; border-radius: 50%; background: #ffffff; box-shadow: 0 1px 2px #10182840; transition: translate .2s; }
  & [aria-checked="true"] i { background: var(--nut); }
  & [aria-checked="true"] i::before { translate: 20px 0; }
  & [role="switch"]:disabled { opacity: .55; cursor: not-allowed; }
  & .quay { color: var(--phu); }
  & [role="status"] { padding: 12px 16px; border-top: 1px solid var(--vien); color: var(--phu); font-size: 13px; }
  & [data-loi="true"] { color: var(--do); }
}
@keyframes t365-quay { to { rotate: 1turn; } }
@media (prefers-reduced-motion: reduce) {
  .t365-cong-tac * { animation-duration: 0s !important; transition: none !important; }
}
`}</style>
    </div>
  )
}
