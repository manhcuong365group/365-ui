"use client";
import { useEffect, useId, useRef, useState, type AnchorHTMLAttributes, type ButtonHTMLAttributes, type ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { ArrowLeft, Ellipsis, SlidersHorizontal } from "lucide-react";

/**
 * Mẫu trang chuẩn (0.19.0). Chỉ gắn lớp kit.css (@import "@365/ui/kit.css").
 * Thứ tự: <StickyPageHeader/> → <FilterBar/> → <KitTabs/> → <TableToolbar/> → bảng (.kit-table-wrap) → <KitEmpty/>.
 */

export type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";
export type ButtonSize = "sm" | "md";

type BtnBase = { variant?: ButtonVariant; size?: ButtonSize; icon?: LucideIcon; iconOnly?: boolean; children?: ReactNode };

function btnProps({ variant = "secondary", size = "md", iconOnly }: BtnBase) {
  return {
    "data-variant": variant,
    "data-size": size === "sm" ? "sm" : undefined,
    "data-icon-only": iconOnly ? "" : undefined,
  };
}

/** Nút: 1 dòng (không xuống dòng), icon + chữ. Nút trong bảng dùng size="sm". iconOnly bắt buộc aria-label. */
export function Button({ variant, size, icon: Icon, iconOnly, children, className = "", type = "button", ...rest }: BtnBase & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button type={type} className={`kit-btn ${className}`} {...btnProps({ variant, size, iconOnly })} {...rest}>
      {Icon ? <Icon aria-hidden /> : null}
      {iconOnly ? null : children}
    </button>
  );
}

/** Link mang dáng nút (điều hướng). Dùng `as` để truyền next/link. */
export function ButtonLink({ variant, size, icon: Icon, iconOnly, children, className = "", as: As = "a", ...rest }: BtnBase & AnchorHTMLAttributes<HTMLAnchorElement> & { as?: React.ElementType }) {
  return (
    <As className={`kit-btn ${className}`} {...btnProps({ variant, size, iconOnly })} {...rest}>
      {Icon ? <Icon aria-hidden /> : null}
      {iconOnly ? null : children}
    </As>
  );
}

/** Link chữ (vd "Lịch sử"): màu chính, gạch khi rê. tone="muted" cho link phụ. */
export function TextLink({ icon: Icon, tone, children, className = "", as: As = "a", ...rest }: { icon?: LucideIcon; tone?: "muted"; children: ReactNode; as?: React.ElementType } & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <As className={`kit-link ${className}`} data-tone={tone} {...rest}>
      {Icon ? <Icon aria-hidden /> : null}
      {children}
    </As>
  );
}

/**
 * Đầu trang dính: Quay về (trên tiêu đề, trái) + h1 + mô tả ngắn + chú thích + hành động (phải).
 * Dính dưới thanh trên khi cuộn; 390px ẩn mô tả/chú thích, nút giãn đều.
 */
export function StickyPageHeader({ title, description, note, actions, moreActions, backHref, backLabel = "Quay về", backAs: BackAs = "a", sticky = true }: {
  title: ReactNode; description?: ReactNode; note?: ReactNode; actions?: ReactNode; /** Hành động phụ: máy tính hiện cạnh nút chính, điện thoại gom vào nút "…" (render 2 lần: không đặt id/ref trong đây). */ moreActions?: ReactNode; backHref?: string; backLabel?: string; backAs?: React.ElementType; sticky?: boolean;
}) {
  const ref = useRef<HTMLElement>(null);
  const [stuck, setStuck] = useState(false);
  useEffect(() => {
    if (!sticky) return;
    const onScroll = () => {
      const el = ref.current;
      if (!el) return;
      const top = parseFloat(getComputedStyle(el).top) || 0;
      setStuck(el.getBoundingClientRect().top <= top + 0.5 && window.scrollY > 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [sticky]);
  return (
    <header ref={ref} className="kit-page-header" data-sticky={sticky ? "" : undefined} data-stuck={stuck ? "" : undefined}>
      <div>
        {backHref ? <BackAs href={backHref} className="kit-page-back"><ArrowLeft aria-hidden width={16} height={16} />{backLabel}</BackAs> : null}
        <h1 className="kit-page-title">{title}</h1>
        {description ? <p className="kit-page-desc">{description}</p> : null}
        {note ? <p className="kit-note">{note}</p> : null}
      </div>
      {actions || moreActions ? (
        <div className="kit-page-actions" data-has-more={moreActions ? "" : undefined}>
          {moreActions ? <span className="kit-page-more-inline">{moreActions}</span> : null}
          {moreActions ? (
            <PageMore>{moreActions}</PageMore>
          ) : null}
          {actions}
        </div>
      ) : null}
    </header>
  );
}

/**
 * Hàng lọc 2 tầng (0.22.0): tầng 1 = ô tìm + 1–3 lọc hay dùng + nút; tầng 2 (`advanced`) = lọc thêm, ẩn sau nút "Lọc thêm"
 * (hiện số lọc đang bật qua `advancedCount`). Bỏ `advanced` → 1 tầng như cũ.
 */
export function FilterBar({ children, actions, onSubmit, label = "Bộ lọc", advanced, advancedCount = 0, defaultAdvancedOpen }: {
  children: ReactNode; actions?: ReactNode; onSubmit?: React.FormEventHandler<HTMLFormElement>; label?: string;
  advanced?: ReactNode; advancedCount?: number; defaultAdvancedOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultAdvancedOpen ?? false);
  const panelId = useId();
  return (
    <form role="search" aria-label={label} className="kit-filterbar" data-tiered={advanced ? "" : undefined} onSubmit={onSubmit}>
      {children}
      {advanced || actions ? (
        <div className="kit-filterbar__actions">
          {advanced ? (
            <button type="button" className="kit-btn" aria-expanded={open} aria-controls={panelId} onClick={() => setOpen((o) => !o)}>
              <SlidersHorizontal aria-hidden />Lọc thêm{advancedCount > 0 ? <span className="kit-tab__count">{advancedCount}</span> : null}
            </button>
          ) : null}
          {actions}
        </div>
      ) : null}
      {advanced ? <div id={panelId} className="kit-filterbar__advanced" hidden={!open}>{advanced}</div> : null}
    </form>
  );
}

export type KitTabItem = { key: string; label: ReactNode; icon?: ReactNode; href?: string; count?: number; current?: boolean; onSelect?: () => void; disabled?: boolean; panelId?: string };

/**
 * Tabs DUY NHẤT của 365 (0.25.0): gạch chân, cuộn ngang khi tràn (tab đang chọn tự cuộn vào khung), badge đếm `count`, ←/→/Home/End.
 * - Có `href` → điều hướng: <nav> + link aria-current="page" (mỗi tab một URL, vd ?tab=).
 * - Không `href` → role="tablist"/"tab" + aria-selected, roving tabindex; `panelId` → aria-controls.
 */
export function KitTabs({ items, label, linkAs: LinkAs = "a" }: { items: KitTabItem[]; label: string; linkAs?: React.ElementType }) {
  const ref = useRef<HTMLElement>(null);
  const isNav = items.some((t) => t.href);
  useEffect(() => {
    const el = ref.current?.querySelector<HTMLElement>('[aria-current="page"],[aria-selected="true"]');
    const box = ref.current;
    if (el && box && box.scrollWidth > box.clientWidth) box.scrollLeft += el.getBoundingClientRect().left - box.getBoundingClientRect().left - (box.clientWidth - el.offsetWidth) / 2;
  });
  const onKey = (e: React.KeyboardEvent) => {
    const all = Array.from(ref.current?.querySelectorAll<HTMLElement>(".kit-tab:not([aria-disabled=\"true\"]):not(:disabled)") ?? []);
    const i = all.indexOf(document.activeElement as HTMLElement);
    if (i < 0) return;
    const n = e.key === "ArrowRight" ? (i + 1) % all.length : e.key === "ArrowLeft" ? (i - 1 + all.length) % all.length : e.key === "Home" ? 0 : e.key === "End" ? all.length - 1 : -1;
    if (n < 0) return;
    e.preventDefault();
    all[n].focus();
    if (!isNav) all[n].click();
  };
  const inner = (t: KitTabItem) => <>{t.icon}{t.label}{t.count != null ? <span className="kit-tab__count">{t.count}</span> : null}</>;
  return isNav ? (
    <nav ref={ref} className="kit-tabs" aria-label={label} onKeyDown={onKey}>
      {items.map((t) => (
        <LinkAs key={t.key} href={t.href} className="kit-tab" aria-current={t.current ? "page" : undefined}>{inner(t)}</LinkAs>
      ))}
    </nav>
  ) : (
    <div ref={ref as React.RefObject<HTMLDivElement>} role="tablist" className="kit-tabs" aria-label={label} onKeyDown={onKey}>
      {items.map((t) => (
        <button key={t.key} type="button" role="tab" className="kit-tab" aria-selected={!!t.current} aria-controls={t.panelId}
          tabIndex={t.current ? 0 : -1} disabled={t.disabled} onClick={t.onSelect}>{inner(t)}</button>
      ))}
    </div>
  );
}

/** Thanh công cụ bảng: HÀNG RIÊNG trên bảng, căn phải (Tùy chỉnh cột, Xuất…). `start` = đếm/ghi chú bên trái. */
export function TableToolbar({ children, start }: { children: ReactNode; start?: ReactNode }) {
  return (
    <div className="kit-table-toolbar">
      {start ? <div className="kit-table-toolbar__start">{start}</div> : null}
      {children}
    </div>
  );
}

/** Ô thao tác cuối hàng bảng: các nút sm cùng một dòng. */
export function RowActions({ children }: { children: ReactNode }) {
  return <div className="kit-row-actions">{children}</div>;
}

/** Menu "…" của đầu trang (điện thoại): đóng khi chọn mục, bấm ra ngoài, hoặc Esc (trả focus về nút "…"). */
function PageMore({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDetailsElement>(null);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const close = (focus: boolean) => {
      const el = ref.current;
      if (!el) return;
      el.open = false;
      if (focus) el.querySelector("summary")?.focus();
    };
    const onDown = (e: PointerEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) close(false); };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { e.preventDefault(); close(true); } };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("pointerdown", onDown); document.removeEventListener("keydown", onKey); };
  }, [open]);
  return (
    <details ref={ref} className="kit-page-more" onToggle={(e) => setOpen(e.currentTarget.open)}
      onClick={(e) => { if ((e.target as HTMLElement).closest(".kit-page-more__menu")) e.currentTarget.open = false; }}>
      <summary className="kit-btn" data-icon-only="" aria-label="Thao tác khác"><Ellipsis aria-hidden /></summary>
      <div className="kit-page-more__menu">{children}</div>
    </details>
  );
}
