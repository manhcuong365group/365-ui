/* Dựng từ StackBoard của Fragma UI, commit 07b1b1a: https://github.com/minh-kendo25/Fragma-UI (MIT). */
import { useEffect, useRef, useState } from "react"
import { ChevronLeft, ChevronRight, Undo2 } from "lucide-react"

export type Cot = { id: string; ten: string }
export type The = { id: string; cot: string; ten: string; chu?: string; ngay?: string }

const COT: Cot[] = [
  { id: "moi", ten: "Khách mới" },
  { id: "tu-van", ten: "Đang tư vấn" },
  { id: "bao-gia", ten: "Đã báo giá" },
]
// Khách ví dụ, thay bằng dữ liệu thật.
const THE: The[] = [
  { id: "1", cot: "moi", ten: "Khách Ví Dụ An", chu: "Dán phim", ngay: "22/12/2026" },
  { id: "2", cot: "tu-van", ten: "Khách Ví Dụ Bình", chu: "Nâng cấp đèn", ngay: "21/12/2026" },
  { id: "3", cot: "moi", ten: "Khách Ví Dụ Cường", chu: "Dán PPF", ngay: "20/12/2026" },
  { id: "4", cot: "bao-gia", ten: "Khách Ví Dụ Dung", chu: "Lắp camera", ngay: "19/12/2026" },
]

/**
 * Bảng thẻ theo cột. Chuyển thẻ bằng kéo thả, hoặc nút mũi tên (bàn phím, điện thoại).
 * `onChuyen` lưu lên máy chủ; ném lỗi thì thẻ tự về cột cũ.
 */
export default function BangTheCrm({
  tieuDe = "Khách theo giai đoạn",
  cot = COT,
  the = THE,
  onChuyen,
}: {
  tieuDe?: string
  cot?: Cot[]
  the?: The[]
  onChuyen?: (id: string, cot: string) => void | Promise<void>
} = {}) {
  const [ds, dat] = useState(the)
  const [keo, datKeo] = useState("")
  const [tren, datTren] = useState("")
  const [vua, datVua] = useState<{ id: string; tu: string; toi: string } | null>(null)
  const [loi, baoLoi] = useState("")
  const [canh, datCanh] = useState("")
  const bang = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!canh) return
    bang.current?.querySelector<HTMLElement>('[data-the="' + CSS.escape(canh) + '"]')?.focus()
    datCanh("")
  }, [canh])
  const ten = (id: string) => ds.find((t) => t.id === id)?.ten
  async function chuyen(id: string, toi: string, hoanTac = false) {
    const tu = ds.find((t) => t.id === id)?.cot
    if (tu === undefined || tu === toi) return
    const sang = (c: string) => dat((x) => x.map((t) => (t.id === id ? { ...t, cot: c } : t)))
    sang(toi)
    baoLoi("")
    datVua(hoanTac ? null : { id, tu, toi })
    try {
      await onChuyen?.(id, toi)
    } catch {
      sang(tu)
      datVua(null)
      baoLoi("Chưa lưu được, " + ten(id) + " đã về cột cũ. Thử lại sau.")
    }
  }
  return (
    <div className="t365-bang" ref={bang}>
      <header>
        <h3>{tieuDe}</h3>
        <p role="status">
          {loi ||
            (vua
              ? "Đã chuyển " + ten(vua.id) + " sang " + cot.find((c) => c.id === vua.toi)?.ten
              : "")}
        </p>
        {vua && (
          <button
            type="button"
            onClick={() => {
              void chuyen(vua.id, vua.tu, true)
              datCanh(vua.id)
            }}
          >
            <Undo2 />
            Hoàn tác
          </button>
        )}
      </header>
      <div className="cac-cot">
        {cot.map((c, i) => {
          const trong = ds.filter((t) => t.cot === c.id)
          return (
            <section
              key={c.id}
              aria-label={c.ten}
              data-tren={tren === c.id}
              onDragOver={(e) => {
                if (!keo) return
                e.preventDefault()
                datTren(c.id)
              }}
              onDragLeave={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget as Node | null)) datTren("")
              }}
              onDrop={(e) => {
                e.preventDefault()
                if (keo) void chuyen(keo, c.id)
                datKeo("")
                datTren("")
              }}
            >
              <h4>
                {c.ten}
                <span>{trong.length}</span>
              </h4>
              {trong.map((t) => (
                <article
                  key={t.id}
                  data-the={t.id}
                  data-keo={keo === t.id}
                  tabIndex={-1}
                  draggable
                  onDragStart={(e) => {
                    e.dataTransfer.setData("text/plain", t.ten)
                    e.dataTransfer.effectAllowed = "move"
                    datKeo(t.id)
                  }}
                  onDragEnd={() => {
                    datKeo("")
                    datTren("")
                  }}
                >
                  <b>{t.ten}</b>
                  {t.chu}
                  <footer>
                    <small>{t.ngay}</small>
                    {[-1, 1].map((d) => {
                      const toi = cot[i + d]
                      return toi ? (
                        <button
                          type="button"
                          key={d}
                          aria-label={"Chuyển " + t.ten + " sang " + toi.ten}
                          onClick={() => {
                            void chuyen(t.id, toi.id)
                            datCanh(t.id)
                          }}
                        >
                          {d < 0 ? <ChevronLeft /> : <ChevronRight />}
                        </button>
                      ) : (
                        // Giữ chỗ để mũi tên lùi và tới luôn thẳng hàng giữa các cột.
                        <i key={d} />
                      )
                    })}
                  </footer>
                </article>
              ))}
              {!trong.length && <p>Chưa có thẻ</p>}
            </section>
          )
        })}
      </div>
      <style>{`
.t365-bang {
  --chinh: var(--color-primary,#9f1239);
  --dam: var(--color-primary-hover,#881337);
  --nhat: var(--color-primary-soft,#fff1f2);
  --tren: var(--color-primary-fg,#ffffff);
  --chu: var(--color-fg,#14282b);
  --phu: var(--color-fg-muted,#5b6f72);
  --nen: var(--color-surface,#ffffff);
  --vien: var(--color-border,#dfe9ea);
  position: relative;
  container-type: inline-size;
  width: 100%;
  min-height: 100%;
  background: var(--nen);
  color: var(--chu);
  font: 400 14px/20px var(--font-inter, "Inter Variable"), Inter, system-ui, sans-serif;
  &, & *, & *::before { box-sizing: border-box; }
  & button, & input { margin: 0; padding: 0; border: 0; background: none; color: inherit; font: inherit; }
  & button { cursor: pointer; }
  & :focus-visible { outline: 2px solid var(--dam); outline-offset: 2px; }
  & svg.lucide { flex: none; width: 20px; height: 20px; }
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  grid-template-rows: auto 1fr;
  padding: 12px;
  & header { display: flex; align-items: center; gap: 4px 16px; min-height: 44px; }
  & h3 { margin: 0; font-size: 16px; font-weight: 600; line-height: 24px; }
  & header button { display: flex; align-items: center; gap: 8px; min-height: 44px; padding: 0 12px; border-radius: 8px; color: var(--dam); font-weight: 600; }
  & p { margin: 0; min-height: 20px; color: var(--phu); font: inherit; font-size: 13px; letter-spacing: 0; }
  & header p { flex: 1; text-align: right; }
  & .cac-cot { display: grid; grid-auto-flow: column; grid-auto-columns: minmax(240px, 1fr); gap: 12px; margin-top: 8px; padding: 2px; overflow-x: auto; }
  & section { display: flex; flex-direction: column; gap: 8px; min-height: 180px; padding: 8px; border-radius: 12px; background: var(--color-surface-muted,#eaf2f2); }
  & [data-tren="true"] { outline: 2px solid var(--chinh); outline-offset: -2px; }
  & h4 { display: flex; justify-content: space-between; margin: 0; padding: 4px; font-size: 14px; font-weight: 600; line-height: 20px; }
  & h4 span { color: var(--phu); font-weight: 400; }
  & article { padding: 12px 4px 4px 12px; border: 1px solid var(--vien); border-left: 3px solid var(--chinh); border-radius: 8px; background: var(--nen); color: var(--phu); font-size: 13px; cursor: grab; }
  & article:focus { outline: 2px solid var(--chinh); outline-offset: 1px; }
  & [data-keo="true"] { opacity: .5; }
  & b { display: block; color: var(--chu); font-size: 14px; font-weight: 600; overflow-wrap: anywhere; }
  & footer { display: flex; align-items: center; min-height: 44px; }
  & small { flex: 1; font-size: 13px; font-variant-numeric: tabular-nums; }
  & footer i { width: 44px; }
  & footer button { display: grid; place-items: center; width: 44px; height: 44px; border-radius: 8px; color: var(--dam); }
  & footer button:hover { background: var(--nhat); }
  & footer :focus-visible { outline-offset: -2px; }
  @container (max-width: 640px) {
    header { flex-wrap: wrap; }
    header p { order: 1; flex: 1 1 100%; text-align: left; }
    header p:empty { display: none; }
    header button { margin-left: auto; }
    .cac-cot { grid-auto-columns: 82%; scroll-snap-type: x mandatory; }
    section { scroll-snap-align: start; }
  }
}
@media (prefers-reduced-motion: reduce) {
  .t365-bang * { animation: none !important; transition: none !important; }
}
`}</style>
    </div>
  )
}
