import { useEffect, useRef, useState } from "react"
import { BookA, Check, Copy, X } from "lucide-react"
import { TEN_GOI, timTen, type Ten } from "../../../nguon-ui/ten-goi.mjs"
import { pieces, type Piece } from "../catalog"

/* Từ điển tên giao diện, chữ nằm ở nguon-ui/ten-goi.mjs (dùng chung với lệnh tim-mau). */
function TenAnh({ ten }: { ten: string }) {
  const [da, dat] = useState(false)
  useEffect(() => {
    if (!da) return
    const t = setTimeout(() => dat(false), 1600)
    return () => clearTimeout(t)
  }, [da])
  return (
    <button
      type="button"
      className="tenAnh"
      aria-label={(da ? "Đã chép " : "Chép tên ") + ten}
      onClick={() => navigator.clipboard.writeText(ten).then(() => dat(true))}
    >
      <span lang="en">{ten}</span>
      {da ? <Check /> : <Copy />}
    </button>
  )
}

/** Hiện trên lưới khi câu tìm trúng tên trong từ điển. */
export function TenGoi({ ten, mo }: { ten: Ten[]; mo: (p: Piece) => void }) {
  if (!ten.length) return null
  return (
    <section className="tenGoi" aria-label="Tên gọi">
      {ten.slice(0, 3).map((e) => (
        <article key={e.vi}>
          <h2>{e.vi}</h2>
          <div>
            {e.en.map((en) => (
              <TenAnh key={en} ten={en} />
            ))}
          </div>
          <p>{e.dung}</p>
          <p className="goiKhac">Còn gọi: {e.goi.join(", ")}</p>
          {e.mau.length > 0 && (
            <p className="mauTen">
              {e.mau.map((id) => {
                const p = pieces.find((x) => x.id === id)!
                return (
                  <button type="button" key={id} onClick={() => mo(p)}>
                    {p.name}
                  </button>
                )
              })}
            </p>
          )}
        </article>
      ))}
    </section>
  )
}

/** Nút trên thanh đầu trang và hộp tra cả từ điển. Chọn một tên thì tìm mẫu theo tên đó. */
export function TuDien({ chon }: { chon: (cau: string) => void }) {
  const hop = useRef<HTMLDialogElement>(null)
  const oTim = useRef<HTMLInputElement>(null)
  const [cau, go] = useState("")
  const ds = cau.trim() ? timTen(cau).map((x) => x.e) : TEN_GOI
  return (
    <>
      <button
        type="button"
        className="nutTuDien"
        aria-haspopup="dialog"
        aria-label="Tên gọi"
        onClick={() => {
          hop.current?.showModal()
          oTim.current?.focus()
        }}
      >
        <BookA aria-hidden="true" />
        <span>Tên gọi</span>
      </button>
      <dialog
        ref={hop}
        className="tuDien"
        aria-labelledby="tuDienTen"
        onKeyDown={(e) => e.stopPropagation()}
        onClick={(e) => e.target === e.currentTarget && hop.current?.close()}
      >
        <div className="tuDienKhung">
          <header>
            <h2 id="tuDienTen">Tên gọi các phần giao diện</h2>
            <button
              type="button"
              className="icon"
              aria-label="Đóng"
              onClick={() => hop.current?.close()}
            >
              <X />
            </button>
            <input
              type="text"
              ref={oTim}
              value={cau}
              aria-label="Tìm tên gọi"
              placeholder="Ví dụ: nút gọi, dấu ba chấm"
              onChange={(e) => go(e.target.value)}
            />
          </header>
          <ul>
            {ds.map((e) => (
              <li key={e.vi}>
                <button
                  type="button"
                  onClick={() => {
                    hop.current?.close()
                    chon(e.vi)
                    scrollTo(0, 0)
                  }}
                >
                  <b>{e.vi}</b>
                  <span lang="en">{e.en.join(" / ")}</span>
                  <small>{e.goi.join(", ")}</small>
                </button>
              </li>
            ))}
          </ul>
          {!ds.length && (
            <p role="status">Chưa có tên này. Thử một từ ngắn hơn, ví dụ "nút", "ô", "khung".</p>
          )}
        </div>
      </dialog>
    </>
  )
}
