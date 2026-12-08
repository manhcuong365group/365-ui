"use client";

import { useCallback, useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { ArrowDown, ArrowUp, ArrowUpDown, CalendarDays, Check, ChevronDown, Plus } from "lucide-react";

/*
 * 0.22.0 — SearchSelect (combobox), DateInput (dd/mm/yyyy, giờ VN), DataTable. CSS: SearchSelect + DateInput ở form-controls.css
 * (0.23.0, nạp riêng được; kit.css đã gồm), DataTable ở kit.css (mục 0.22.0).
 * Tra cứu: namethatui.com/web/{combobox, date-picker, data-table}.
 */

/* ---------------- Tiện ích ---------------- */

/** Bỏ dấu + chữ thường: gõ "cuon film" ra "Cuộn Film". */
export const foldVi = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d").replace(/Đ/g, "d").toLowerCase();

const VN_TZ = "Asia/Ho_Chi_Minh";

/** Ngày hôm nay theo giờ Việt Nam, dạng ISO yyyy-mm-dd (không lấy múi giờ máy người dùng). */
export function todayVN(now: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: VN_TZ, year: "numeric", month: "2-digit", day: "2-digit" }).format(now);
}

/** ISO yyyy-mm-dd (hoặc Date/timestamp) → dd/mm/yyyy theo giờ VN. Sai định dạng → "". */
export function formatDateVN(v: string | Date | number | null | undefined): string {
  if (v == null || v === "") return "";
  if (typeof v === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v)) {
    const [y, m, d] = v.split("-");
    return `${d}/${m}/${y}`;
  }
  const date = v instanceof Date ? v : new Date(v);
  if (Number.isNaN(date.getTime())) return "";
  const [y, m, d] = todayVN(date).split("-");
  return `${d}/${m}/${y}`;
}

/** dd/mm/yyyy (cho phép d/m/yyyy, dấu - hoặc .) → ISO yyyy-mm-dd; ngày không có thật (31/02) → null. */
export function parseDateVN(text: string): string | null {
  const m = text.trim().match(/^(\d{1,2})[/.-](\d{1,2})[/.-](\d{4})$/);
  if (!m) return null;
  const d = Number(m[1]), mo = Number(m[2]), y = Number(m[3]);
  const dt = new Date(Date.UTC(y, mo - 1, d));
  if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== mo - 1 || dt.getUTCDate() !== d) return null;
  return `${y}-${String(mo).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
}

/** Gõ toàn số thì tự chèn "/": 0412 → 04/12, 04122026 → 04/12/2026. Có dấu phân cách (dán 1/12/2026, 2026-12-04) thì giữ nguyên. */
function maskDate(raw: string): string {
  const digits = raw.replace(/\D/g, "").slice(0, 8);
  /* Có dấu phân cách không đúng vị trí dd/mm/ (dán 1/12/2026, 2026-12-04) → giữ nguyên để parse. */
  if (/\D/.test(raw) && !/^\d{2}(\/(\d{2}(\/\d{0,4})?)?)?$/.test(raw)) return raw.replace(/[^\d/.-]/g, "").slice(0, 10);
  if (digits.length <= 2) return digits;
  if (digits.length <= 4) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
  return `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4)}`;
}

/** Vị trí bảng nổi: position fixed theo ô → không bị khung cuộn/hộp thoại cắt; gần đáy màn hình thì mở lên. */
function usePopoverPosition(open: boolean, anchor: React.RefObject<HTMLElement | null>, need = 300) {
  // fixed ngay từ đầu: lần vẽ đầu bảng nổi không nằm trong luồng cuối body (làm trang dài ra/cuộn).
  const [style, setStyle] = useState<CSSProperties>({ position: "fixed", top: 0, left: 0, visibility: "hidden" });
  const place = useCallback(() => {
    const r = anchor.current?.getBoundingClientRect();
    if (!r) return;
    const gap = 4;
    const below = window.innerHeight - r.bottom - gap - 8;
    const above = r.top - gap - 8;
    const up = below < need && above > below;
    const width = Math.min(Math.max(r.width, 256), window.innerWidth - 16);
    const left = Math.max(8, Math.min(r.left, window.innerWidth - width - 8));
    setStyle({ position: "fixed", left, width, maxHeight: Math.max(160, Math.min(need, up ? above : below)), ...(up ? { bottom: window.innerHeight - r.top + gap } : { top: r.bottom + gap }) });
  }, [anchor, need]);
  useLayoutEffect(() => {
    if (!open) return;
    place();
    window.addEventListener("resize", place);
    const onScroll = (e: Event) => { if (!(e.target instanceof Node && (e.target as Element).closest?.(".kit-popover"))) place(); };
    window.addEventListener("scroll", onScroll, true);
    return () => {
      window.removeEventListener("resize", place);
      window.removeEventListener("scroll", onScroll, true);
    };
  }, [open, place]);
  return style;
}

/* ---------------- SearchSelect ---------------- */

export type SearchSelectOption = { value: string; label: string; /** Chữ phụ bên phải (tồn kho, SĐT…), cũng được tìm. */ hint?: string; disabled?: boolean };

export type SearchSelectProps = {
  options: SearchSelectOption[];
  /** Kiểm soát: value + onChange. Tự quản: defaultValue. */
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  /** Có `name` → gửi form qua ô ẩn như `<select>` cũ. */
  name?: string;
  id?: string;
  /** Bắt buộc khi không có `<label htmlFor>` bọc ngoài. */
  ariaLabel?: string;
  placeholder?: string;
  /** Chữ mờ khi đang mở danh sách mà chưa chọn gì, vd "Tìm mã, tên khách…" (0.23.0). Không có → dùng `placeholder`. */
  searchPlaceholder?: string;
  /** Thêm dòng "không chọn" (value ""), vd "Tất cả kho". */
  emptyLabel?: string;
  /** Hiện "Thêm mới" cuối danh sách (mở form tạo nhanh). */
  onAddNew?: () => void;
  addNewLabel?: string;
  required?: boolean;
  disabled?: boolean;
  invalid?: boolean;
  /** Số dòng tối đa hiện (danh sách dài vẫn nhanh); gõ thêm để thu hẹp. */
  limit?: number;
  className?: string;
};

/** Tách "AT-0155 · Tên hàng" → mã đậm + tên. */
function OptionText({ label }: { label: string }) {
  const i = label.indexOf(" · ");
  if (i < 0) return <span className="kit-combobox__text">{label}</span>;
  return (
    <span className="kit-combobox__text">
      <b>{label.slice(0, i)}</b>
      <span className="kit-combobox__sep"> · </span>
      {label.slice(i + 3)}
    </span>
  );
}

/**
 * Ô chọn có tìm (combobox, ARIA 1.2): thay `<select>` khi danh sách dài. Gõ mã/tên (không dấu được, nhiều từ),
 * ↑ ↓ Home End Enter Esc Tab. Gộp từ bản Kho (thêm mới, bảng nổi fixed) + Cửa hàng (gõ thẳng, ô ẩn name, hint, limit).
 */
export function SearchSelect({
  options, value, defaultValue = "", onChange, name, id, ariaLabel, placeholder = "Gõ mã hoặc tên để tìm…", searchPlaceholder, emptyLabel,
  onAddNew, addNewLabel = "Thêm mới", required, disabled, invalid, limit = 80, className = "",
}: SearchSelectProps) {
  const uid = useId();
  const inputId = id ?? `${uid}-i`;
  const listId = `${uid}-l`;
  const [inner, setInner] = useState(defaultValue);
  const cur = value ?? inner;
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const box = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const pop = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const panel = usePopoverPosition(open, box);
  const selected = options.find((o) => o.value === cur);

  const all = useMemo(() => (emptyLabel !== undefined ? [{ value: "", label: emptyLabel } as SearchSelectOption, ...options] : options), [options, emptyLabel]);
  const hits = useMemo(() => {
    const words = foldVi(q.trim()).split(/\s+/).filter(Boolean);
    const found = words.length ? all.filter((o) => { const t = foldVi(`${o.label} ${o.hint ?? ""}`); return words.every((w) => t.includes(w)); }) : all;
    return found.slice(0, limit);
  }, [all, q, limit]);
  /** Dòng cuối bàn phím đi tới được: các kết quả + "Thêm mới". */
  const count = hits.length + (onAddNew ? 1 : 0);

  useEffect(() => {
    if (!open) return;
    const close = (e: PointerEvent) => { const t = e.target as Node; if (!box.current?.contains(t) && !pop.current?.contains(t)) { setOpen(false); setQ(""); } };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, [open]);
  // Chỉ cuộn trong danh sách — scrollIntoView kéo cả trang khi bảng nổi chưa kịp đặt vị trí (0.23.1).
  useEffect(() => {
    const ul = list.current, el = open ? ul?.querySelector<HTMLElement>(`[data-i="${active}"]`) : null;
    if (!ul || !el) return;
    const a = el.getBoundingClientRect(), b = ul.getBoundingClientRect();
    if (a.top < b.top) ul.scrollTop -= b.top - a.top;
    else if (a.bottom > b.bottom) ul.scrollTop += a.bottom - b.bottom;
  }, [active, open]);

  const openList = () => {
    if (disabled) return;
    const at = hits.findIndex((h) => h.value === cur);
    setActive(at >= 0 ? at : 0);
    setOpen(true);
  };
  const pick = (o: SearchSelectOption) => {
    if (o.disabled) return;
    if (value === undefined) setInner(o.value);
    onChange?.(o.value);
    setOpen(false);
    setQ("");
  };
  const addNew = () => { setOpen(false); setQ(""); onAddNew?.(); };
  const onKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") { e.preventDefault(); if (!open) openList(); else setActive((a) => Math.min(a + 1, count - 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); if (!open) openList(); else setActive((a) => Math.max(a - 1, 0)); }
    else if (e.key === "Home" && open) { e.preventDefault(); setActive(0); }
    else if (e.key === "End" && open) { e.preventDefault(); setActive(Math.max(count - 1, 0)); }
    else if (e.key === "Enter" && open) {
      e.preventDefault();
      if (active < hits.length) { const h = hits[active]; if (h) pick(h); } else if (onAddNew) addNew();
    } else if (e.key === "Escape" && open) { e.preventDefault(); e.stopPropagation(); setOpen(false); setQ(""); }
    else if (e.key === "Tab" && open) { setOpen(false); setQ(""); }
  };

  return (
    <div ref={box} className={`kit-combobox ${className}`} data-open={open ? "" : undefined}>
      {name ? <input type="hidden" name={name} value={cur} /> : null}
      <input
        ref={input}
        id={inputId}
        className="kit-input kit-combobox__input"
        role="combobox"
        aria-expanded={open}
        aria-controls={listId}
        aria-autocomplete="list"
        aria-label={ariaLabel}
        aria-invalid={invalid || undefined}
        aria-activedescendant={open && active < count ? `${uid}-o${active}` : undefined}
        required={required && !cur}
        autoComplete="off"
        disabled={disabled}
        value={open ? q : selected?.label ?? (cur && emptyLabel === undefined ? cur : "")}
        placeholder={open && selected ? selected.label : open && searchPlaceholder ? searchPlaceholder : !cur && emptyLabel ? emptyLabel : placeholder}
        title={selected?.label}
        onClick={openList}
        onChange={(e) => { setQ(e.target.value); setOpen(true); setActive(0); }}
        onKeyDown={onKey}
      />
      <ChevronDown className="kit-combobox__chevron" aria-hidden />
      {open ? createPortal(
        <div ref={pop} className="kit-popover kit-combobox__panel" style={panel}>
          <ul ref={list} id={listId} role="listbox" aria-label={ariaLabel} className="kit-combobox__list">
            {hits.length === 0 ? <li className="kit-combobox__empty" role="presentation">Không thấy kết quả phù hợp</li> : hits.map((o, i) => (
              <li
                key={`${i}:${o.value}`}
                id={`${uid}-o${i}`}
                data-i={i}
                role="option"
                aria-selected={o.value === cur}
                aria-disabled={o.disabled || undefined}
                data-active={i === active ? "" : undefined}
                className="kit-combobox__option"
                onMouseDown={(e) => { e.preventDefault(); pick(o); }}
                onMouseEnter={() => setActive(i)}
              >
                {o.value === "" ? <span className="kit-combobox__text kit-combobox__muted">{o.label}</span> : <OptionText label={o.label} />}
                {o.hint ? <span className="kit-combobox__hint">{o.hint}</span> : null}
                {o.value === cur ? <Check className="kit-combobox__check" aria-hidden /> : null}
              </li>
            ))}
            {all.length > hits.length && hits.length === limit ? <li className="kit-combobox__empty" role="presentation">Gõ thêm để thu hẹp…</li> : null}
            {onAddNew ? (
              <li id={`${uid}-o${hits.length}`} data-i={hits.length} role="option" aria-selected={false} data-active={active === hits.length ? "" : undefined}
                className="kit-combobox__option kit-combobox__add" onMouseDown={(e) => { e.preventDefault(); addNew(); }} onMouseEnter={() => setActive(hits.length)}>
                <Plus aria-hidden />{addNewLabel}
              </li>
            ) : null}
          </ul>
        </div>,
        box.current?.closest("dialog") ?? document.body,
      ) : null}
    </div>
  );
}

/* ---------------- DateInput ---------------- */

export type DateInputProps = {
  /** Giá trị ISO yyyy-mm-dd ("" = trống). Kiểm soát: value + onChange; tự quản: defaultValue. */
  value?: string;
  defaultValue?: string;
  onChange?: (iso: string) => void;
  /** Có `name` → gửi form giá trị ISO qua ô ẩn. */
  name?: string;
  id?: string;
  ariaLabel?: string;
  min?: string;
  max?: string;
  required?: boolean;
  disabled?: boolean;
  invalid?: boolean;
  className?: string;
};

/**
 * Ô ngày luôn hiện dd/mm/yyyy (không theo ngôn ngữ trình duyệt), gõ số tự chèn "/", nút lịch mở bộ chọn của máy.
 * Lưu/gửi ISO yyyy-mm-dd. Ngày sai → viền đỏ + aria-invalid, không gọi onChange.
 */
export function DateInput({ value, defaultValue = "", onChange, name, id, ariaLabel, min, max, required, disabled, invalid, className = "" }: DateInputProps) {
  const uid = useId();
  const inputId = id ?? `${uid}-d`;
  const [inner, setInner] = useState(defaultValue);
  const iso = value ?? inner;
  const [text, setText] = useState(formatDateVN(iso));
  const [bad, setBad] = useState(false);
  const picker = useRef<HTMLInputElement>(null);
  const textRef = useRef<HTMLInputElement>(null);
  /** Chữ còn dở/sai/ngoài khoảng → báo cho trình duyệt để form không gửi (tránh server nhận rỗng, xoá ngày cũ). */
  useEffect(() => {
    const d = text ? parseDateVN(text) : "";
    const msg = !text ? "" : !d ? "Ngày chưa đúng, nhập dạng dd/mm/yyyy" : (min && d < min) || (max && d > max) ? "Ngày nằm ngoài khoảng cho phép" : "";
    textRef.current?.setCustomValidity(msg);
  }, [text, min, max]);
  /** Đổi do chính ô chữ → không ghi đè chữ đang gõ; đổi từ ngoài (value mới, bộ chọn lịch) → hiện lại. */
  const typedIso = useRef<string | null>(null);
  useEffect(() => {
    const typed = typedIso.current === iso; typedIso.current = null; if (typed) return;
    setText(formatDateVN(iso)); setBad(false);
  }, [iso]);

  const commit = (next: string, typed = false) => {
    if (next === iso) return;
    typedIso.current = typed ? next : null;
    if (value === undefined) setInner(next);
    onChange?.(next);
  };
  const outOfRange = (d: string) => (min && d < min) || (max && d > max);
  const onText = (raw: string) => {
    const masked = maskDate(raw);
    setText(masked);
    if (masked === "") { setBad(false); commit("", true); return; }
    const isoPaste = /^\d{4}-\d{2}-\d{2}$/.test(masked) ? masked : null;
    const d = isoPaste ?? (/^\d{1,2}[/.-]\d{1,2}[/.-]\d{4}$/.test(masked) ? parseDateVN(masked) : null);
    if (d || masked.length >= 10) {
      const ok = d && !outOfRange(d);
      setBad(!ok);
      if (ok) { commit(d, true); if (isoPaste || masked !== formatDateVN(d)) setText(formatDateVN(d)); }
      else commit("", true); /* chữ sai → không gửi ngày cũ, giữ chữ để sửa */
    } else { setBad(false); commit("", true); }
  };
  const onBlur = () => {
    if (text && !parseDateVN(text)) setBad(true);
  };
  const openPicker = () => {
    const el = picker.current;
    if (!el) return;
    try { el.showPicker(); } catch { el.focus(); el.click(); }
  };

  return (
    <div className={`kit-date ${className}`}>
      {name ? <input type="hidden" name={name} value={iso} /> : null}
      <input
        ref={textRef}
        id={inputId}
        className="kit-input kit-date__input"
        inputMode="numeric"
        autoComplete="off"
        placeholder="dd/mm/yyyy"
        maxLength={10}
        aria-label={ariaLabel}
        aria-invalid={bad || invalid || undefined}
        required={required}
        disabled={disabled}
        value={text}
        onChange={(e) => onText(e.target.value)}
        onBlur={onBlur}
        onKeyDown={(e) => { if (e.altKey && e.key === "ArrowDown") { e.preventDefault(); openPicker(); } }}
      />
      <button type="button" className="kit-date__btn" aria-label="Mở lịch" disabled={disabled} onClick={openPicker}>
        <CalendarDays aria-hidden />
      </button>
      <input ref={picker} type="date" className="kit-date__native" tabIndex={-1} aria-hidden form="kit-date-no-form" min={min} max={max} value={iso}
        onChange={(e) => { setBad(false); commit(e.target.value); }} />
    </div>
  );
}

/* ---------------- DataTable ---------------- */

export type SortDir = "asc" | "desc";
export type DataColumn<T> = {
  key: string;
  header: ReactNode;
  /** Mặc định hiện row[key]. */
  cell?: (row: T) => ReactNode;
  /** Cột số/tiền: căn phải + tabular-nums. */
  num?: boolean;
  /** Cho bấm đầu cột để sắp xếp. */
  sortable?: boolean;
  /** Nhãn khi bảng thành thẻ ở điện thoại (mặc định = header nếu là chữ). */
  mobileLabel?: string;
  /** "title" = dòng tiêu đề thẻ ở điện thoại; "hide" = ẩn ở điện thoại; "actions" = cột thao tác. */
  mobile?: "title" | "hide" | "actions";
  width?: string;
  className?: string;
};

export type DataTableProps<T> = {
  columns: DataColumn<T>[];
  rows: T[];
  rowKey: (row: T) => string;
  /** Mô tả bảng cho trình đọc màn hình (ẩn). */
  caption: string;
  sort?: { key: string; dir: SortDir } | null;
  onSortChange?: (sort: { key: string; dir: SortDir }) => void;
  empty?: ReactNode;
  loading?: boolean;
  /** Bấm cả hàng (mở chi tiết). Cột thao tác vẫn bấm riêng được. */
  onRowClick?: (row: T) => void;
  /** Điện thoại < 640: hàng → thẻ. Mặc định bật. */
  cards?: boolean;
};

/** Bảng dữ liệu chuẩn: hàng 44, chữ 14, số tabular-nums căn phải, sắp xếp bằng nút (aria-sort), < 640 thành thẻ. */
export function DataTable<T>({ columns, rows, rowKey, caption, sort, onSortChange, empty, loading, onRowClick, cards = true }: DataTableProps<T>) {
  const toggle = (key: string) => onSortChange?.({ key, dir: sort?.key === key && sort.dir === "asc" ? "desc" : "asc" });
  const val = (row: T, c: DataColumn<T>) => (c.cell ? c.cell(row) : ((row as Record<string, unknown>)[c.key] as ReactNode));
  return (
    <div className="kit-table-wrap kit-data-table" aria-busy={loading || undefined}>
      <table className="kit-table" data-cards={cards ? "" : undefined}>
        <caption className="kit-sr-only">{caption}</caption>
        <thead>
          <tr>
            {columns.map((c) => {
              const dir = sort?.key === c.key ? sort.dir : undefined;
              const Icon = dir === "asc" ? ArrowUp : dir === "desc" ? ArrowDown : ArrowUpDown;
              return (
                <th key={c.key} scope="col" style={c.width ? { width: c.width } : undefined} data-num={c.num ? "" : undefined}
                  className={`${c.mobile === "actions" ? "kit-actions-cell " : ""}${c.className ?? ""}`}
                  aria-sort={dir ? (dir === "asc" ? "ascending" : "descending") : c.sortable && onSortChange ? "none" : undefined}>
                  {c.sortable && onSortChange ? (
                    <button type="button" className="kit-sort" data-active={dir ? "" : undefined} onClick={() => toggle(c.key)}>
                      {c.header}<Icon aria-hidden />
                    </button>
                  ) : c.header}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {loading && rows.length === 0 ? (
            Array.from({ length: 3 }, (_, i) => (
              <tr key={`sk${i}`} className="kit-data-table__skeleton">{columns.map((c) => <td key={c.key}><span className="kit-skeleton" /></td>)}</tr>
            ))
          ) : rows.length === 0 ? (
            <tr className="kit-data-table__empty"><td colSpan={columns.length}>{empty ?? "Chưa có dữ liệu."}</td></tr>
          ) : rows.map((row) => (
            <tr key={rowKey(row)} data-clickable={onRowClick ? "" : undefined} tabIndex={onRowClick ? 0 : undefined}
              onKeyDown={onRowClick ? (e) => { if (e.key === "Enter" && e.target === e.currentTarget) onRowClick(row); } : undefined}
              onClick={onRowClick ? (e) => { if (!(e.target as HTMLElement).closest("a,button,input,select,textarea,label,[role=menu]")) onRowClick(row); } : undefined}>
              {columns.map((c) => (
                <td key={c.key} data-label={c.mobileLabel ?? (typeof c.header === "string" ? c.header : undefined)} data-m={c.mobile} data-num={c.num ? "" : undefined}
                  className={`${c.mobile === "actions" ? "kit-actions-cell " : ""}${c.className ?? ""}`}>
                  {val(row, c)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
