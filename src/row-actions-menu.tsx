"use client";
import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type ElementType,
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import type { LucideIcon } from "lucide-react";
import { EllipsisVertical } from "lucide-react";

/**
 * Menu thao tác hàng bảng (0.21.1: panel render ra document.body qua portal, không lệch trong @container / bị cắt trong dialog) — nút "⋮" mở danh sách: Xem → nghiệp vụ → Lịch sử → mục đỏ (Hủy/Xóa) cuối, có vạch ngăn.
 * Chỉ gắn lớp kit.css (.kit-row-menu*). Đóng bằng Esc / bấm ngoài / cuộn; mũi tên lên-xuống, Home/End; tự lật lên khi sát đáy.
 */
export interface RowMenuItem {
  label: string;
  /** Icon lucide (component) hoặc node đã dựng sẵn. */
  icon?: LucideIcon | ReactNode;
  /** Bấm chọn. Bỏ qua nếu có `href`. */
  onSelect?: () => void;
  /** Link: render bằng `linkComponent` (mặc định thẻ <a>; Next.js truyền `Link`). */
  href?: string;
  /** Mục nguy hiểm (Hủy, Xóa): chữ đỏ, tự xếp cuối, có vạch ngăn phía trên. */
  danger?: boolean;
  /** Ẩn hẳn mục (không có quyền / không áp dụng). */
  hidden?: boolean;
  /** Mờ, không bấm được; ghi lý do ở `title`. */
  disabled?: boolean;
  /** Chú thích khi rê chuột. */
  title?: string;
  testId?: string;
}

export interface RowActionsMenuProps {
  items: RowMenuItem[];
  /** Tên bản ghi cho trình đọc màn hình, vd mã phiếu: nút đọc "Thao tác PN-0012". */
  recordLabel?: string;
  /** Next.js: `linkComponent={Link}`. */
  linkComponent?: ElementType;
  /** Độ rộng menu (px), mặc định 208. */
  width?: number;
  className?: string;
  triggerTestId?: string;
}

/** Vị trí focus kế tiếp cho mũi tên/Home/End; -1 nếu phím khác. */
export function nextMenuIndex(key: string, current: number, count: number): number {
  if (count <= 0) return -1;
  switch (key) {
    case "ArrowDown": return (current + 1) % count;
    case "ArrowUp": return (current - 1 + count) % count;
    case "Home": return 0;
    case "End": return count - 1;
    default: return -1;
  }
}

/** Mép trên của menu: dưới nút, không đủ thì trên nút; cả hai đều không đủ (màn thấp, menu dài) thì dời vào trong màn, chấp nhận che nút. */
export function menuTop(trigger: { top: number; bottom: number }, height: number, screen: number): number {
  const below = trigger.bottom + 4;
  if (below + height <= screen - 4) return below;
  const above = trigger.top - height - 4;
  return above >= 4 ? above : Math.max(4, screen - height - 4);
}

function renderIcon(icon: RowMenuItem["icon"]) {
  if (!icon) return null;
  if (typeof icon === "function" || (typeof icon === "object" && icon !== null && "render" in icon)) {
    const Icon = icon as LucideIcon;
    return <Icon size={16} />;
  }
  return icon as ReactNode;
}

export function RowActionsMenu({ items: all, recordLabel, linkComponent: LinkComp = "a", width = 208, className, triggerTestId }: RowActionsMenuProps) {
  const visible = all.filter((i) => !i.hidden);
  // Mục đỏ luôn cuối, giữ thứ tự trong mỗi nhóm.
  const items = [...visible.filter((i) => !i.danger), ...visible.filter((i) => i.danger)];
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState<{ top: number; left: number } | null>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Array<HTMLElement | null>>([]);
  const menuId = useId();
  const name = recordLabel ? `Thao tác ${recordLabel}` : "Thao tác";

  const close = useCallback((restoreFocus: boolean) => {
    setOpen(false);
    setPos(null);
    if (restoreFocus) triggerRef.current?.focus();
  }, []);

  // Đo menu thật rồi đặt: dưới nút, sát đáy thì lật lên; không tràn trái/phải.
  useLayoutEffect(() => {
    if (!open) return;
    const rect = triggerRef.current?.getBoundingClientRect();
    const h = menuRef.current?.offsetHeight ?? 0;
    if (!rect) return;
    const top = menuTop(rect, h, window.innerHeight);
    const left = Math.max(4, Math.min(rect.right - width, window.innerWidth - width - 4));
    setPos({ top, left });
  }, [open, width]);

  // Focus mục đầu sau khi menu đã hiện (lúc đo còn visibility:hidden, không nhận focus).
  const placed = open && pos !== null;
  useEffect(() => {
    if (placed) itemRefs.current.find((el) => el && !(el as HTMLButtonElement).disabled)?.focus({ preventScroll: true });
  }, [placed]);

  useEffect(() => {
    if (!open) return;
    const openedAt = Date.now();
    const onPointer = (e: PointerEvent) => {
      const t = e.target as Node;
      if (menuRef.current?.contains(t) || triggerRef.current?.contains(t)) return;
      close(false);
    };
    // Bỏ qua cú cuộn do focus ngay sau khi mở.
    const onScroll = (e: Event) => {
      if (menuRef.current?.contains(e.target as Node)) return;
      if (Date.now() - openedAt > 250) close(false);
    };
    document.addEventListener("pointerdown", onPointer);
    window.addEventListener("scroll", onScroll, true);
    window.addEventListener("resize", onScroll);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      window.removeEventListener("scroll", onScroll, true);
      window.removeEventListener("resize", onScroll);
    };
  }, [open, close]);

  if (items.length === 0) return null;

  const onMenuKeyDown = (e: ReactKeyboardEvent) => {
    if (e.key === "Escape") { e.preventDefault(); close(true); return; }
    if (e.key === "Tab") { close(true); return; }
    // Chỉ đi qua mục bấm được (nút disabled không nhận focus → kẹt).
    const enabled = itemRefs.current.filter((el): el is HTMLElement => !!el && !(el as HTMLButtonElement).disabled);
    const current = enabled.findIndex((el) => el === document.activeElement);
    const next = nextMenuIndex(e.key, current, enabled.length);
    if (next >= 0) { e.preventDefault(); enabled[next].focus({ preventScroll: true }); enabled[next].scrollIntoView?.({ block: "nearest" }); }
  };

  const firstDanger = items.findIndex((i) => i.danger);
  itemRefs.current.length = items.length;

  return (
    <div className={className ? `kit-row-menu ${className}` : "kit-row-menu"}>
      <button
        ref={triggerRef}
        type="button"
        className="kit-row-menu__trigger"
        aria-label={name}
        title="Thao tác"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        data-testid={triggerTestId}
        onClick={() => (open ? close(false) : setOpen(true))}
        onKeyDown={(e) => {
          if (!open && (e.key === "ArrowDown" || e.key === "Enter" || e.key === " ")) { e.preventDefault(); setOpen(true); }
        }}
      >
        <EllipsisVertical size={16} aria-hidden />
      </button>
      {open && createPortal(
        <div
          ref={menuRef}
          id={menuId}
          role="menu"
          aria-label={name}
          className="kit-row-menu__list"
          onKeyDown={onMenuKeyDown}
          style={{ position: "fixed", width, top: pos?.top ?? -9999, left: pos?.left ?? -9999, visibility: pos ? "visible" : "hidden" }}
        >
          {items.map((item, idx) => {
            const common = {
              ref: (el: HTMLElement | null) => { itemRefs.current[idx] = el; },
              role: "menuitem",
              tabIndex: -1,
              className: "kit-row-menu__item",
              "data-danger": item.danger ? "" : undefined,
              "data-separator": idx === firstDanger && idx > 0 ? "" : undefined,
              title: item.title,
              "data-testid": item.testId,
            };
            const body = (
              <>
                {item.icon ? <span aria-hidden className="kit-row-menu__icon">{renderIcon(item.icon)}</span> : null}
                <span className="kit-row-menu__label">{item.label}</span>
              </>
            );
            return item.href && !item.disabled ? (
              <LinkComp key={`${item.label}-${idx}`} href={item.href} {...common} onClick={() => close(false)}>{body}</LinkComp>
            ) : (
              <button key={`${item.label}-${idx}`} type="button" {...common} disabled={item.disabled}
                onClick={() => { close(true); item.onSelect?.(); }}>{body}</button>
            );
          })}
        </div>,
        // <dialog>.showModal() khoá mọi thứ ngoài nó → portal vào chính dialog đó; còn lại ra body.
        triggerRef.current?.closest("dialog") ?? document.body,
      )}
    </div>
  );
}
