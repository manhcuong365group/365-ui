// Hình vẽ của bộ Tết trong public/tet, vẽ bằng mã, không lấy hình ngoài: node scripts/tet-ve.mjs
import { writeFileSync } from "node:fs"
import { fileURLToPath } from "node:url"

const RA = fileURLToPath(new URL("../public/tet/", import.meta.url))
const n = (x) => +x.toFixed(1)
function xucXac(hat) {
  let s = hat
  const r = () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646
  return { r, k: (a, b) => a + (b - a) * r() }
}
const ghi = (ten, w, h, trong, them = "") =>
  writeFileSync(
    RA + ten + ".svg",
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"${them}>${trong}</svg>\n`,
  )
const quat = (so, ve, lech = 0) =>
  Array.from(
    { length: so },
    (_, i) => `<g transform="rotate(${n((i * 360) / so + lech)})">${ve(i)}</g>`,
  ).join("")

/* Hoa: mỗi loại có hoa nở nhìn thẳng (n), nhìn nghiêng (g), hé (h) và nụ (u). Bán kính khoảng 44. */
const nhi = (so, dai, day, dau) =>
  quat(so, (i) => {
    const d = dai * (i % 2 ? 0.72 : 1)
    return `<path d="M0 0Q${i % 3 ? 1.5 : -1.5} ${n(-d / 2)} 0 ${n(-d)}" stroke="${day}" stroke-width="1.1" fill="none"/><circle cy="${n(-d)}" r="2" fill="${dau}"/>`
  })
const CANH_MAI =
  "M0 -3C-7 -9 -21 -19 -18 -33C-16 -42 -8 -44 -3 -42Q0 -39 4 -43C13 -44 20 -36 18 -28C17 -17 7 -9 0 -3Z"
const CANH_DAO =
  "M0 -2C-9 -8 -20 -19 -17 -31C-14 -40 -6 -42 0 -37C6 -42 15 -40 17 -31C19 -19 9 -8 0 -2Z"
const HOA = {
  mai: {
    dinh: `<radialGradient id="c" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="46"><stop offset=".08" stop-color="#d97706"/><stop offset=".38" stop-color="#f9b916"/><stop offset=".8" stop-color="#ffd84a"/><stop offset="1" stop-color="#ffe98a"/></radialGradient><linearGradient id="k" x2="0" y2="1"><stop stop-color="#ffe47a"/><stop offset="1" stop-color="#e79a0b"/></linearGradient>`,
    canh: CANH_MAI,
    vien: "#d98a09",
    gan: "#e39b14",
    so: [5],
    nhi: [14, 17, "#c2570c", "#9a3412"],
    tam: "#a3b83a",
    dai: "#7d8f32",
    nu: "#8fa83b",
  },
  dao: {
    dinh: `<radialGradient id="c" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="46"><stop offset=".08" stop-color="#b3154a"/><stop offset=".4" stop-color="#ea4f7f"/><stop offset=".78" stop-color="#f98fae"/><stop offset="1" stop-color="#ffd3df"/></radialGradient><linearGradient id="k" x2="0" y2="1"><stop stop-color="#ffb3c8"/><stop offset="1" stop-color="#d42e64"/></linearGradient>`,
    canh: CANH_DAO,
    vien: "#cf3767",
    gan: "#d94674",
    so: [5, 5],
    nhi: [12, 17, "#ffe1ea", "#ffcf4d"],
    tam: "#8e1240",
    dai: "#7c2d3c",
    nu: "#d42e64",
  },
}
function hoa(l) {
  const h = HOA[l]
  const canh = (t = "") =>
    `<g${t}><path d="${h.canh}" fill="url(#c)" stroke="${h.vien}" stroke-width=".7"/><path d="M0 -10Q-2 -22 -6 -31M0 -10V-33M0 -10Q2 -22 7 -30" stroke="${h.gan}" stroke-width=".7" fill="none" opacity=".7"/></g>`
  const lop = h.so
    .map((s, i) => quat(s, () => canh(i ? ' transform="scale(.74)"' : ""), i * 36))
    .join("")
  const tam = quat(h.nhi[0], () => "") && nhi(...h.nhi) + `<circle r="4.2" fill="${h.tam}"/>`
  return `${h.dinh}<g id="n">${lop}${tam}</g>
<g id="g"><path d="M-3 14L0 34L4 14Z" fill="${h.dai}"/><g transform="scale(1 .62) rotate(14)">${lop}</g><g transform="translate(0 -4) scale(1 .7)">${tam}</g></g>
<g id="h"><path d="M-9 4Q-11 -8 -4 -4L0 10L5 -4Q11 -8 9 4Q6 13 0 14Q-6 13 -9 4Z" fill="${h.dai}"/><path d="M-2 6C-20 0 -21 -20 -13 -29C-6 -23 -2 -10 0 4Z" fill="url(#k)"/><path d="M2 6C20 0 21 -20 13 -29C6 -23 2 -10 0 4Z" fill="url(#k)"/><path d="M0 7C-12 -4 -10 -24 0 -34C10 -24 12 -4 0 7Z" fill="url(#k)" stroke="${h.vien}" stroke-width=".6"/></g>
<g id="u"><path d="M0 4C-9 -1 -8 -15 0 -21C8 -15 9 -1 0 4Z" fill="url(#k)"/><path d="M-7 -4Q-4 2 0 -7Q4 2 7 -4Q8 6 0 8Q-8 6 -7 -4Z" fill="${h.nu}"/></g>
<g id="la"><path d="M0 0C-9 -9 -9 -26 1 -42C11 -27 10 -10 0 0Z" fill="${l === "mai" ? "#7f9a35" : "#5d8a3c"}"/><path d="M0 0C3 -14 3 -27 1 -42C11 -27 10 -10 0 0Z" fill="${l === "mai" ? "#a35f2c" : "#81ab4e"}" opacity=".75"/><path d="M0 0Q3 -20 1 -38" stroke="#ecd9a0" stroke-width=".7" fill="none" opacity=".7"/></g>`
}
const dung = (id, x, y, s, q) =>
  `<use href="#${id}" transform="translate(${n(x)} ${n(y)}) rotate(${n(q)}) scale(${s.toFixed(2)})"/>`

/** Một cành: thân cong thuôn dần, nhánh con mọc hai bên, hoa dồn về ngọn. */
function canh(hat, x, y, huong, dai, day, coHoa, bac = 3) {
  const { r, k } = xucXac(hat)
  const go = [],
    sang = [],
    hoaRa = [],
    laRa = []
  function moc(x, y, a, dai, day, bac) {
    const buoc = Math.max(4, Math.round(dai / 46))
    const tr = [],
      ph = []
    let cong = k(-0.05, 0.05)
    const pts = [[x, y, a]]
    for (let i = 0; i < buoc; i++) {
      cong += k(-0.1, 0.1)
      cong *= 0.8
      a += cong + (i % 2 ? 0.09 : -0.09) * (bac / 2)
      x += Math.cos(a) * (dai / buoc)
      y += Math.sin(a) * (dai / buoc)
      pts.push([x, y, a])
    }
    pts.forEach(([px, py, pa], i) => {
      const w = Math.max(0.8, day * (1 - (i / buoc) * 0.82)) * (i && i < buoc ? k(0.88, 1.14) : 1)
      tr.push([px - Math.sin(pa) * w, py + Math.cos(pa) * w])
      ph.push([px + Math.sin(pa) * w, py - Math.cos(pa) * w])
    })
    const duong = (d) => d.map(([a, b], i) => (i ? "L" : "") + n(a) + " " + n(b)).join("")
    go.push(`<path d="M${duong([...tr, ...ph.reverse()])}Z"/>`)
    if (day > 3)
      sang.push(
        `<path d="M${duong(pts.map(([a, b], i) => [a, b - day * 0.45 * (1 - i / buoc)]))}" stroke-width="${n(day * 0.32)}"/>`,
      )
    pts.forEach(([px, py, pa], i) => {
      const t = i / buoc
      if (bac > 1 && i > 0 && i < buoc && r() < 0.86)
        moc(
          px,
          py,
          pa + (i % 2 ? 1 : -1) * k(0.45, 0.95),
          dai * k(0.3, 0.52) * (1.15 - t * 0.5),
          day * (1 - t * 0.7) * 0.55,
          bac - 1,
        )
      if (bac < 3 || t > 0.45) {
        const so = bac === 1 && r() < 0.4 ? 2 : 1
        for (let j = 0; j < so; j++)
          if (r() < 0.5) hoaRa.push([px + k(-13, 13), py + k(-13, 13), pa, i === buoc])
        if (r() < 0.4) laRa.push([px, py, (pa * 180) / Math.PI + 90 + k(-60, 60), k(0.45, 0.8)])
      }
    })
  }
  moc(x, y, huong, dai, day, bac)
  const no = hoaRa.map(([hx, hy, pa, ngon]) => {
    const q = (pa * 180) / Math.PI + 90
    const c = r()
    if (ngon || c < 0.24) return [0, dung("u", hx, hy, k(0.55, 0.9) * coHoa, q + k(-30, 30))]
    if (c < 0.4) return [1, dung("h", hx, hy, k(0.6, 0.85) * coHoa, q + k(-50, 50))]
    if (c < 0.62) return [2, dung("g", hx, hy, k(0.6, 0.85) * coHoa, k(-70, 70))]
    return [3, dung("n", hx, hy, k(0.55, 0.98) * coHoa, k(0, 72))]
  })
  no.sort((a, b) => a[0] - b[0])
  return `<g fill="url(#go)">${go.join("")}</g><g fill="none" stroke="#b98a62" stroke-linecap="round" opacity=".5">${sang.join("")}</g>${laRa.map((l) => dung("la", l[0], l[1], l[3] * coHoa, l[2])).join("")}${no.map((x) => x[1]).join("")}`
}
const GO = `<linearGradient id="go" x2="0" y2="1"><stop stop-color="#7a4a30"/><stop offset="1" stop-color="#341a12"/></linearGradient>`
// Cành từ góc trên phải vươn sang trái. Lớp sau mờ và nhỏ, lớp trước rõ.
for (const [l, h1, h2, h3] of [
  ["mai", 41, 902, 77],
  ["dao", 58, 311, 1203],
]) {
  ghi(
    "canh-" + l,
    900,
    680,
    `<defs>${GO}${hoa(l)}<filter id="m" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="3.2"/></filter></defs>
<g filter="url(#m)" opacity=".62">${canh(h3, 910, 150, 2.86, 520, 9, 0.7, 2)}</g>
${canh(h1, 915, 60, 2.95, 760, 17, 0.92)}
${canh(h2, 915, 30, 2.2, 430, 12, 1.08, 2)}`,
  )
  // Nhánh rời, thấy cả gốc cành, để gài góc thẻ.
  ghi(
    "nhanh-" + l,
    460,
    300,
    `<defs>${GO}${hoa(l)}</defs>${canh(h2 + 4, 436, 96, 2.96, 330, 8, 0.86, 2)}`,
  )
  ghi("bong-" + l, 96, 96, `<defs>${hoa(l)}</defs><use href="#n" transform="translate(48 48)"/>`)
  ghi(
    "canh-roi-" + l,
    40,
    48,
    `<defs>${hoa(l)}</defs><path d="${HOA[l].canh}" transform="translate(20 46)" fill="url(#c)"/>`,
  )
}

/* Đèn lồng vải kiểu Hội An: dáng củ tỏi, nan tre, tua chỉ. */
const DEN = {
  do: ["#ff6a4d", "#c81e1e", "#6d0a10"],
  vang: ["#ffe58a", "#f0a51c", "#a3560a"],
  xanh: ["#9ad17a", "#3f8a45", "#174a2a"],
}
for (const [ten, [s, v, t]] of Object.entries({ ...DEN, chu: DEN.vang })) {
  const dang = (x) =>
    `M0 34C${n(-26 * x)} 40 ${n(-84 * x)} 62 ${n(-84 * x)} 112C${n(-84 * x)} 160 ${n(-34 * x)} 184 ${n(-17 * x)} 212`
  const doi = `${dang(1)}H17C34 184 84 160 84 112C84 62 26 40 0 34Z`
  ghi(
    "long-den-" + ten,
    200,
    380,
    `<defs><radialGradient id="v" cx=".46" cy=".5" r=".6"><stop stop-color="${s}"/><stop offset=".55" stop-color="${v}"/><stop offset="1" stop-color="${t}"/></radialGradient><radialGradient id="q"><stop stop-color="${s}" stop-opacity=".55"/><stop offset="1" stop-color="${s}" stop-opacity="0"/></radialGradient><linearGradient id="g"><stop stop-color="#5a2f12"/><stop offset=".4" stop-color="#d9a441"/><stop offset="1" stop-color="#5a2f12"/></linearGradient></defs>
<g transform="translate(100 0)"><ellipse cy="118" rx="100" ry="112" fill="url(#q)"/><path d="M0 0V30" stroke="#d9a441" stroke-width="2.5"/>
<path d="${doi}" fill="url(#v)"/>
<g fill="none" stroke="${t}" stroke-opacity=".55" stroke-width="1.6">${[0.78, 0.45, 0.12, -0.24, -0.6, -0.87].map((x) => `<path d="${dang(x)}"/>`).join("")}</g>
<g fill="none" stroke="#fff3c4" stroke-opacity=".28" stroke-width="5"><path d="${dang(0.62)}"/><path d="${dang(0.29)}"/></g>
${ten === "chu" ? "" : `<g fill="#ffe08a" opacity=".9">${quat(5, () => '<path d="M0 -3C-8 -8 -8 -19 0 -20C8 -19 8 -8 0 -3Z"/>').replace(/^/, '<g transform="translate(-10 112) scale(1.05)">')}<circle r="3" fill="${t}"/></g></g>`}
<rect x="-17" y="28" width="34" height="11" rx="3" fill="url(#g)"/><rect x="-21" y="208" width="42" height="12" rx="3" fill="url(#g)"/>
<path d="M0 220V236" stroke="#d9a441" stroke-width="3"/><circle cy="240" r="8" fill="#f2b632"/>
<g stroke="${v}" stroke-width="2.4" stroke-linecap="round" fill="none">${[-13, -9.5, -6, -2, 2, 6, 9.5, 13].map((x, i) => `<path d="M${x / 3} 252Q${x} 290 ${x * 1.15} ${342 + (i % 3) * 9}"/>`).join("")}</g><rect x="-7" y="246" width="14" height="13" rx="3" fill="url(#g)"/></g>`,
  )
}

/* Dây pháo giấy trang trí. */
{
  const vien = (x, y, q, i) =>
    `<g transform="translate(${x} ${y}) rotate(${q})"><path d="M0 -6V4" stroke="#e8c26a" stroke-width="2"/><rect x="-11" width="22" height="58" rx="4" fill="url(#${i % 4 === 3 ? "p2" : "p1"})"/><rect x="-11" y="7" width="22" height="6" fill="#f7c948"/><rect x="-11" y="45" width="22" height="6" fill="#f7c948"/><rect x="-6" y="2" width="4" height="54" fill="#fff" opacity=".2"/></g>`
  let v = ""
  for (let i = 0; i < 8; i++)
    v += vien(48 - 5, 46 + i * 47, 34, i) + vien(72 + 5, 46 + i * 47, -34, i + 2)
  ghi(
    "day-phao",
    120,
    500,
    `<defs><linearGradient id="p1"><stop stop-color="#8f0f18"/><stop offset=".4" stop-color="#ea3b33"/><stop offset="1" stop-color="#7a0b13"/></linearGradient><linearGradient id="p2"><stop stop-color="#b96b06"/><stop offset=".4" stop-color="#ffcf4d"/><stop offset="1" stop-color="#a35a05"/></linearGradient></defs><path d="M60 0V470" stroke="#e8c26a" stroke-width="3"/>${v}<g transform="translate(60 26)">${quat(5, () => '<path d="M0 0C-12 -6 -14 -20 0 -24C14 -20 12 -6 0 0Z" fill="#ffcf4d" stroke="#b96b06" stroke-width=".8"/>')}<circle r="5" fill="#c2570c"/></g>${vien(60, 432, 0, 0)}`,
  )
}

/* Bao lì xì đóng. */
ghi(
  "li-xi",
  200,
  270,
  `<defs>${hoa("mai")}<linearGradient id="b"><stop stop-color="#a30f19"/><stop offset=".46" stop-color="#e0333a"/><stop offset="1" stop-color="#b3141c"/></linearGradient><linearGradient id="n" x2="0" y2="1"><stop stop-color="#d3252d"/><stop offset="1" stop-color="#8f0d16"/></linearGradient></defs><rect width="200" height="270" rx="12" fill="url(#b)"/><rect x="9" y="9" width="182" height="252" rx="7" fill="none" stroke="#f7c948" stroke-width="2"/><path d="M12 0H188Q200 0 200 12L104 82Q100 85 96 82L0 12Q0 0 12 0Z" fill="url(#n)"/><g transform="translate(100 166)"><circle r="54" fill="none" stroke="#f7c948" stroke-width="2"/><use href="#n" transform="scale(1.02)"/></g>${dung("n", 100, 70, 0.4, 20)}`
    .replace('id="n" x2', 'id="nap" x2')
    .replace("url(#n)", "url(#nap)"),
)

/* Bánh chưng nhìn từ trên chéo xuống. */
{
  const { k } = xucXac(7)
  const gan = (w, h, so) =>
    Array.from(
      { length: so },
      (_, i) =>
        `<path d="M0 ${n((i * h) / so + k(0, 3))}Q${w / 2} ${n((i * h) / so + k(-3, 6))} ${w} ${n((i * h) / so + k(0, 3))}"/>`,
    ).join("")
  const lat = (mau) =>
    [58, 74, 126, 142].map((x) => `<path d="M${x} 0V200" stroke="${mau}"/>`).join("")
  const mat = `<rect width="200" height="200" rx="7" fill="url(#t)"/><g stroke="#cfe08a" stroke-opacity=".28" stroke-width="1" fill="none">${gan(200, 200, 26)}</g><path d="M0 0L108 96L200 4V0ZM0 200L96 104L200 196V200Z" fill="#0d3518" opacity=".26"/><path d="M0 2L108 96L200 6" fill="none" stroke="#a9c765" stroke-opacity=".55" stroke-width="1.6"/>
<g stroke-width="8" fill="none"><g transform="translate(2 2)" opacity=".35">${lat("#092010")}<g transform="matrix(0 1 1 0 0 0)">${lat("#092010")}</g></g>${lat("#ecd58e")}<g transform="matrix(0 1 1 0 0 0)">${lat("#f6e6ae")}</g></g>`
  ghi(
    "banh-chung",
    420,
    330,
    `<defs><linearGradient id="t" x2="1" y2="1"><stop stop-color="#76a344"/><stop offset=".5" stop-color="#3f7a35"/><stop offset="1" stop-color="#24572a"/></linearGradient><linearGradient id="s" x2="0" y2="1"><stop stop-color="#2f6a30"/><stop offset="1" stop-color="#12361b"/></linearGradient><linearGradient id="d" x2="0" y2="1"><stop stop-color="#e2372f"/><stop offset="1" stop-color="#a8121b"/></linearGradient><filter id="b"><feGaussianBlur stdDeviation="9"/></filter></defs>
<ellipse cx="214" cy="282" rx="178" ry="30" fill="#2a0508" opacity=".45" filter="url(#b)"/>
<g transform="matrix(.85 .47 0 .36 40 126.8)"><rect width="200" height="200" rx="5" fill="url(#s)"/><g stroke="#9dbc5b" stroke-opacity=".25" fill="none">${gan(200, 200, 14)}</g><g stroke-width="8">${lat("#d9bf74")}</g></g>
<g transform="matrix(.85 -.47 0 .36 210 220.8)"><rect width="200" height="200" rx="5" fill="#1c4a24"/><g stroke="#9dbc5b" stroke-opacity=".25" fill="none">${gan(200, 200, 14)}</g><g stroke-width="8">${lat("#b99c55")}</g></g>
<g transform="matrix(.85 .47 .85 -.47 40 126.8)">${mat}<g transform="translate(100 100) scale(1 -1)"><rect x="-37" y="-37" width="74" height="74" rx="3" fill="url(#d)" stroke="#f7c948" stroke-width="2.5"/>${quat(5, () => '<path d="M0 -2C-11 -8 -12 -22 0 -25C12 -22 11 -8 0 -2Z" fill="#ffd34f"/>')}<circle r="4.5" fill="#a8121b"/></g></g>`,
  )
}

/* Dê theo lối tranh Đông Hồ: nét mực to, mảng màu phẳng, ngậm cành mai. */
ghi(
  "de",
  460,
  420,
  `<defs>${hoa("mai")}</defs><g stroke="#2a1712" stroke-width="6" stroke-linejoin="round" stroke-linecap="round">
<path d="M330 214Q372 190 384 214Q392 236 366 246Q350 250 338 244" fill="#f2b632"/>
<g fill="#c9822b"><path d="M176 268L170 330L176 384H198L200 334L212 280Z"/><path d="M296 270L318 322L312 384H334L346 318L334 250Z"/></g>
<g fill="#f7e7c1"><path d="M150 256L138 318L146 384H168L172 326L192 284Z"/><path d="M264 284L272 330L262 384H286L300 330L312 276Z"/></g>
<path d="M146 384H168L166 398H142ZM262 384H286L284 398H256ZM176 384H198L198 398H172ZM312 384H334L336 398H308Z" fill="#2a1712"/>
<path d="M140 212C144 168 196 158 238 168C284 160 340 166 350 214C358 258 332 292 288 290C240 300 196 300 164 284C142 268 136 240 140 212Z" fill="#f7e7c1"/>
<path d="M154 266C126 230 104 190 112 148L166 126C176 160 196 182 214 190C206 230 186 262 154 266Z" fill="#f7e7c1"/>
<path d="M142 96C150 46 196 22 246 40C214 40 184 62 176 104Z" fill="#f2b632"/><path d="M118 94C116 52 146 18 190 14C164 30 146 56 148 92Z" fill="#c9822b"/>
<path d="M158 112Q200 96 226 118Q204 140 166 134Z" fill="#e2564a"/>
<path d="M172 128C172 100 150 82 122 86C94 90 72 122 52 144C44 156 50 170 64 172C82 176 100 174 116 170C146 170 172 158 172 128Z" fill="#f7e7c1"/>
<path d="M86 174C84 192 90 208 78 224C100 218 116 200 114 172Z" fill="#c9822b"/></g>
<g fill="none" stroke="#2a1712" stroke-width="4.5" stroke-linecap="round"><path d="M54 160Q70 164 82 158M160 82Q172 84 180 92M172 62Q186 64 194 74M192 48Q204 50 210 58"/>
<path d="M276 230a18 18 0 1 1-18-18a30 30 0 0 1 30 30a42 42 0 0 1-44 34M326 214a13 13 0 1 1-13-13a22 22 0 0 1 21 24" stroke="#b3141c"/><path d="M160 196q10 10 22 10M154 216q12 12 28 11M154 236q10 10 22 9" stroke="#b3141c"/></g>
<path d="M100 122Q112 108 128 118Q116 130 100 122Z" fill="#fff" stroke="#2a1712" stroke-width="4"/><circle cx="115" cy="119" r="5" fill="#2a1712"/><circle cx="60" cy="150" r="3.5" fill="#2a1712"/>
<path d="M76 166Q44 190 26 172M50 180Q34 200 22 204" stroke="#4d2c1a" stroke-width="5" fill="none" stroke-linecap="round"/>${dung("n", 24, 168, 0.62, 10)}${dung("n", 52, 192, 0.5, 40)}${dung("u", 20, 208, 0.8, 220)}${dung("la", 40, 186, 0.6, 160)}
${dung("n", 206, 176, 0.62, 0)}${dung("n", 186, 196, 0.5, 30)}`,
)

/* Nền: sơn mài đỏ dát vàng, giấy dó có sợi và vảy điệp. Ô lặp lại. */
{
  const { k, r } = xucXac(19)
  const vay = (so, mau, a, b) =>
    Array.from({ length: so }, () => {
      const x = k(20, 580),
        y = k(20, 580),
        s = k(a, b)
      return `<path d="M${n(x)} ${n(y)}l${n(s * k(0.5, 1))} ${n(-s * k(0.1, 0.7))}l${n(s * k(0.2, 0.7))} ${n(s * k(0.4, 1))}l${n(-s * k(0.6, 1.2))} ${n(s * k(0.1, 0.6))}z" fill="${mau[Math.floor(r() * mau.length)]}" opacity="${k(0.25, 0.85).toFixed(2)}"/>`
    }).join("")
  ghi(
    "son-mai",
    600,
    600,
    vay(70, ["#f7c948", "#d9921f", "#ffe08a"], 2, 7) + vay(10, ["#d9921f", "#b86a12"], 9, 17),
  )
  const soi = Array.from({ length: 170 }, () => {
    const x = k(10, 570),
      y = k(10, 590)
    return `<path d="M${n(x)} ${n(y)}q${n(k(-20, 20))} ${n(k(-14, 14))} ${n(k(-34, 34))} ${n(k(-20, 20))}" stroke="${r() < 0.5 ? "#b98d55" : "#fffaf0"}" stroke-width="${k(0.5, 1.3).toFixed(1)}" opacity="${k(0.25, 0.6).toFixed(2)}"/>`
  }).join("")
  ghi(
    "giay-do",
    600,
    600,
    `<g fill="none" stroke-linecap="round">${soi}</g>` + vay(46, ["#fffdf6", "#e3c994"], 2, 6),
  )
}

/* Làng quê ngày Tết: núi xa, rặng cau, nhà ngói, cây nêu, ruộng bậc. */
{
  const { k } = xucXac(5)
  const doi = (y, cao, mau, buoc) => {
    let d = `M0 ${y}`
    for (let x = 0; x < 1600; x += buoc)
      d += `Q${n(x + buoc / 2)} ${n(y - k(cao * 0.5, cao))} ${x + buoc} ${n(y - k(0, cao * 0.25))}`
    return `<path d="${d}V480H0Z" fill="${mau}"/>`
  }
  const cau = (x, y, c, mau) =>
    `<g transform="translate(${x} ${y})" stroke="${mau}" fill="none" stroke-linecap="round"><path d="M0 0Q${n(k(-6, 6))} ${-c / 2} 0 ${-c}" stroke-width="${n(c / 26)}"/>${[-78, -48, -18, 18, 48, 78].map((q) => `<path transform="translate(0 ${-c}) rotate(${q + n(k(-8, 8))})" d="M0 0Q3 ${n(-c * 0.24)} ${n(c * 0.13)} ${n(-c * 0.27)}Q${n(c * 0.02)} ${n(-c * 0.2)} 0 0Z" fill="${mau}" stroke-width="1"/>`).join("")}</g>`
  const nha = (x, y, s, mai, tuong) =>
    `<g transform="translate(${x} ${y}) scale(${s})"><path d="M8 -34H132V0H8Z" fill="${tuong}"/><path d="M-6 -30L22 -74H118L146 -30Z" fill="${mai}"/><path d="M22 -74H118" stroke="#f2b632" stroke-opacity=".5" stroke-width="3"/><g stroke="#000" stroke-opacity=".16" stroke-width="2"><path d="M10 -44H132M17 -56H125"/></g><path d="M30 -24H48V0H30ZM92 -24H110V0H92Z" fill="#ffcf4d"/><path d="M60 -26H80V0H60Z" fill="#4a1710"/></g>`
  ghi(
    "lang-que",
    1600,
    480,
    `<circle cx="1180" cy="210" r="104" fill="#f7b733" opacity=".95"/><circle cx="1180" cy="210" r="140" fill="#f7b733" opacity=".16"/>
${doi(300, 150, "#a3242a", 266)}${doi(336, 90, "#7c1d26", 200)}
${[90, 128, 170, 610, 650, 1010, 1420, 1470, 1512].map((x, i) => cau(x, 372, 120 + (i % 3) * 26, "#4a1a20")).join("")}
<g>${nha(210, 380, 0.95, "#8f2f22", "#e8c48a")}${nha(330, 390, 0.75, "#742519", "#d9ae72")}${nha(1270, 384, 0.9, "#8f2f22", "#e8c48a")}</g>
<path d="M0 392Q400 356 800 384T1600 378V480H0Z" fill="#2d5c33"/><path d="M0 416Q420 384 860 410T1600 402V480H0Z" fill="#234c2b"/><path d="M0 442Q500 412 900 438T1600 430V480H0Z" fill="#1a3b22"/>
<g fill="none" stroke="#86ab52" stroke-opacity=".35" stroke-width="2"><path d="M0 402Q400 368 800 394T1600 388"/><path d="M0 428Q420 396 860 421T1600 414"/></g>
<g><path d="M842 404Q836 220 846 92Q850 66 876 74" stroke="#c9a24a" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M876 74Q900 84 890 122Q908 142 888 166Q902 186 884 208L878 208Q884 184 872 166Q886 144 874 122Q884 96 872 80Z" fill="#e2372f"/><path d="M846 110Q824 116 808 104M847 128Q826 138 806 130M848 98Q832 98 820 84" stroke="#5e8d3f" stroke-width="7" stroke-linecap="round" fill="none"/></g>
${cau(1090, 400, 210, "#1a3b22")}${cau(1136, 404, 170, "#1a3b22")}${cau(40, 410, 200, "#1a3b22")}`,
    ' preserveAspectRatio="xMidYMax slice"',
  )
}

/* Đợt hai: hình nhẹ cho hiệu ứng, mỗi file dưới 7 KB. */
for (const l of ["mai", "dao"]) {
  const h = HOA[l]
  const mau = h.dinh.match(/<radialGradient.*?<\/radialGradient>/)[0]
  ghi(
    "hat-" + l,
    48,
    48,
    `<defs>${mau}</defs><g transform="translate(24 24) scale(.52)">${quat(5, () => `<path d="${h.canh}" fill="url(#c)" stroke="${h.vien}"/>`)}${quat(7, () => `<path d="M0 0V-14" stroke="${h.nhi[2]}"/><circle cy="-14" r="2.6" fill="${h.nhi[3]}"/>`)}<circle r="4.5" fill="${h.tam}"/></g>`,
  )
  ghi(
    "canh-nho-" + l,
    24,
    26,
    `<defs>${mau}</defs><path d="${h.canh}" transform="translate(12 25) scale(.56)" fill="url(#c)"/>`,
  )
}

/* Pháo hoa: tia thuôn, cong xuống như bị kéo, đầu tia sáng nhất. */
for (const [ten, trong, giua, ngoai, hat] of [
  ["vang", "#fff6cf", "#ffc933", "#ff7a1a", 31],
  ["hong", "#ffe9ef", "#ff6f91", "#e0246a", 57],
  ["ngoc", "#f1ffe4", "#8fe08a", "#1fa58a", 83],
]) {
  const { k } = xucXac(hat)
  const tia = (so, xa, w, lech) =>
    Array.from({ length: so }, (_, i) => {
      const a = ((i + lech) / so) * Math.PI * 2 + k(-0.05, 0.05)
      const d = xa * k(0.86, 1.06)
      const [x, y] = [Math.cos(a) * d, Math.sin(a) * d + d * 0.12]
      return `<path d="M${n(Math.cos(a) * d * 0.2)} ${n(Math.sin(a) * d * 0.2)}Q${n(Math.cos(a) * d * 0.7)} ${n(Math.sin(a) * d * 0.7)} ${n(x)} ${n(y)}" stroke-width="${w}"/><circle cx="${n(x)}" cy="${n(y)}" r="${n(w * 1.1)}"/>`
    }).join("")
  ghi(
    "phao-hoa-" + ten,
    400,
    400,
    `<defs><radialGradient id="p" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="190"><stop stop-color="${trong}" stop-opacity="0"/><stop offset=".3" stop-color="${ngoai}" stop-opacity=".7"/><stop offset=".72" stop-color="${giua}"/><stop offset="1" stop-color="${trong}"/></radialGradient></defs><g transform="translate(200 190)" fill="${trong}" stroke="none"><g stroke="url(#p)" stroke-linecap="round" fill="none">${tia(22, 168, 2.8, 0)}${tia(11, 104, 2.2, 0.5)}</g></g>`.replaceAll(
      "<circle",
      `<circle fill="${trong}" stroke="none"`,
    ),
  )
}

/* Phố đêm giao thừa: nhà ống, cao ốc và cầu dây văng, chỉ hình bóng và cửa sổ sáng. */
{
  const { k, r } = xucXac(23)
  let sau = "",
    truoc = ""
  for (let x = 0; x < 1600; x += 62) sau += `M${n(x)} 260V${n(k(70, 170))}h${n(k(40, 62))}V260Z`
  for (let x = 0; x < 1600;) {
    const w = n(k(38, 74)),
      h = k(150, 214)
    truoc += `M${n(x)} 260V${n(h)}${r() < 0.4 ? `l${n(w / 2)} -16l${n(w / 2)} 16` : `h${w}`}V260Z`
    x = n(x + w + k(0, 8))
  }
  const cap = (x) =>
    [30, 60, 90, 120, 150]
      .map((d) => `M${x} ${n(66 + d * 0.3)}L${x - d} 216M${x} ${n(66 + d * 0.3)}L${x + d} 216`)
      .join("")
  ghi(
    "pho-dem",
    1600,
    260,
    `<defs><pattern id="c" width="17" height="21" patternUnits="userSpaceOnUse"><path d="M4 5h4v6h-4z" fill="#ffd36b"/><path d="M12 13h3v5h-3z" fill="#ff9d4d" opacity=".6"/></pattern></defs><path d="${sau}" fill="#2b1b45"/><path d="${sau}" fill="url(#c)" opacity=".28"/><g stroke="#f0a94a" fill="none"><path d="${[860, 1040, 1220].map(cap).join("")}" opacity=".55"/><path d="M860 56V230M1040 56V230M1220 56V230" stroke-width="7"/><path d="M690 218H1390" stroke-width="5"/></g><path d="${truoc}" fill="#150d28"/><path d="${truoc}" fill="url(#c)" opacity=".8"/>`,
    ' preserveAspectRatio="xMidYMax slice"',
  )
}

/* Đèn vải tròn, đèn ống và tua rời: tua lắc trễ hơn thân nên phải tách hình. */
{
  const vai = `<radialGradient id="v" cx=".45" cy=".5" r=".62"><stop stop-color="#ffb457"/><stop offset=".45" stop-color="#e8322a"/><stop offset="1" stop-color="#7d0d14"/></radialGradient><linearGradient id="g"><stop stop-color="#7a4312"/><stop offset=".4" stop-color="#ffe08a"/><stop offset="1" stop-color="#7a4312"/></linearGradient>`
  const nep = (rx, ry) =>
    [0.94, 0.72, 0.42, 0.12].map((t) => `<ellipse rx="${n(rx * t)}" ry="${ry}"/>`).join("")
  ghi(
    "den-tron",
    200,
    180,
    `<defs>${vai}</defs><g transform="translate(100 92)"><ellipse rx="92" ry="74" fill="url(#v)"/><g fill="none" stroke="#ffd98a" stroke-opacity=".5" stroke-width="1.8">${nep(92, 74)}</g><g fill="#ffd34f" stroke="#a3560a" transform="scale(.86)">${quat(5, () => `<path d="${CANH_MAI}"/>`)}<circle r="6" fill="#c2410c"/></g><rect x="-34" y="-84" width="68" height="15" rx="4" fill="url(#g)"/><rect x="-34" y="68" width="68" height="15" rx="4" fill="url(#g)"/></g>`,
  )
  ghi(
    "den-ong",
    120,
    230,
    `<defs>${vai.replace("#ffb457", "#fff0b0").replace("#e8322a", "#f5b02a").replace("#7d0d14", "#a3560a")}</defs><rect x="14" y="18" width="92" height="194" rx="26" fill="url(#v)"/><path d="M14 66H106M14 164H106" stroke="#b3141c" stroke-width="9"/><g fill="none" stroke="#a3560a" stroke-opacity=".5" stroke-width="1.5"><path d="M30 20V210M46 18V212M74 18V212M90 20V210"/></g><g transform="translate(60 115) scale(.62)" fill="#d42e64" stroke="#7d0d14">${quat(5, () => `<path d="${CANH_DAO}"/>`)}<circle r="7" fill="#ffcf4d"/></g><rect x="26" y="6" width="68" height="15" rx="4" fill="url(#g)"/><rect x="26" y="209" width="68" height="15" rx="4" fill="url(#g)"/>`,
  )
  ghi(
    "den-tua",
    60,
    150,
    `<path d="M30 0V22" stroke="#d9a441" stroke-width="3"/><circle cx="30" cy="28" r="9" fill="#f2b632"/><path d="M21 38H39L42 52H18Z" fill="#b3141c"/><g stroke="#e2372f" stroke-width="3" stroke-linecap="round">${[-12, -8, -4, 0, 4, 8, 12].map((x, i) => `<path d="M${30 + x * 0.8} 52L${n(30 + x * 1.3)} ${132 + (i % 3) * 7}"/>`).join("")}</g>`,
  )
}

/* Đồng xu lỗ vuông và bao lì xì nhỏ. */
ghi(
  "dong-xu",
  64,
  64,
  `<defs><linearGradient id="x" x2="1" y2="1"><stop stop-color="#fff0a8"/><stop offset=".45" stop-color="#f5b82e"/><stop offset="1" stop-color="#b36a0c"/></linearGradient></defs><path fill-rule="evenodd" d="M32 2a30 30 0 1 0 .1 0ZM23 23H41V41H23Z" fill="url(#x)" stroke="#8a4a08" stroke-width="2"/><circle cx="32" cy="32" r="25" fill="none" stroke="#8a4a08" stroke-opacity=".55" stroke-width="1.6"/><path d="M21 21H43V43H21Z" fill="none" stroke="#fff3b8" stroke-width="2"/><g fill="#8a4a08" fill-opacity=".75" transform="translate(32 32)">${quat(4, () => '<g transform="translate(0 -18) scale(.12)">' + quat(5, () => `<path d="${CANH_DAO}"/>`) + "</g>")}</g>`,
)
ghi(
  "li-xi-nho",
  60,
  84,
  `<defs><linearGradient id="b" x2="1"><stop stop-color="#a30f19"/><stop offset=".45" stop-color="#ea3b33"/><stop offset="1" stop-color="#a30f19"/></linearGradient></defs><rect width="60" height="84" rx="5" fill="url(#b)"/><path d="M0 5Q0 0 5 0H55Q60 0 60 5L30 25Z" fill="#8f0d16"/><rect x="3" y="3" width="54" height="78" rx="3" fill="none" stroke="#f7c948" stroke-width="1.4"/><g transform="translate(30 50) scale(.36)" fill="#ffd34f">${quat(5, () => `<path d="${CANH_MAI}"/>`)}<circle r="7" fill="#c2410c"/></g>`,
)

/* Góc khung sơn son thếp vàng: hồi văn và một bông mai. */
ghi(
  "goc-son",
  120,
  120,
  `<defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="#fff0a8"/><stop offset=".5" stop-color="#f0b429"/><stop offset="1" stop-color="#b36a0c"/></linearGradient></defs><g fill="none" stroke="url(#g)" stroke-width="5" stroke-linejoin="round"><path d="M4 118V4H118"/><path d="M16 96V16H96V34H34V96H52V52H78V70"/></g><g transform="translate(25 25) scale(.42)" fill="#ffd34f" stroke="#a3560a" stroke-width="2">${quat(5, () => `<path d="${CANH_MAI}"/>`)}<circle r="7" fill="#c2410c"/></g>`,
)
