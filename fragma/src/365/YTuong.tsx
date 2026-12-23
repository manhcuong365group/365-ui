import { useEffect, useRef, useState } from "react"
import { ArrowLeft, ArrowRight, CodeXml, ExternalLink, Info, RotateCcw, Search } from "lucide-react"
import DS from "./y-tuong.json"
import "./y-tuong.css"

/** Một trang mẫu bên ngoài. Repo chỉ giữ tên, link và nhận xét, ảnh nằm ngoài git (xem vite.config.mjs). */
type YTuong = {
  id: string
  kho: "sapo" | "haravan" | "mo"
  ten: string
  chuDe: string[]
  nganh?: string[]
  demo: string
  gt: string
  gia?: number
  anh?: 1
  hoc?: string
  dung?: string
  gp?: string
  bq?: string
  commit?: string
}
const boDau = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").replaceAll("đ", "d")
const ds = DS as unknown as YTuong[]
const KHO = { mo: "Mã mở", sapo: "Sapo", haravan: "Haravan" }
const layCode = (m: YTuong) => m.kho === "mo"
const NHAN: [string, string, (m: YTuong) => boolean][] = [
  ["", "Tất cả", () => true],
  ["nen-xem", "Nên xem", (m) => !!m.hoc],
  ["code", "Lấy code được", layCode],
  ["xem", "Chỉ xem ý tưởng", (m) => !layCode(m)],
  ["dung", "Đề xuất dựng", (m) => !!m.dung],
]
const CHU_DE = [...new Set(ds.flatMap((m) => m.chuDe))]
const tuKhoa = new Map(
  ds.map((m) => [
    m.id,
    boDau(
      [
        m.ten,
        ...m.chuDe,
        ...(m.nganh ?? []),
        KHO[m.kho],
        m.hoc,
        layCode(m) ? "lấy code được" : "chỉ xem ý tưởng",
      ].join(" "),
    ),
  ]),
)
// Mẫu có nhận xét đứng trước, giữ thứ tự trong tệp.
const xep = [...ds.filter((m) => m.hoc), ...ds.filter((m) => !m.hoc)]
const MOI_TRANG = 24
const so = (n: number) => n.toLocaleString("vi-VN")

export default function MucYTuong() {
  const [cau, tim] = useState("")
  const [nhan, chonNhan] = useState("")
  const [chuDe, chonChuDe] = useState("")
  const [kho, chonKho] = useState("")
  const [trang, sang] = useState(0)
  const dau = useRef<HTMLDivElement>(null)
  const tu = boDau(cau.trim()).split(/\s+/)
  const khop = xep.filter(
    (m) =>
      (!kho || m.kho === kho) &&
      (!chuDe || m.chuDe.includes(chuDe)) &&
      tu.every((t) => tuKhoa.get(m.id)!.includes(t)),
  )
  const loc = khop.filter(NHAN.find(([id]) => id === nhan)![2])
  const soTrang = Math.max(1, Math.ceil(loc.length / MOI_TRANG))
  useEffect(() => sang(0), [cau, nhan, chuDe, kho])
  function den(n: number) {
    sang(n)
    dau.current!.scrollIntoView()
    dau.current!.focus({ preventScroll: true })
  }
  return (
    <section className="yTuong" aria-label="Ý tưởng">
      <p className="luuY">
        <Info aria-hidden="true" />
        Trang của người khác, để học cách sắp xếp khối. Mẫu "Chỉ xem ý tưởng" không chép mã, chữ,
        ảnh hay biểu tượng.
      </p>
      <div className="locYTuong">
        <label className="search">
          <Search />
          <input
            type="search"
            aria-label="Tìm ý tưởng"
            placeholder="Tìm theo tên, ngành, điều học được…"
            value={cau}
            onChange={(e) => tim(e.target.value)}
          />
        </label>
        <select aria-label="Chủ đề" value={chuDe} onChange={(e) => chonChuDe(e.target.value)}>
          <option value="">Mọi chủ đề</option>
          {CHU_DE.map((c) => (
            <option key={c} value={c}>
              {c} ({ds.filter((m) => m.chuDe.includes(c)).length})
            </option>
          ))}
        </select>
        <select aria-label="Nguồn" value={kho} onChange={(e) => chonKho(e.target.value)}>
          <option value="">Mọi nguồn</option>
          {Object.entries(KHO).map(([id, ten]) => (
            <option key={id} value={id}>
              {ten} ({ds.filter((m) => m.kho === id).length})
            </option>
          ))}
        </select>
      </div>
      <div className="nhanYTuong" role="group" aria-label="Nhãn">
        {NHAN.map(([id, ten, dat]) => (
          <button key={id} aria-pressed={nhan === id} onClick={() => chonNhan(id)}>
            {ten} <small>{so(khop.filter(dat).length)}</small>
          </button>
        ))}
      </div>
      <div ref={dau} tabIndex={-1} className="dauYTuong">
        <span role="status">
          {loc.length
            ? `${so(trang * MOI_TRANG + 1)} đến ${so(Math.min(loc.length, (trang + 1) * MOI_TRANG))} trong ${so(loc.length)} mẫu`
            : "Không có mẫu nào khớp"}
        </span>
        {(cau || nhan || chuDe || kho) && (
          <button
            onClick={() => {
              tim("")
              chonNhan("")
              chonChuDe("")
              chonKho("")
            }}
          >
            <RotateCcw aria-hidden="true" />
            Xóa lọc
          </button>
        )}
      </div>
      <div className="luoiYTuong">
        {loc.slice(trang * MOI_TRANG, (trang + 1) * MOI_TRANG).map((m) => (
          <The key={m.id} m={m} />
        ))}
      </div>
      {soTrang > 1 && (
        <nav className="trangYTuong" aria-label="Trang ý tưởng">
          <button disabled={!trang} onClick={() => den(trang - 1)}>
            <ArrowLeft aria-hidden="true" />
            Trước
          </button>
          <span>
            Trang {trang + 1}/{soTrang}
          </span>
          <button disabled={trang + 1 >= soTrang} onClick={() => den(trang + 1)}>
            Sau
            <ArrowRight aria-hidden="true" />
          </button>
        </nav>
      )}
    </section>
  )
}

function The({ m }: { m: YTuong }) {
  const [hong, bao] = useState(!m.anh)
  const ra = { target: "_blank", rel: "noreferrer" }
  return (
    <article data-y-tuong={m.id}>
      <a className="anhYTuong" href={m.demo} {...ra} aria-label={"Mở demo " + m.ten}>
        {hong ? (
          <span>
            Chưa có ảnh trên máy này
            <b>
              Mở demo <ExternalLink aria-hidden="true" />
            </b>
          </span>
        ) : (
          (["may", "dt"] as const).map((k) => (
            <img
              key={k}
              src={"/anh-y-tuong/" + m.id + "-" + k + ".webp"}
              alt={(k === "may" ? "Bản máy tính của " : "Bản điện thoại của ") + m.ten}
              width={k === "may" ? 751 : 351}
              height={k === "may" ? 935 : 760}
              loading="lazy"
              decoding="async"
              onError={() => bao(true)}
            />
          ))
        )}
      </a>
      <h2>{m.ten}</h2>
      <p className="nguonYTuong">
        <span data-code={layCode(m) || undefined}>
          {layCode(m) ? "Lấy code được, " + m.gp : "Chỉ xem ý tưởng"}
        </span>
        {KHO[m.kho]} · {(m.nganh ?? m.chuDe).join(", ") || "Chưa xếp ngành"}
        {!!m.gia && " · " + so(m.gia) + " đ"}
      </p>
      {m.hoc && <p>{m.hoc}</p>}
      {m.dung && <p className="dungYTuong">Đề xuất dựng: {m.dung}</p>}
      {m.bq && (
        <p className="nguonYTuong">
          {m.bq}, commit {m.commit!.slice(0, 10)}
        </p>
      )}
      <div>
        <a href={m.demo} {...ra}>
          <ExternalLink aria-hidden="true" />
          Mở demo
        </a>
        <a href={m.gt} {...ra}>
          {layCode(m) ? <CodeXml aria-hidden="true" /> : <Info aria-hidden="true" />}
          {layCode(m) ? "Mã nguồn" : "Giới thiệu"}
        </a>
      </div>
    </article>
  )
}
