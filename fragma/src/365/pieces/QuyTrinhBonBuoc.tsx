import type { ComponentType } from "react"
import {
  ClipboardCheck,
  MessageCircle,
  MessagesSquare,
  Phone,
  ReceiptText,
  Wrench,
} from "lucide-react"

/** 0365365911 thành 0365 365 911, 19009365 thành 1900 9365. */
const soDep = (s: string) =>
  s.length === 10
    ? s.replace(/(\d{4})(\d{3})(\d{3})/, "$1 $2 $3")
    : s.replace(/^(1[89]00)(\d+)$/, "$1 $2")
type LienHe = { dienThoai: string; zalo: string }
/** Web chỉ mời gọi hotline và nhắn Zalo. */
function NutGoi({ dienThoai, zalo }: LienHe) {
  return (
    <div className="nuts">
      <a className="nut" data-kieu="chinh" href={"tel:" + dienThoai}>
        <Phone />
        Gọi {soDep(dienThoai)}
      </a>
      <a className="nut" href={zalo} target="_blank" rel="noopener noreferrer">
        <MessageCircle />
        Nhắn Zalo
      </a>
    </div>
  )
}
type Buoc = { ten: string; chu: string; icon: ComponentType }
const BUOC: Buoc[] = [
  {
    ten: "Hỏi giá",
    chu: "Gọi hoặc nhắn Zalo, cho biết dòng xe và việc cần làm.",
    icon: MessagesSquare,
  },
  { ten: "Báo giá", chu: "Nhân viên gửi giá từng món cho đúng đời xe.", icon: ReceiptText },
  { ten: "Lắp đặt", chu: "Mang xe đến chi nhánh, kỹ thuật viên làm trước mặt bạn.", icon: Wrench },
  { ten: "Bàn giao", chu: "Cùng kiểm tra xe, nhận phiếu bảo hành.", icon: ClipboardCheck },
]

/** Bốn bước làm việc với cửa hàng, nối nhau bằng một vạch. Điện thoại xếp dọc. */
export default function QuyTrinhBonBuoc({
  tieuDe = "Bốn bước, biết giá trước khi làm",
  moTa = "Mỗi bước đều có người trả lời qua hotline hoặc Zalo.",
  buoc = BUOC,
  dienThoai = "0365365911",
  zalo = "https://zalo.me/0365365911",
}: { tieuDe?: string; moTa?: string; buoc?: Buoc[] } & Partial<LienHe> = {}) {
  return (
    <div className="t365-quy-trinh">
      <section className="rong">
        <header>
          <div>
            <h2>{tieuDe}</h2>
            <p>{moTa}</p>
          </div>
          <NutGoi dienThoai={dienThoai} zalo={zalo} />
        </header>
        <ol>
          {buoc.map(({ ten, chu, icon: Icon }, i) => (
            <li key={ten}>
              <i>
                <Icon />
              </i>
              <h3>
                {i + 1}. {ten}
              </h3>
              <p>{chu}</p>
            </li>
          ))}
        </ol>
      </section>
      <style>{`

.t365-quy-trinh {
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
  padding-block: 40px;
  background: var(--mo);
  & header { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px 32px; margin-bottom: 32px; }
  & header h2 { font-size: 30px; line-height: 38px; }
  & header p { margin-top: 4px; color: var(--phu); }
  & ol { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 24px; }
  & li { position: relative; padding: 24px; border: 1px solid var(--vien); border-radius: 12px; background: var(--the); }
  & li:not(:last-child)::before { content: ""; position: absolute; top: 56px; left: 100%; width: 24px; border-top: 2px dashed var(--vien-o); }
  & i { display: grid; place-items: center; width: 64px; height: 64px; margin-bottom: 24px; border-radius: 12px; background: var(--nhat); color: var(--dam); }
  & i svg { width: 32px; height: 32px; }
  & h3 { font-size: 20px; line-height: 28px; }
  & li p { margin-top: 8px; color: var(--phu); text-wrap: pretty; }
  @container (max-width: 1000px) { ol { grid-template-columns: repeat(2, minmax(0, 1fr)); } li:nth-child(2)::before { display: none; } }
  @container (max-width: 640px) {
    header { margin-bottom: 16px; }
    header h2 { font-size: 24px; line-height: 32px; }
    ol { grid-template-columns: minmax(0, 1fr); gap: 12px; }
    li { display: grid; grid-template-columns: 48px minmax(0, 1fr); gap: 0 16px; padding: 16px; }
    li:not(:last-child)::before { display: block; top: 100%; left: 39px; width: 0; height: 12px; border-top: 0; border-left: 2px dashed var(--vien-o); }
    i { grid-row: span 2; width: 48px; height: 48px; margin: 0; }
    i svg { width: 24px; height: 24px; }
    h3 { font-size: 18px; line-height: 24px; }
    li p { margin-top: 4px; }
  }
  --dem: #14181d;
  overflow: clip;
  padding-block: 56px;
  background: linear-gradient(105deg, #2a323b, var(--dem) 60%);
  color: #fff;
  & header { margin-bottom: 56px; }
  & header h2 { font-size: 40px; line-height: 48px; }
  & header p { margin-top: 8px; color: #d5dbe1; font-size: 18px; line-height: 26px; }
  & header .nut:not([data-kieu]) { border-color: #ffffff73; background: none; color: #fff; }
  & header .nut:not([data-kieu]):hover { background: #ffffff1f; }
  & .nut:focus-visible { outline-color: #fff; }
  & ol { position: relative; gap: 32px; counter-reset: buoc; }
  & ol::before { content: ""; position: absolute; top: 20px; left: -100vw; right: -100vw; height: 56px; background: repeating-linear-gradient(90deg, #fff 0 36px, transparent 36px 72px) 0 50% / 100% 4px no-repeat, #0a0c0f; border-block: 2px solid #ffffff40; }
  & li { counter-increment: buoc; padding: 0; border: 0; border-radius: 0; background: none; }
  & li:not(:last-child)::before { display: none; }
  & li::after { content: counter(buoc); position: absolute; z-index: -1; top: 92px; right: 0; color: #ffffff17; font-size: 150px; font-weight: 600; line-height: 1; }
  & li { z-index: 1; }
  & i { width: 96px; height: 96px; margin-bottom: 28px; border: 6px solid #fff; border-radius: 50%; background: var(--nut); box-shadow: 0 12px 24px #0009; color: var(--tren); }
  & i svg { width: 40px; height: 40px; }
  & h3 { font-size: 24px; line-height: 32px; }
  & li p { max-width: 26ch; color: #d5dbe1; }
  @container (max-width: 1000px) { ol { gap: 40px 24px; } ol::before { display: none; } }
  @container (max-width: 640px) {
    padding-block: 32px;
    header { margin-bottom: 28px; }
    header h2 { font-size: 30px; line-height: 38px; }
    header p { font-size: 16px; line-height: 24px; }
    ol { gap: 28px; }
    ol::before { display: block; inset: -12px auto -100vh 12px; width: 40px; height: auto; border-block: 0; border-inline: 2px solid #ffffff40; background: repeating-linear-gradient(#fff 0 22px, transparent 22px 44px) 50% 0 / 4px 100% no-repeat, #0a0c0f; }
    li { grid-template-columns: 64px minmax(0, 1fr); padding: 0; }
    li::after { display: none; }
    i { width: 64px; height: 64px; margin: 0; border-width: 4px; }
    i svg { width: 28px; height: 28px; }
    h3 { font-size: 20px; line-height: 28px; }
    li p { max-width: none; }
  }
}
@media (prefers-reduced-motion: reduce) {
  .t365-quy-trinh * { animation-duration: 0s !important; transition: none !important; }
}
`}</style>
    </div>
  )
}
