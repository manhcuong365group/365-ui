import { ChevronDown, MessageCircle } from "lucide-react"

export type CauHoi = { hoi: string; dap: string }
// Dữ liệu mẫu: câu hỏi và trả lời trên auto365.vn ngày 22/12/2026
const CAU: CauHoi[] = [
  {
    hoi: "Làm sao để được tư vấn đúng đời xe của mình?",
    dap: "Điền hãng, dòng xe và số điện thoại vào form Nhận tư vấn ở cuối trang. Kỹ thuật viên chi nhánh gần bạn sẽ gọi lại báo cấu hình và chi phí.",
  },
  {
    hoi: "Xem giá độ đèn, dán phim cách nhiệt ở đâu?",
    dap: "Mỗi trang sản phẩm ghi giá niêm yết. Các trang bi gầm, bi LED và phim cách nhiệt 3M có giá theo từng mẫu để so sánh.",
  },
  {
    hoi: "Trụ sở chính Auto365 ở đâu?",
    dap: "Trụ sở chính đặt tại TP.HCM. Địa chỉ, giờ mở cửa và đường đi xem ở trang Trụ Sở Chính Auto365.",
  },
]

/** Bấm câu hỏi để mở câu trả lời. Dữ liệu FAQ cho Google phải khớp chữ đang hiện. */
export default function HoiDap({
  tieuDe = "Câu hỏi thường gặp",
  cau = CAU,
  zalo = "https://zalo.me/0365365911",
}: { tieuDe?: string; cau?: CauHoi[]; zalo?: string } = {}) {
  return (
    <div className="t365-hoi-dap">
      <section>
        <div className="dau">
          <h2>{tieuDe}</h2>
          <p>Chưa thấy câu của bạn? Nhắn cửa hàng, có người trả lời.</p>
          <a className="nut" href={zalo} target="_blank" rel="noopener noreferrer">
            <MessageCircle />
            Nhắn Zalo
          </a>
        </div>
        <div className="cau">
          {cau.map((c, i) => (
            <details key={c.hoi} open={!i}>
              <summary>
                <h3>{c.hoi}</h3>
                <ChevronDown />
              </summary>
              <p>{c.dap}</p>
            </details>
          ))}
        </div>
      </section>
      <style>{`

.t365-hoi-dap {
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
  display: grid;
  align-content: center;
  justify-items: center;
  padding: 16px;
  & > section { width: min(100%, 960px); }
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
  & section { display: grid; grid-template-columns: minmax(0, 2fr) minmax(0, 3fr); gap: 32px; }
  & h2 { font-size: 24px; font-weight: 600; line-height: 32px; text-wrap: balance; }
  & .dau p { margin: 8px 0 16px; color: var(--phu); text-wrap: pretty; }
  & details { border-top: 1px solid var(--vien); }
  & details:last-child { border-bottom: 1px solid var(--vien); }
  & summary { display: flex; align-items: center; justify-content: space-between; gap: 16px; min-height: 56px; padding: 12px 0; cursor: pointer; list-style: none; }
  & summary::-webkit-details-marker { display: none; }
  & summary:hover h3 { color: var(--dam); }
  & h3 { font-size: 16px; font-weight: 600; line-height: 24px; text-wrap: pretty; }
  & summary svg { width: 20px; height: 20px; color: var(--phu); transition: rotate .2s; }
  & [open] summary svg { rotate: 180deg; }
  & details p { padding: 0 32px 16px 0; color: color-mix(in srgb, var(--chu) 80%, transparent); font-size: 16px; line-height: 24px; text-wrap: pretty; }
  @container (max-width: 640px) {
    section { grid-template-columns: minmax(0, 1fr); gap: 16px; }
    h2 { font-size: 20px; line-height: 28px; }
    .dau { display: contents; }
    .dau p { display: none; }
    .cau { order: 1; }
    .dau .nut { order: 2; }
    details p { padding-right: 0; }
  }
}
@media (prefers-reduced-motion: reduce) {
  .t365-hoi-dap * { animation-duration: 0s !important; transition: none !important; }
}
`}</style>
    </div>
  )
}
