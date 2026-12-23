import { useState } from "react"
import { ChevronsLeftRight } from "lucide-react"

type Anh = { src: string; alt: string }
export type Viec = { ten: string; chu: string; truoc: Anh; sau: Anh }
// Ảnh thật tại xưởng Auto365, cùng một xe. Ảnh khách phải cùng xe, cùng góc chụp và có đồng ý của chủ xe.
const VIEC: Viec[] = [
  {
    ten: "Nhìn cả xe",
    chu: "Kính lái 3M Crystalline CR BLK 40, kính sườn CR BLK 15.",
    truoc: { src: "/anh365/bmw-330i-truoc.webp", alt: "BMW 330i trước khi dán phim" },
    sau: { src: "/anh365/bmw-330i-sau.webp", alt: "BMW 330i sau khi dán phim" },
  },
  {
    ten: "Nhìn gần kính sườn",
    chu: "Kính tối hơn, nhìn từ ngoài vào kín hơn.",
    truoc: {
      src: "/anh365/bmw-330i-kinh-suon-truoc.webp",
      alt: "Kính sườn BMW 330i chưa dán phim",
    },
    sau: { src: "/anh365/bmw-330i-kinh-suon-sau.webp", alt: "Kính sườn BMW 330i đã dán phim" },
  },
]

function So({ v }: { v: Viec }) {
  const [x, dat] = useState(50)
  return (
    <figure style={{ "--x": x + "%" } as React.CSSProperties}>
      <div className="khung">
        <img src={v.sau.src} alt={v.sau.alt} width={640} height={360} draggable={false} />
        <img
          className="tren"
          src={v.truoc.src}
          alt={v.truoc.alt}
          width={640}
          height={360}
          draggable={false}
        />
        <span>Trước</span>
        <span>Sau</span>
        <input
          type="range"
          min={0}
          max={100}
          value={x}
          aria-label={"So trước và sau: " + v.ten}
          aria-valuetext={"Trước " + x + "%"}
          onChange={(e) => dat(Number(e.target.value))}
        />
        <i aria-hidden="true">
          <ChevronsLeftRight />
        </i>
      </div>
      <figcaption>
        <h3>{v.ten}</h3>
        <p className="phu">{v.chu}</p>
      </figcaption>
    </figure>
  )
}

/** Hai việc cạnh nhau, mỗi việc kéo vạch để so trước và sau. Bàn phím: Tab vào ảnh rồi bấm phím mũi tên. */
export default function TruocSau({
  tieuDe = "Trước và sau khi làm",
  moTa = "Kéo vạch giữa ảnh để so. Ảnh thật tại xưởng Auto365: một xe BMW 330i, trước và sau khi dán phim.",
  viec = VIEC,
}: { tieuDe?: string; moTa?: string; viec?: Viec[] } = {}) {
  return (
    <div className="t365-truoc-sau">
      <section className="rong">
        <h2>{tieuDe}</h2>
        <p className="phu">{moTa}</p>
        <div className="cap">
          {viec.map((v) => (
            <So key={v.ten} v={v} />
          ))}
        </div>
      </section>
      <style>{`

.t365-truoc-sau {
  --chinh: var(--color-primary,#d0161d);
  --dam: var(--color-primary-hover,#c1141b);
  --nhat: var(--color-primary-soft,#fdf0f0);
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
  background: var(--the);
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
  & [hidden] { display: none !important; }
  font-size: 16px;
  line-height: 24px;
  & h1 { margin: 0; font-size: 30px; font-weight: 600; line-height: 38px; letter-spacing: 0; text-wrap: balance; }
  & h2 { font-size: 24px; font-weight: 600; line-height: 32px; text-wrap: balance; }
  & h3 { font-weight: 600; }
  & figure { margin: 0; }
  & ol { margin: 0; padding: 0; list-style: none; }
  & img { display: block; max-width: 100%; }
  & .rong { width: 100%; max-width: 1296px; margin-inline: auto; padding-inline: 24px; }
  & .khoi { padding-block: 24px; }
  & .phu { color: var(--phu); font-size: 14px; line-height: 20px; }
  & .dau-khoi { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 4px 24px; margin-bottom: 16px; }
  & .dau-khoi h2 { display: flex; align-items: center; gap: 10px; }
  & .dau-khoi h2 svg { width: 22px; height: 22px; color: var(--dam); }
  & .dau-khoi > a { display: inline-flex; align-items: center; gap: 4px; min-height: 44px; color: var(--dam); font-size: 14px; font-weight: 600; }
  & .nuts { display: flex; flex-wrap: wrap; gap: 12px; }
  & .luoi { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 16px; }
  & .nut { min-height: 44px; font-size: 14px; }
  @container (max-width: 900px) { .rong { padding-inline: 16px; } .luoi { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
  @container (max-width: 640px) {
    h1 { font-size: 24px; line-height: 32px; }
    h2 { font-size: 20px; line-height: 28px; }
    .rong { padding-inline: 12px; }
    .khoi { padding-block: 16px; }
    .luoi { gap: 12px; }
    .nuts .nut { flex: 1 1 auto; }
  }
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  align-content: center;
  padding-block: 32px;
  & h2 + p { margin-top: 4px; }
  & .cap { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 420px), 1fr)); gap: 24px; margin-top: 20px; }
  & .khung { position: relative; overflow: hidden; border-radius: 12px; }
  & img { width: 100%; height: auto; aspect-ratio: 16 / 9; object-fit: cover; user-select: none; }
  & .tren { position: absolute; inset: 0; height: 100%; clip-path: inset(0 calc(100% - var(--x)) 0 0); }
  & span { position: absolute; bottom: 12px; left: 12px; padding: 4px 12px; border-radius: 99px; background: #0f1b28cc; color: #ffffff; font-size: 14px; font-weight: 600; line-height: 20px; pointer-events: none; }
  & span + span { right: 12px; left: auto; }
  & input { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0; cursor: ew-resize; touch-action: pan-y; }
  & i { position: absolute; top: 50%; left: var(--x); display: grid; place-items: center; width: 44px; height: 44px; translate: -50% -50%; border-radius: 50%; background: #ffffff; box-shadow: 0 1px 6px #10182866; color: var(--dam); pointer-events: none; }
  & i::before { content: ""; position: absolute; z-index: -1; width: 2px; height: 2000px; background: #ffffff; }
  & i svg { width: 20px; height: 20px; }
  & input:focus-visible + i { outline: 3px solid var(--dam); outline-offset: 3px; }
  & figcaption { margin-top: 12px; }
  & h3 { font-size: 18px; }
  @container (max-width: 640px) { .cap { gap: 16px; } }
}
@media (prefers-reduced-motion: reduce) {
  .t365-truoc-sau * { animation-duration: 0s !important; transition: none !important; }
}
`}</style>
    </div>
  )
}
