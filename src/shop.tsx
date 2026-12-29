"use client";

import { useId, useState, type ElementType, type FormEvent, type ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { ImageOff, MessageCircle, Phone } from "lucide-react";

/**
 * Mẫu cho web bán hàng (0.27.0): auto365, x-light, gtr, titan, titanmoto, 3m, aescar. Chỉ gắn lớp shop.css (@import "@365/ui/shop.css").
 * Màu theo thương hiệu: ghi đè --color-primary, --color-primary-hover, --color-primary-soft, --color-primary-fg (và --shop-price nếu giá không dùng màu chính).
 * Hỏi đáp dùng <Accordion>, đường dẫn dùng <Breadcrumbs>.
 */

/** 0365365911 → 0365 365 911; 19009365 → 1900 9365; số khác giữ nguyên. */
const showPhone = (p: string) => p.replace(/^(\d{4})(\d{3})(\d{3})$/, "$1 $2 $3").replace(/^(1900)(\d{4})$/, "$1 $2");

const cleanPhone = (p: string) => p.replace(/[\s.-]/g, "");
const validPhone = (p: string) => /^(0|\+84)\d{9}$/.test(cleanPhone(p));

function Thumb({ src, alt }: { src?: string; alt: string }) {
  return <span className="shop-thumb">{src ? <img src={src} alt={alt} width={400} height={300} loading="lazy" /> : <ImageOff aria-hidden />}</span>;
}

/** Thẻ sản phẩm. `price` là chữ đã định dạng ("1.250.000 đ"); bỏ trống → "Liên hệ". */
export function ShopProductCard({ name, href, image, price, oldPrice, badge, note, actionLabel = "Xem chi tiết", as: As = "a" }: {
  name: string; href: string; image?: string; price?: string; oldPrice?: string; badge?: string; note?: ReactNode; actionLabel?: string; as?: ElementType;
}) {
  return (
    <article className="shop-card">
      <Thumb src={image} alt="" />
      {badge ? <span className="shop-product__badge">{badge}</span> : null}
      <div className="shop-card__body">
        <h3 className="shop-card__title"><As href={href}>{name}</As></h3>
        {note ? <p className="shop-card__text">{note}</p> : null}
        <p className="shop-product__price">
          <span className="shop-price">{price ?? "Liên hệ"}</span>
          {oldPrice ? <s><span className="kit-sr-only">Giá cũ </span>{oldPrice}</s> : null}
        </p>
        <span className="shop-btn" data-size="sm" aria-hidden>{actionLabel}</span>
      </div>
    </article>
  );
}

/** Khối gọi điện + Zalo. `phone` viết liền số, tự tách nhóm khi hiện. */
export function ShopContact({ phone, zaloHref, title, text }: { phone: string; zaloHref: string; title?: string; text?: ReactNode }) {
  return (
    <section className="shop-contact" aria-label={title ?? "Liên hệ"}>
      {title || text ? (
        <div className="shop-contact__text">
          {title ? <h2>{title}</h2> : null}
          {text ? <p>{text}</p> : null}
        </div>
      ) : null}
      <div className="shop-contact__actions">
        <a className="shop-btn" href={`tel:${phone}`}><Phone aria-hidden />Gọi {showPhone(phone)}</a>
        <a className="shop-btn" data-variant="zalo" href={zaloHref} target="_blank" rel="noopener"><MessageCircle aria-hidden />Nhắn Zalo</a>
      </div>
    </section>
  );
}

export type ShopQuote = { name: string; phone: string; car: string; need: string; note: string };

/** Form xin báo giá. `onSubmit` trả Promise; ném lỗi → hiện báo lỗi kèm số gọi, dữ liệu đã nhập giữ nguyên. */
export function ShopQuoteForm({ title = "Nhận báo giá", text, needs, phone, onSubmit }: {
  title?: string; text?: ReactNode; needs: string[]; phone: string; onSubmit: (q: ShopQuote) => Promise<void>;
}) {
  const id = useId();
  const [state, setState] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const [badPhone, setBadPhone] = useState(false);
  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (state === "sending") return;
    const form = e.currentTarget;
    const q = Object.fromEntries(new FormData(form)) as ShopQuote;
    if (!validPhone(q.phone)) {
      setBadPhone(true);
      form.querySelector<HTMLInputElement>("[name=phone]")?.focus();
      return;
    }
    setBadPhone(false);
    setState("sending");
    try {
      await onSubmit({ ...q, phone: cleanPhone(q.phone) });
      setState("sent");
    } catch {
      setState("failed");
    }
  };
  if (state === "sent") {
    return <div className="shop-quote" role="status"><h2>Đã gửi yêu cầu</h2><p>Chúng tôi sẽ gọi lại cho bạn. Cần gấp, gọi <a href={`tel:${phone}`}>{showPhone(phone)}</a>.</p></div>;
  }
  return (
    <form className="shop-quote" onSubmit={submit} aria-labelledby={`${id}-t`}>
      <h2 id={`${id}-t`}>{title}</h2>
      {text ? <p>{text}</p> : null}
      <div className="shop-quote__grid">
        <label className="kit-field">Họ tên<input className="kit-input" name="name" autoComplete="name" required /></label>
        <div className="kit-field">
          <label htmlFor={`${id}-p`}>Số điện thoại</label>
          <input id={`${id}-p`} className="kit-input" name="phone" type="tel" inputMode="tel" autoComplete="tel" required aria-invalid={badPhone || undefined} aria-describedby={badPhone ? `${id}-e` : undefined} onBlur={(e) => { if (e.target.value) setBadPhone(!validPhone(e.target.value)); }} onChange={(e) => { if (validPhone(e.target.value)) setBadPhone(false); }} />
          {badPhone ? <span id={`${id}-e`} className="kit-error" role="alert">Nhập 10 số bắt đầu bằng 0, hoặc +84 và 9 số.</span> : null}
        </div>
        <label className="kit-field">Dòng xe, đời xe<input className="kit-input" name="car" /></label>
        <label className="kit-field">Bạn cần<select className="kit-input" name="need">{needs.map((n) => <option key={n}>{n}</option>)}</select></label>
        <label className="kit-field" data-wide="">Ghi chú<textarea className="kit-input" name="note" /></label>
      </div>
      {state === "failed" ? <p className="kit-error" role="alert">Chưa gửi được. Bạn thử lại, hoặc gọi <a href={`tel:${phone}`}>{showPhone(phone)}</a>.</p> : null}
      <button className="shop-btn" type="submit" onMouseDown={(e) => e.preventDefault()} aria-disabled={state === "sending" || undefined}>{state === "sending" ? "Đang gửi…" : "Gửi yêu cầu"}</button>
    </form>
  );
}

/** Thẻ bài viết. `dateTime` ISO cho máy đọc, `date` là chữ hiện dd/mm/yyyy. */
export function ShopPostCard({ title, href, image, category, date, dateTime, excerpt, as: As = "a" }: {
  title: string; href: string; image?: string; category?: string; date: string; dateTime?: string; excerpt?: ReactNode; as?: ElementType;
}) {
  return (
    <article className="shop-card">
      <Thumb src={image} alt="" />
      <div className="shop-card__body">
        <p className="shop-post__meta">{category ? <span>{category}</span> : null}<time dateTime={dateTime}>{date}</time></p>
        <h3 className="shop-card__title"><As href={href}>{title}</As></h3>
        {excerpt ? <p className="shop-card__text">{excerpt}</p> : null}
      </div>
    </article>
  );
}

/** Dải cam kết: 3–4 mục, mỗi mục icon + 1 tiêu đề + 1 câu. */
export function ShopPromises({ items, label = "Cam kết" }: { items: { icon: LucideIcon; title: string; text?: string }[]; label?: string }) {
  return (
    <ul className="shop-promises" aria-label={label}>
      {items.map(({ icon: Icon, title, text }) => (
        <li key={title}><Icon aria-hidden /><div><b>{title}</b>{text ? <span>{text}</span> : null}</div></li>
      ))}
    </ul>
  );
}

/** Menu dính đáy trên điện thoại (< 768px), tối đa 5 mục; `primary` = mục tô màu thương hiệu. */
export function ShopBottomBar({ items, label = "Liên hệ nhanh", as: As = "a" }: {
  items: { label: string; icon: LucideIcon; href: string; primary?: boolean }[]; label?: string; as?: ElementType;
}) {
  return (
    <nav className="shop-bottombar" aria-label={label}>
      {items.slice(0, 5).map(({ icon: Icon, ...t }) => (
        <As key={t.label} href={t.href} data-primary={t.primary ? "" : undefined}><Icon aria-hidden /><span>{t.label}</span></As>
      ))}
    </nav>
  );
}
