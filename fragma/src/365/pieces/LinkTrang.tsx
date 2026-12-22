import type { AnchorHTMLAttributes, ComponentType, ReactNode } from "react"
import { ArrowRight, ExternalLink, FileText, Plus } from "lucide-react"

type Link = AnchorHTMLAttributes<HTMLAnchorElement> & {
  /** `chinh`, `thuong`, `chim`: dáng nút. `chu`: link chữ. */
  kieu?: "chinh" | "thuong" | "chim" | "chu"
  icon?: ComponentType
  /** Mở thẻ mới, tự có mũi tên và lời báo cho trình đọc màn hình. */
  theMoi?: boolean
  children: ReactNode
}
/** Bấm vào thì sang trang khác. Việc xảy ra tại chỗ (lưu, xoá) thì dùng Nút bấm. */
export function LinkTrang({ kieu = "chu", icon: Icon, theMoi, children, ...con }: Link) {
  return (
    <a
      className={kieu === "chu" ? "chu" : "nut"}
      data-kieu={kieu}
      {...(theMoi && { target: "_blank", rel: "noopener noreferrer" })}
      {...con}
    >
      {Icon && <Icon />}
      {children}
      {theMoi && (
        <>
          <ExternalLink />
          <span className="an">(mở thẻ mới)</span>
        </>
      )}
    </a>
  )
}

/** Cuối trang chi tiết phiếu: một link dáng nút chính, còn lại là link chữ. Dữ liệu giả. */
export default function ViDu() {
  return (
    <div className="t365-link">
      <section className="khung">
        <header>
          <h2>Phiếu PN-1024 đã nhập xong</h2>
          <p>
            48 mặt hàng vào Kho Hà Nội. Xem ở <LinkTrang href="#ton-kho">trang tồn kho</LinkTrang>{" "}
            hoặc <LinkTrang href="#the-kho">thẻ kho</LinkTrang>.
          </p>
        </header>
        <ul>
          <li>
            <FileText />
            <LinkTrang href="#dm-0812">Đơn mua DM-0812</LinkTrang>
            <span>Vật tư Minh An</span>
          </li>
          <li>
            <FileText />
            <LinkTrang href="#huong-dan" theMoi>
              Hướng dẫn nhập kho
            </LinkTrang>
            <span>Tài liệu nội bộ</span>
          </li>
        </ul>
        <footer>
          <LinkTrang kieu="chim" href="#danh-sach">
            Về danh sách
          </LinkTrang>
          <LinkTrang kieu="thuong" href="#pn-1025">
            Phiếu kế tiếp
            <ArrowRight />
          </LinkTrang>
          <LinkTrang kieu="chinh" icon={Plus} href="#tao">
            Tạo phiếu mới
          </LinkTrang>
        </footer>
      </section>
      <style>{`

.t365-link {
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
  & > section { width: min(100%, 640px); }
  & .khung { overflow: hidden; border: 1px solid var(--vien); border-radius: 12px; background: var(--the); box-shadow: 0 1px 2px #1018280a; }
  & .an { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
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
  & header { padding: 16px; }
  & h2 { font-size: 16px; font-weight: 600; line-height: 24px; }
  & header p { color: var(--phu); }
  & .chu { color: var(--dam); font-weight: 600; text-decoration: underline; text-decoration-color: color-mix(in srgb, var(--dam) 35%, transparent); text-underline-offset: 4px; }
  & .chu:hover { text-decoration-color: currentColor; }
  & .chu svg { width: 14px; height: 14px; margin-left: 4px; vertical-align: -2px; }
  & li { display: flex; align-items: center; gap: 8px; min-height: 44px; padding: 0 16px; border-top: 1px solid var(--vien); color: var(--phu); }
  & li .chu { padding: 12px 0; }
  & li > span { margin-left: auto; font-size: 13px; }
  & footer { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 8px; padding: 12px 16px; border-top: 1px solid var(--vien); }
  @container (max-width: 480px) { footer .nut { flex: 1; } footer .nut[data-kieu="chinh"] { flex-basis: 100%; order: -1; } }
}
@media (prefers-reduced-motion: reduce) {
  .t365-link * { animation-duration: 0s !important; transition: none !important; }
}
`}</style>
    </div>
  )
}
