import { useState } from "react"
import { Play } from "lucide-react"

/** `src` là tệp video của web. Có `youtube` (mã video) thì phát từ YouTube, chỉ tải khi khách bấm. */
export type Video = { ten: string; dai: string; anh: string; src?: string; youtube?: string }
// Video mẫu dựng từ một tấm ảnh, thay bằng video quay ở xưởng.
const VIDEO: Video[] = [
  {
    ten: "Video mẫu 1: dán phim trong xưởng",
    dai: "0:04",
    anh: "/anh365/xuong-dan-phim.webp",
    src: "/web/anh/video-mau.webm",
  },
  {
    ten: "Video mẫu 2: phim cho xe gầm cao",
    dai: "0:04",
    anh: "/anh365/phim-cach-nhiet-3m-hyundai-creta.webp",
    src: "/web/anh/video-mau.webm",
  },
  {
    ten: "Video mẫu 3: đèn khi đi mưa",
    dai: "0:04",
    anh: "/anh365/den-pha-suong-led-hay-halogen.webp",
    src: "/web/anh/video-mau.webm",
  },
]

/** Một video lớn và danh sách bên cạnh. Chưa bấm thì chỉ tải ảnh bìa. */
export default function VideoXuong({
  tieuDe = "Xem thợ làm trong xưởng",
  moTa = "Bấm vào ảnh để phát. Video ở đây là video mẫu.",
  video = VIDEO,
}: { tieuDe?: string; moTa?: string; video?: Video[] } = {}) {
  const [so, chon] = useState(0)
  const [phat, bat] = useState(false)
  const v = video[so]
  return (
    <div className="t365-video">
      <section className="rong">
        <h2>{tieuDe}</h2>
        <p className="phu">{moTa}</p>
        <div className="cot">
          <div className="lon">
            {!phat && (
              <button type="button" aria-label={"Phát: " + v.ten} onClick={() => bat(true)}>
                <img src={v.anh} alt="" width={828} height={466} />
                <i>
                  <Play />
                </i>
              </button>
            )}
            {phat && v.youtube && (
              <iframe
                src={"https://www.youtube-nocookie.com/embed/" + v.youtube + "?autoplay=1"}
                title={v.ten}
                allow="autoplay; fullscreen"
              />
            )}
            {phat && !v.youtube && (
              <video
                key={v.ten}
                src={v.src}
                poster={v.anh}
                controls
                autoPlay
                playsInline
                aria-label={v.ten}
              />
            )}
          </div>
          <ul>
            {video.map((x, i) => (
              <li key={x.ten}>
                <button type="button" aria-pressed={i === so} onClick={() => (chon(i), bat(true))}>
                  <img src={x.anh} alt="" width={128} height={72} loading="lazy" />
                  <span>
                    {x.ten}
                    <small>{x.dai}</small>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <style>{`

.t365-video {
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
  & .cot { display: grid; grid-template-columns: minmax(0, 2fr) minmax(0, 1fr); gap: 24px; margin-top: 20px; }
  & .lon { position: relative; overflow: hidden; aspect-ratio: 16 / 9; border-radius: 12px; background: #0f1b28; }
  & .lon > * { position: absolute; inset: 0; width: 100%; height: 100%; border: 0; }
  & .lon img { width: 100%; height: 100%; object-fit: cover; }
  & i { position: absolute; top: 50%; left: 50%; display: grid; place-items: center; width: 72px; height: 72px; translate: -50% -50%; border-radius: 50%; background: var(--nut); color: var(--tren); box-shadow: 0 0 0 4px #ffffff99; transition: scale .2s; }
  & .lon button:hover i { scale: 1.06; }
  & .lon button:focus-visible { outline-offset: -4px; }
  & i svg { width: 28px; height: 28px; fill: currentColor; }
  & ul { display: grid; gap: 8px; }
  & li button { display: grid; grid-template-columns: minmax(128px, 45%) minmax(0, 1fr); align-items: center; gap: 16px; width: 100%; height: 100%; padding: 8px; border-radius: 12px; text-align: left; }
  & li button:hover { background: var(--mo); }
  & li [aria-pressed="true"] { background: var(--nhat); color: var(--dam); }
  & li img { width: 100%; height: auto; aspect-ratio: 16 / 9; object-fit: cover; border-radius: 8px; }
  & li span { font-size: 16px; font-weight: 600; line-height: 24px; }
  & small { display: block; margin-top: 4px; color: var(--phu); font-size: 14px; font-weight: 400; }
  @container (max-width: 900px) { .cot { grid-template-columns: minmax(0, 1fr); gap: 12px; } li button { grid-template-columns: 128px minmax(0, 1fr); gap: 12px; } }
}
@media (prefers-reduced-motion: reduce) {
  .t365-video * { animation-duration: 0s !important; transition: none !important; }
}
`}</style>
    </div>
  )
}
