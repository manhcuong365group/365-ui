import type { ElementType, ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { ChevronRight } from "lucide-react";

/**
 * Kiểu mobile "thẻ trắng bo tròn trên nền xám nhạt" (0.26.0). Chỉ gắn lớp soft.css (@import "@365/ui/soft.css").
 * Bố cục: <SoftPage> → <SoftSection title> → <SoftList>/<SoftGrid>; <SoftStats>, <SoftChips>, <SoftTabBar> (tối đa 5 mục).
 * `as` nhận next/link (hàm → chỉ truyền từ client component).
 */

export function SoftPage({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`soft-page ${className}`}>{children}</div>;
}

/** Nhóm: tiêu đề chữ xám nhỏ phía trên + thẻ trắng. */
export function SoftSection({ title, children }: { title?: ReactNode; children: ReactNode }) {
  return (
    <section className="soft-section">
      {title ? <h2>{title}</h2> : null}
      <div className="soft-card">{children}</div>
    </section>
  );
}

export type SoftItem = { label: string; icon?: LucideIcon; href?: string; onSelect?: () => void; value?: ReactNode; danger?: boolean };

function Touch({ it, className, as: As = "a", children }: { it: Pick<SoftItem, "href" | "onSelect" | "danger">; className: string; as?: ElementType; children: ReactNode }) {
  const tone = it.danger ? "danger" : undefined;
  return it.href
    ? <As href={it.href} className={className} data-tone={tone}>{children}</As>
    : <button type="button" onClick={it.onSelect} className={className} data-tone={tone}>{children}</button>;
}

/** Danh sách cài đặt: icon nét mảnh + chữ + ">". */
export function SoftList({ items, as }: { items: SoftItem[]; as?: ElementType }) {
  return (
    <ul className="soft-list">
      {items.map(({ icon: Icon, ...it }) => (
        <li key={it.label}>
          <Touch it={it} as={as} className="soft-row">
            {Icon ? <Icon aria-hidden /> : null}
            <span className="soft-row__label">{it.label}</span>
            {it.value != null ? <span className="soft-row__value">{it.value}</span> : null}
            <ChevronRight className="soft-row__chev" aria-hidden />
          </Touch>
        </li>
      ))}
    </ul>
  );
}

/** Lưới menu 4 cột: ô icon bo tròn + tên ngắn (≤ 2 dòng). */
export function SoftGrid({ items, as }: { items: SoftItem[]; as?: ElementType }) {
  return (
    <ul className="soft-grid">
      {items.map(({ icon: Icon, ...it }) => (
        <li key={it.label}>
          <Touch it={it} as={as} className="soft-tile">
            <span className="soft-tile__icon">{Icon ? <Icon aria-hidden /> : null}</span>
            <span>{it.label}</span>
          </Touch>
        </li>
      ))}
    </ul>
  );
}

/** Chip lọc viên thuốc: chọn = tô màu nhấn. */
export function SoftChips({ items, value, onChange, label = "Bộ lọc" }: { items: { value: string; label: string; count?: number }[]; value: string; onChange: (v: string) => void; label?: string }) {
  return (
    <div className="soft-chips" role="group" aria-label={label}>
      {items.map((c) => (
        <button key={c.value} type="button" className="soft-chip" aria-pressed={c.value === value} onClick={() => onChange(c.value)}>
          {c.label}
          {c.count ? <span className="soft-count">{c.count}</span> : null}
        </button>
      ))}
    </div>
  );
}

/** Hàng số liệu 2 ô cạnh nhau (cao bằng nhau). Truyền đúng 2 mục. */
export function SoftStats({ items, as: As = "a" }: { items: { label: string; value: ReactNode; hint?: ReactNode; href?: string }[]; as?: ElementType }) {
  return (
    <ul className="soft-stats">
      {items.map((s) => {
        const body = (
          <>
            <span className="soft-stat__label">{s.label}</span>
            <span className="soft-stat__value">{s.value}</span>
            {s.hint != null ? <span className="soft-stat__hint">{s.hint}</span> : null}
          </>
        );
        return <li key={s.label} style={{ display: "grid" }}>{s.href ? <As href={s.href} className="soft-stat">{body}</As> : <div className="soft-stat">{body}</div>}</li>;
      })}
    </ul>
  );
}

/** Tiêu đề khối có mũi tên ">" (bấm được khi có href). */
export function SoftTitle({ children, href, as: As = "a" }: { children: ReactNode; href?: string; as?: ElementType }) {
  return (
    <h2 className="soft-title">
      {href ? <As href={href}>{children}<ChevronRight aria-hidden /></As> : <>{children}<ChevronRight aria-hidden /></>}
    </h2>
  );
}

/** Thanh tab dưới viên thuốc nổi, tối đa 5 mục, `count` = chấm số đếm. */
export function SoftTabBar({ items, label = "Điều hướng", as: As = "a" }: { items: { label: string; icon: LucideIcon; href: string; current?: boolean; count?: number }[]; label?: string; as?: ElementType }) {
  return (
    <nav className="soft-tabbar" aria-label={label}>
      {items.slice(0, 5).map(({ icon: Icon, ...t }) => (
        <As key={t.label} href={t.href} className="soft-tabbar__item" aria-current={t.current ? "page" : undefined}>
          <Icon aria-hidden />
          <span>{t.label}</span>
          {t.count ? <span className="soft-count" aria-label={`${t.count} mục mới`}>{t.count > 99 ? "99+" : t.count}</span> : null}
        </As>
      ))}
    </nav>
  );
}
