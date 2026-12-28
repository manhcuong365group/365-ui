type Khung = {
  anh: string
  moTa: string
  kieu: "son" | "mai" | "dao"
  tyLe?: string
  nhan?: string
  chuThich?: string
}

/** Khung ảnh Tết cho ảnh đại diện bài viết hoặc sản phẩm. Khung vẽ bằng CSS và SVG quanh ảnh, ảnh gốc giữ nguyên. */
export default function TetKhungAnh({
  tieuDe = "Khung Tết cho ảnh đại diện",
  khung = [
    {
      anh: "/anh365/gle450-goc-ngoai.webp",
      moTa: "Mercedes GLE 450 xanh đen trong xưởng dán phim",
      kieu: "son",
      tyLe: "16 / 9",
      chuThich: "Khung sơn son, ảnh ngang cho bài viết",
    },
    {
      anh: "/anh365/camera-70mai-a810s.webp",
      moTa: "Camera hành trình 70mai A810S",
      kieu: "mai",
      tyLe: "1",
      nhan: "Tết 2027",
      chuThich: "Khung hoa mai, ảnh vuông cho sản phẩm",
    },
    {
      anh: "/anh365/bi-led-v30-ultra.webp",
      moTa: "Bi LED X-Light V30 Ultra",
      kieu: "dao",
      tyLe: "1",
      nhan: "Tết 2027",
      chuThich: "Khung hoa đào, ảnh vuông cho sản phẩm",
    },
  ],
}: { tieuDe?: string; khung?: Khung[] } = {}) {
  return (
    <div className="t365-tet-khung-anh">
      <section>
        {tieuDe && <h2>{tieuDe}</h2>}
        <div className="luoi">
          {khung.map((k) => (
            <figure key={k.anh} data-kieu={k.kieu}>
              <div className="khung">
                <img
                  src={k.anh}
                  alt={k.moTa}
                  width={1000}
                  height={1000}
                  style={{ aspectRatio: k.tyLe }}
                />
                {k.kieu === "son" ? (
                  <>
                    <img
                      className="hinh goc"
                      src="/tet/goc-son.svg"
                      alt=""
                      width={120}
                      height={120}
                    />
                    <img
                      className="hinh goc"
                      src="/tet/goc-son.svg"
                      alt=""
                      width={120}
                      height={120}
                    />
                    <img
                      className="hinh goc"
                      src="/tet/goc-son.svg"
                      alt=""
                      width={120}
                      height={120}
                    />
                    <img
                      className="hinh goc"
                      src="/tet/goc-son.svg"
                      alt=""
                      width={120}
                      height={120}
                    />
                  </>
                ) : (
                  <img
                    className="hinh nhanh"
                    src={"/tet/nhanh-" + k.kieu + ".svg"}
                    alt=""
                    width={460}
                    height={300}
                  />
                )}
                {k.nhan && <span className="nhan">{k.nhan}</span>}
              </div>
              {k.chuThich && <figcaption>{k.chuThich}</figcaption>}
            </figure>
          ))}
        </div>
      </section>
      <style>{`
@font-face { font-family: "Phudu"; src: url(/tet/phudu-viet.woff2) format("woff2"); font-weight: 300 900; font-display: swap; unicode-range: U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+0300-0301, U+0303-0304, U+0308-0309, U+0323, U+0329, U+1EA0-1EF9, U+20AB; }
@font-face { font-family: "Phudu"; src: url(/tet/phudu-latin.woff2) format("woff2"); font-weight: 300 900; font-display: swap; unicode-range: U+0000-00FF, U+2000-206F; }
.t365-tet-khung-anh {
  --son: #b3141c;
  --son-dam: #7d0d14;
  --vang: #f7c948;
  --la: #24572a;
  --giay: #f6ead2;
  --muc: #2a1712;
  container-type: inline-size;
  position: relative;
  isolation: isolate;
  overflow: hidden;
  width: 100%;
  min-height: 100%;
  color: var(--muc);
  font: 400 16px/24px var(--font-inter, "Inter Variable"), Inter, system-ui, sans-serif;
  text-align: left;
  &, & *, & *::before, & *::after { box-sizing: border-box; }
  & h2, & h3, & p, & ul, & ol, & figure { margin: 0; padding: 0; border: 0; color: inherit; font: inherit; letter-spacing: 0; list-style: none; }
  & button { margin: 0; padding: 0; border: 0; background: none; color: inherit; font: inherit; cursor: pointer; }
  & a { color: inherit; text-decoration: none; }
  & img { display: block; max-width: none; }
  & svg { flex: none; width: 20px; height: 20px; }
  & [hidden] { display: none; }
  & .hinh { position: absolute; pointer-events: none; user-select: none; }
  & :focus-visible { outline: 3px solid var(--muc); outline-offset: 2px; box-shadow: 0 0 0 3px #fff; }
  background: #fdf6e6;
  & section { width: min(1296px, 100% - 48px); margin: 0 auto; padding: 44px 0 48px; }
  & h2 { color: var(--son); font: 600 clamp(32px, 3.8cqw, 50px)/1.16 "Phudu", var(--font-inter, "Inter Variable"), sans-serif; }
  & .luoi { display: grid; grid-template-columns: minmax(0, 1.86fr) minmax(0, 1fr) minmax(0, 1fr); align-items: start; gap: 32px; margin-top: 28px; }
  & .khung { position: relative; }
  & .khung > img:first-child { width: 100%; height: auto; object-fit: cover; background: #fff; }
  & [data-kieu="son"] .khung { padding: 24px; border-radius: 8px; background: url(/tet/son-mai.svg), linear-gradient(120deg, #a30f19, #cf2229 50%, #8f0d16); box-shadow: inset 0 0 0 3px #e7b33c, 0 14px 22px #4d060b40; }
  & [data-kieu="son"] .khung > img:first-child { box-shadow: 0 0 0 3px #f7c948, 0 0 0 7px #7d0d14; }
  & .goc { top: 8px; left: 8px; width: 76px; height: auto; }
  & .goc + .goc { left: auto; right: 8px; transform: scaleX(-1); }
  & .goc + .goc + .goc { top: auto; bottom: 8px; transform: scale(-1); }
  & .goc + .goc + .goc + .goc { right: auto; left: 8px; transform: scaleY(-1); }
  & [data-kieu="mai"] .khung { padding: 14px; border-radius: 16px; background: linear-gradient(140deg, #ffe58f, #eeb02c 45%, #fff0b0 60%, #d68f14); box-shadow: 0 14px 22px #6b3a0040; }
  & [data-kieu="mai"] .khung > img:first-child { border-radius: 8px; box-shadow: 0 0 0 2px #a3660c; }
  & [data-kieu="dao"] .khung { padding: 14px; border-radius: 16px; background: #fff url(/tet/giay-do.svg); box-shadow: inset 0 0 0 3px #e98aa6, 0 14px 22px #7a123833; }
  & [data-kieu="dao"] .khung > img:first-child { border-radius: 8px; box-shadow: 0 0 0 1px #f3bccb; }
  & .nhanh { top: -26px; right: -22px; width: 58%; height: auto; filter: drop-shadow(0 6px 5px #4d060b40); }
  & [data-kieu="dao"] .nhanh { top: auto; right: auto; bottom: -20px; left: -22px; width: 46%; transform: rotate(180deg); }
  & .nhan { position: absolute; bottom: 24px; left: -6px; padding: 5px 16px 5px 14px; border-radius: 0 8px 8px 0; background: var(--son); box-shadow: 0 4px 8px #4d060b4d; color: #ffe9b0; font: 600 18px/24px "Phudu", var(--font-inter, "Inter Variable"), sans-serif; }
  & [data-kieu="dao"] .nhan { left: auto; right: -6px; border-radius: 8px 0 0 8px; background: #a3123f; color: #fff; }
  & figcaption { margin-top: 26px; color: #5d4338; }
  @container (max-width: 900px) {
    section { width: calc(100% - 48px); }
    .luoi { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 32px 28px; }
    figure:first-child { grid-column: 1 / -1; }
  }
  @container (max-width: 560px) {
    .luoi { grid-template-columns: minmax(0, 1fr); }
    [data-kieu="son"] .khung { padding: 18px; }
    .goc { width: 54px; }
  }
}
@media (prefers-reduced-motion: reduce) {
  .t365-tet-khung-anh, .t365-tet-khung-anh *, .t365-tet-khung-anh *::before, .t365-tet-khung-anh *::after { animation: none !important; transition: none !important; }
}
`}</style>
    </div>
  )
}
