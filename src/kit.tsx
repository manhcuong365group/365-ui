import type { ElementType, ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

/**
 * UI kit nội dung trang (0.15.0): component React mỏng, chỉ gắn lớp của kit.css (không phụ thuộc Tailwind).
 * Laravel/HTML dùng đúng các lớp này (docs/ui-kit.html). Mỗi hệ thống chỉ đổi màu accent qua token --color-primary*.
 */

export type KitTone = "neutral" | "info" | "success" | "warning" | "danger" | "violet" | "primary";

/** Đầu trang: 1 h1 + mô tả + nút bên phải. */
export function PageHeader({ title, description, actions, eyebrow }: { title: ReactNode; description?: ReactNode; actions?: ReactNode; eyebrow?: string }) {
  return (
    <header className="kit-page-header">
      <div style={{ minWidth: 0 }}>
        {eyebrow ? <p className="sr-only">{eyebrow}</p> : null}
        <h1 className="kit-page-title">{title}</h1>
        {description ? <p className="kit-page-desc">{description}</p> : null}
      </div>
      {actions ? <div className="kit-page-actions">{actions}</div> : null}
    </header>
  );
}

/** Thẻ khung: tiêu đề tuỳ chọn. */
export function Card({ title, children, className = "" }: { title?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section className={`kit-card ${className}`}>
      {title ? <h2 className="kit-card-title">{title}</h2> : null}
      {children}
    </section>
  );
}

/** Thẻ số (KPI) một kiểu: ô icon nhạt + nhãn + số lớn + dòng phụ. `href` → bấm được; `current` → đang lọc. */
export function StatCard({ label, value, hint, icon: Icon, tone = "neutral", href, current, as: As = "a" }: {
  label: ReactNode; value: ReactNode; hint?: ReactNode; icon?: LucideIcon; tone?: KitTone; href?: string; current?: boolean; as?: ElementType;
}) {
  const body = (
    <>
      <span className="kit-stat-head">
        {Icon ? <span className="kit-stat-icon" data-tone={tone}><Icon aria-hidden /></span> : null}
        <span className="kit-stat-label">{label}</span>
      </span>
      <span className="kit-stat-value">{value}</span>
      {hint != null ? <span className="kit-stat-hint">{hint}</span> : null}
    </>
  );
  if (href) {
    return <As href={href} className="kit-stat" aria-current={current ? "page" : undefined}>{body}</As>;
  }
  return <div className="kit-stat">{body}</div>;
}

export function StatGrid({ children, label = "Số liệu" }: { children: ReactNode; label?: string }) {
  return <section aria-label={label} className="kit-stat-grid">{children}</section>;
}

/** Nhãn trạng thái (luôn có chữ). */
export function StatusBadge({ tone = "neutral", children }: { tone?: KitTone; children: ReactNode }) {
  return <span className="kit-badge" data-tone={tone === "neutral" ? undefined : tone}>{children}</span>;
}

/** Ô nhập có nhãn + gợi ý/lỗi. */
export function Field({ label, hint, error, children }: { label: ReactNode; hint?: ReactNode; error?: ReactNode; children: ReactNode }) {
  return (
    <label className="kit-field">
      {label}
      {children}
      {error ? <span className="kit-error">{error}</span> : hint ? <span className="kit-hint">{hint}</span> : null}
    </label>
  );
}

/** Trống: nói rõ chưa có gì + việc nên làm. */
export function KitEmpty({ title, children, action, icon: Icon }: { title: string; children?: ReactNode; action?: ReactNode; icon?: LucideIcon }) {
  return (
    <div className="kit-empty" role="status">
      {Icon ? <Icon aria-hidden /> : null}
      <span className="kit-empty-title">{title}</span>
      {children ? <span>{children}</span> : null}
      {action}
    </div>
  );
}
