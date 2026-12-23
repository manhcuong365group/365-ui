import { useRef, useState } from "react"
import { Eye, EyeOff, LoaderCircle, LogIn, Warehouse } from "lucide-react"

/** Đăng nhập hệ thống nội bộ: ảnh xưởng một bên, form một bên. Sai thì giữ tên đăng nhập, chỉ xoá mật khẩu. */
export default function TrangDangNhap({
  tenHe = "Hệ thống nội bộ mẫu",
  anh = "/anh365/xuong-dan-phim.webp",
  quenMatKhau = "/quen-mat-khau",
  onVao,
}: {
  tenHe?: string
  anh?: string
  quenMatKhau?: string
  onVao?: (ten: string, matKhau: string, nho: boolean) => void | Promise<void>
} = {}) {
  const [hien, xem] = useState(false)
  const [loi, bao] = useState<{ ten?: string; mk?: string; chung?: string }>({})
  const [dang, chay] = useState(false)
  const [xong, vao] = useState(false)
  const form = useRef<HTMLFormElement>(null)
  async function gui() {
    if (dang) return
    const o = form.current!.elements as unknown as Record<"ten" | "mk" | "nho", HTMLInputElement>
    const sai = {
      ten: o.ten.value.trim() ? "" : "Nhập tên đăng nhập",
      mk: o.mk.value ? "" : "Nhập mật khẩu",
    }
    bao(sai)
    if (sai.ten || sai.mk) return (sai.ten ? o.ten : o.mk).focus()
    chay(true)
    try {
      await (onVao
        ? onVao(o.ten.value.trim(), o.mk.value, o.nho.checked)
        : new Promise((r) => setTimeout(r, 700)))
      vao(true)
    } catch {
      o.mk.value = ""
      bao({ chung: "Tên đăng nhập hoặc mật khẩu chưa đúng. Nhập lại mật khẩu." })
      o.mk.focus()
    }
    chay(false)
  }
  return (
    <div className="t365-dang-nhap">
      <img src={anh} alt="" width={800} height={533} />
      <section>
        <form ref={form} noValidate onSubmit={(e) => (e.preventDefault(), gui())}>
          <p className="he">
            <Warehouse />
            {tenHe}
          </p>
          <h1>Đăng nhập</h1>
          {loi.chung && (
            <p className="hong" role="alert">
              {loi.chung}
            </p>
          )}
          <label htmlFor="dn-ten">Tên đăng nhập</label>
          <input
            id="dn-ten"
            name="ten"
            autoComplete="username"
            autoCapitalize="none"
            aria-invalid={!!loi.ten}
            aria-describedby={loi.ten ? "dn-ten-l" : undefined}
          />
          {loi.ten && (
            <p className="loi" id="dn-ten-l">
              {loi.ten}
            </p>
          )}
          <label htmlFor="dn-mk">Mật khẩu</label>
          <div className="mk">
            <input
              id="dn-mk"
              name="mk"
              type={hien ? "text" : "password"}
              autoComplete="current-password"
              aria-invalid={!!loi.mk}
              aria-describedby={loi.mk ? "dn-mk-l" : undefined}
            />
            <button
              type="button"
              aria-label={hien ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
              aria-pressed={hien}
              onClick={() => xem(!hien)}
            >
              {hien ? <EyeOff /> : <Eye />}
            </button>
          </div>
          {loi.mk && (
            <p className="loi" id="dn-mk-l">
              {loi.mk}
            </p>
          )}
          <div className="hang">
            <label>
              <input type="checkbox" name="nho" />
              Nhớ trên máy này
            </label>
            <a href={quenMatKhau}>Quên mật khẩu</a>
          </div>
          <button type="submit" className="nut" data-kieu="chinh" aria-disabled={dang}>
            {dang ? (
              <>
                <LoaderCircle className="quay" />
                Đang vào
              </>
            ) : (
              <>
                <LogIn />
                Đăng nhập
              </>
            )}
          </button>
          <p role="status">{xong && "Đã đăng nhập (bản xem thử)"}</p>
        </form>
      </section>
      <style>{`

.t365-dang-nhap {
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
  & .nut { min-height: 44px; }
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  min-height: max(100%, 560px);
  background: var(--the);
  & img { display: block; width: 100%; height: 100%; min-height: 0; object-fit: cover; }
  & section { display: grid; place-items: center; padding: 32px 24px; }
  & form { display: grid; width: 100%; max-width: 380px; }
  & .he { display: flex; align-items: center; gap: 8px; color: var(--phu); font-weight: 500; }
  & .he svg { width: 20px; height: 20px; color: var(--dam); }
  & h1 { margin: 8px 0 20px; font-size: 24px; font-weight: 600; line-height: 32px; }
  & label { margin-bottom: 4px; font-weight: 600; }
  & input:not([type="checkbox"]) { width: 100%; height: 48px; padding: 0 12px; border: 1px solid var(--vien-o); border-radius: 12px; background: var(--the); font-size: 16px; }
  & [aria-invalid="true"] { border-color: var(--do); }
  & label[for="dn-mk"] { margin-top: 16px; }
  & .mk { position: relative; }
  & .mk input { padding-right: 52px; }
  & .mk button { position: absolute; top: 2px; right: 2px; display: grid; place-items: center; width: 44px; height: 44px; border-radius: 12px; color: var(--phu); }
  & .mk button:hover { background: var(--mo); }
  & .mk svg { width: 20px; height: 20px; }
  & .loi { margin-top: 4px; color: var(--do); font-size: 13px; }
  & .hong { margin-bottom: 16px; padding: 10px 16px; border-radius: 12px; background: #fee2e2; color: #991b1b; }
  & .hang { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0 16px; margin-block: 8px 16px; }
  & .hang label { display: flex; align-items: center; gap: 8px; min-height: 44px; margin: 0; font-weight: 400; cursor: pointer; }
  & [type="checkbox"] { width: 18px; height: 18px; accent-color: var(--nut); }
  & .hang a { display: flex; align-items: center; min-height: 44px; color: var(--dam); font-weight: 600; }
  & form > .nut { min-height: 48px; }
  & [role="status"] { margin-top: 12px; color: #15803d; font-weight: 600; text-align: center; }
  & [role="status"]:empty { display: none; }
  @container (max-width: 760px) { img { display: none; } section { grid-column: 1 / -1; } }
}
@keyframes t365-quay { to { rotate: 1turn; } }
@media (prefers-reduced-motion: reduce) {
  .t365-dang-nhap * { animation-duration: 0s !important; transition: none !important; }
}
`}</style>
    </div>
  )
}
