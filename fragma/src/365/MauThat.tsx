import { useEffect, useRef, useState } from "react"
import { Ban, Check, ExternalLink, Info, RotateCcw, Search } from "lucide-react"
import DL from "../../../nguon-ui/mau-that.json"
import { DU_AN, locTheoViec, NGHIEP_VU, nhanDuAn, nhanViec } from "../../../nguon-ui/nghiep-vu.mjs"
import { tachTu } from "../../../nguon-ui/loai.mjs"
import "./y-tuong.css"
import "./mau-that.css"

type Mau = (typeof DL.mau)[number]
type Loi = { cau: string; ngay: string; nguon: string }
/** Mẫu 365 đã duyệt có cùng trường với màn thật, thêm lời duyệt. */
type Duyet = Mau & { loi: Loi[] }
type TuChoi = {
  id: string
  ten: string
  duAn: string[]
  loaiTrang: string
  nghiepVu: string[]
  loi: Loi[]
  khongLap: string
  url: string
}
type Chua = { id: string; ten: string; duAn: string[]; url: string; vi: string; anh: string[] }
type So = { daDuyet: Duyet[]; tuChoi: TuChoi[]; chuaDuBangChung: Chua[] }
type Xem = "man" | "app" | "du-an" | "luong" | "duyet" | "tu-choi"

const mau = DL.mau
const ANH = "/kho-mau-ui/anh/"
const THIET_BI: Record<string, string> = { desktop: "Máy tính", tablet: "Máy tính bảng", mobile: "Điện thoại" }
const tenDuAn = (id: string) => DU_AN.find((d) => d.id === id)?.ten ?? (id === "tat-ca" ? "Mọi dự án" : id)
const tenViec = (id: string) => NGHIEP_VU.find((v) => v.id === id)?.ten ?? id
const LOAI_TRANG = [...new Set([...mau, ...DL.app].map((m) => m.loaiTrang))].sort((a, b) => a.localeCompare(b, "vi"))
const ngayVn = (s: string) => s.split("-").reverse().join("/")
const ra = { target: "_blank", rel: "noreferrer" }

export default function MucMauThat() {
  const [xem, chonXem] = useState<Xem>("man")
  const [cau, tim] = useState("")
  const [duAn, chonDuAn] = useState("")
  const [viec, chonViec] = useState("")
  const [loaiTrang, chonLoaiTrang] = useState("")
  const [thietBi, chonThietBi] = useState("")
  const [dungLai, chonDungLai] = useState("")
  // undefined: đang tải, null: máy này không có sổ.
  const [so, datSo] = useState<So | null>()
  const dau = useRef<HTMLDivElement>(null)
  useEffect(() => {
    fetch("/kho-mau-ui/so-duyet.json")
      .then((r) => (r.ok ? r.json() : null))
      .then(datSo, () => datSo(null))
  }, [])

  const viecTim = nhanViec(cau)
  const tu: string[] = tachTu(cau)
  type Chung = { ten: string; duAn: string[]; nghiepVu: string[]; loaiTrang: string }
  /** Lọc chung cho màn thật, mẫu đã duyệt và bị từ chối. */
  function loc<T extends Chung>(ds: T[]): T[] {
    const dat = ds.filter(
      (m) =>
        (!duAn || m.duAn.includes(duAn) || m.duAn.includes("tat-ca")) &&
        (!viec || m.nghiepVu.includes(viec)) &&
        (!loaiTrang || m.loaiTrang === loaiTrang),
    )
    if (!tu.length) return dat
    if (viecTim.length) return locTheoViec(dat, viecTim, nhanDuAn(cau))
    return dat.filter((m) => {
      const chu = tachTu(
        [m.ten, m.loaiTrang, ...m.duAn.map(tenDuAn), "sanPham" in m ? m.sanPham : ""].join(" "),
      )
      return tu.every((t) => chu.includes(t))
    })
  }
  const them = (m: Mau) =>
    (!thietBi || m.thietBi.includes(thietBi)) && (!dungLai || m.taiSuDung === (dungLai === "co"))
  const man = loc(mau).filter(them)
  const app = loc<Mau>(DL.app).filter(them)
  const luong = DL.luong.filter((l) => !duAn || l.duAn.includes(duAn))
  const daDuyet = loc(so?.daDuyet ?? []).filter(them)
  const tuChoi = loc(so?.tuChoi ?? [])
  const chua = (so?.chuaDuBangChung ?? []).filter((c) => !duAn || c.duAn.includes(duAn))
  const chiLink = DL.link.filter((l) => duAn && l.duAn.includes(duAn))
  const TAB: [Xem, string, number | undefined][] = [
    ["man", "Màn thật", man.length],
    ["app", "App và dashboard", app.length],
    ["du-an", "Hồ sơ dự án", DU_AN.length],
    ["luong", "Luồng", luong.length],
    ["duyet", "Đã duyệt", so ? daDuyet.length : undefined],
    ["tu-choi", "Bị từ chối", so ? tuChoi.length : undefined],
  ]
  const dangLoc = cau || duAn || viec || loaiTrang || thietBi || dungLai
  function moDuAn(id: string) {
    chonDuAn(id)
    chonXem("man")
    dau.current!.scrollIntoView()
    dau.current!.focus({ preventScroll: true })
  }
  const nhanDem =
    xem === "man"
      ? man.length
        ? man.length + " màn thật"
        : "Không có mẫu nào hợp"
      : xem === "app"
        ? app.length
          ? app.length + " mẫu app và dashboard"
          : "Không có mẫu nào hợp"
      : xem === "luong"
        ? luong.length
          ? luong.length + " luồng"
          : "Chưa có luồng nào cho dự án này"
        : xem === "du-an"
          ? DU_AN.length + " dự án"
          : so === undefined
            ? "Đang tải sổ…"
            : so === null
              ? "Máy này không có sổ duyệt"
              : xem === "duyet"
                ? daDuyet.length
                  ? daDuyet.length + " mẫu đã duyệt"
                  : "Chưa có mẫu nào được duyệt"
                : tuChoi.length
                  ? tuChoi.length + " lần bị từ chối"
                  : "Chưa có lần nào bị từ chối"

  return (
    <section className="yTuong mauThat" aria-label="Mẫu thật">
      <p className="luuY">
        <Info aria-hidden="true" />
        {xem === "app"
          ? "Chỉ lưu link và ghi chú để học bố cục. Không chép ảnh, logo. Mã chỉ lấy ở mẫu ghi Dùng lại mã được và phải giữ dòng ghi công."
          : "Màn của phần mềm và web đang chạy, để học cách làm. Không chép giao diện, chữ hay ảnh."}
      </p>
      <div className="locYTuong locMau">
        <label className="search">
          <Search />
          <input
            type="search"
            aria-label="Tìm theo việc"
            placeholder="Tiếp nhận xe, tra số seri…"
            value={cau}
            onChange={(e) => tim(e.target.value)}
          />
        </label>
        <Chon ten="Dự án" tatCa="Mọi dự án" gt={duAn} dat={chonDuAn} ds={DU_AN.map((d) => [d.id, d.ten])} />
        <Chon ten="Nghiệp vụ" tatCa="Mọi nghiệp vụ" gt={viec} dat={chonViec} ds={NGHIEP_VU.map((v) => [v.id, v.ten])} />
        <Chon ten="Loại trang" tatCa="Mọi loại trang" gt={loaiTrang} dat={chonLoaiTrang} ds={LOAI_TRANG.map((l) => [l, l])} />
        <Chon ten="Thiết bị" tatCa="Mọi thiết bị" gt={thietBi} dat={chonThietBi} ds={Object.entries(THIET_BI)} />
        <Chon ten="Tái sử dụng" tatCa="Xem và dùng lại" gt={dungLai} dat={chonDungLai} ds={[["co", "Dùng lại mã được"], ["khong", "Chỉ xem cách làm"]]} />
      </div>
      <div className="nhanYTuong" role="group" aria-label="Phần">
        {TAB.map(([id, ten, n]) => (
          <button key={id} aria-pressed={xem === id} onClick={() => chonXem(id)}>
            {ten} {n !== undefined && <small>{n}</small>}
          </button>
        ))}
      </div>
      <div ref={dau} tabIndex={-1} className="dauYTuong">
        <span role="status">
          {nhanDem}
          {viecTim.length > 0 && xem !== "du-an" && xem !== "luong" && " · " + viecTim[0].ten}
        </span>
        {dangLoc && (
          <button
            onClick={() => {
              tim("")
              for (const dat of [chonDuAn, chonViec, chonLoaiTrang, chonThietBi, chonDungLai]) dat("")
            }}
          >
            <RotateCcw aria-hidden="true" />
            Xóa lọc
          </button>
        )}
      </div>

      {xem === "man" && (
        <>
          <div className="luoiYTuong">
            {man.map((m) => (
              <TheMau key={m.id} m={m} thu="that/" />
            ))}
          </div>
          {chiLink.length > 0 && (
            <div className="chiLink">
              <h2>Chưa có ảnh, chỉ lưu link</h2>
              <ul>
                {chiLink.map((l) => (
                  <li key={l.url}>
                    <a href={l.url} {...ra}>
                      <ExternalLink aria-hidden="true" />
                      {l.sanPham}
                    </a>
                    <span>{l.vi}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </>
      )}

      {xem === "app" && (
        <div className="luoiYTuong">
          {app.map((m) => (
            <TheMau key={m.id} m={m} thu="" />
          ))}
        </div>
      )}

      {xem === "du-an" && (
        <div className="luoiYTuong">
          {DU_AN.map((d) => {
            const cua = mau.filter((m) => m.duAn.includes(d.id))
            const dem = (ds?: { duAn: string[] }[]) =>
              ds ? ds.filter((m) => m.duAn.includes(d.id)).length : "?"
            return (
              <article key={d.id} data-du-an={d.id} className="hoSo">
                <h2>{d.ten}</h2>
                <dl>
                  <div>
                    <dt>Màn thật</dt>
                    <dd>{cua.length}</dd>
                  </div>
                  <div>
                    <dt>Đã duyệt</dt>
                    <dd>{dem(so?.daDuyet)}</dd>
                  </div>
                  <div>
                    <dt>Bị từ chối</dt>
                    <dd>{dem(so?.tuChoi)}</dd>
                  </div>
                </dl>
                <p>Sản phẩm: {[...new Set(cua.map((m) => m.sanPham))].join(", ")}</p>
                <p>Việc: {[...new Set(cua.flatMap((m) => m.nghiepVu))].map(tenViec).join(", ")}</p>
                <div>
                  <button onClick={() => moDuAn(d.id)}>Xem mẫu của {d.ten}</button>
                </div>
              </article>
            )
          })}
        </div>
      )}

      {xem === "luong" &&
        luong.map((l) => (
          <div key={l.id} className="luong" data-luong={l.id}>
            <h2>
              {l.ten} <small>{l.sanPham} · {l.duAn.map(tenDuAn).join(", ")}</small>
            </h2>
            <ol>
              {l.buoc.map(([ten, id, i]) => (
                <li key={ten as string}>
                  <AnhMau ten={mau.find((m) => m.id === id)!.anh[i as number]} thu="that/" mo={ten as string} />
                  <p>{ten}</p>
                </li>
              ))}
            </ol>
          </div>
        ))}

      {xem === "duyet" && (
        <>
          <div className="luoiYTuong">
            {daDuyet.map((m) => (
              <TheMau key={m.id} m={m} thu="" />
            ))}
          </div>
          {chua.length > 0 && (
            <div className="chuaDu">
              <h2>Chưa đủ bằng chứng, chưa tính là duyệt</h2>
              <div className="luoiYTuong">
                {chua.map((c) => (
                  <article key={c.id}>
                    {c.anh[0] && <AnhMau ten={c.anh[0]} thu="" mo={c.ten} />}
                    <h2>{c.ten}</h2>
                    <p>{c.vi}</p>
                  </article>
                ))}
              </div>
            </div>
          )}
        </>
      )}

      {xem === "tu-choi" && (
        <div className="luoiYTuong">
          {tuChoi.map((m) => (
            <article key={m.id} data-tu-choi={m.id}>
              <h2>{m.ten}</h2>
              <p className="nguonYTuong">
                {m.duAn.map(tenDuAn).join(", ")} · {m.loaiTrang}
              </p>
              <LoiNoi loi={m.loi} />
              <p className="khongLap">
                <Ban aria-hidden="true" />
                {m.khongLap}
              </p>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}

function Chon(p: { ten: string; tatCa: string; gt: string; dat: (s: string) => void; ds: [string, string][] }) {
  return (
    <select aria-label={p.ten} value={p.gt} onChange={(e) => p.dat(e.target.value)}>
      <option value="">{p.tatCa}</option>
      {p.ds.map(([id, ten]) => (
        <option key={id} value={id}>
          {ten}
        </option>
      ))}
    </select>
  )
}

function AnhMau({ ten, thu, mo }: { ten: string; thu: string; mo: string }) {
  const [hong, bao] = useState(false)
  if (hong) return <span className="anhMau trongAnh">Chưa có ảnh trên máy này</span>
  return (
    <a className="anhMau" href={ANH + thu + ten} {...ra} aria-label={"Xem ảnh lớn: " + mo}>
      <img src={ANH + thu + ten} alt={mo} loading="lazy" decoding="async" onError={() => bao(true)} />
    </a>
  )
}

function LoiNoi({ loi }: { loi: Loi[] }) {
  return loi.map((l) => (
    <blockquote key={l.cau}>
      “{l.cau}”
      <cite>
        {ngayVn(l.ngay)}, {l.nguon}
      </cite>
    </blockquote>
  ))
}

function TheMau({ m, thu }: { m: Mau & { loi?: Loi[] }; thu: string }) {
  return (
    <article data-mau={m.id}>
      {m.anh[0] && <AnhMau ten={m.anh[0]} thu={thu} mo={m.ten} />}
      {m.anh.length > 1 && (
        <p className="anhThem">
          {m.anh.slice(1).map((a, i) => (
            <a key={a} href={ANH + thu + a} {...ra}>
              Ảnh {i + 2}
            </a>
          ))}
        </p>
      )}
      <h2>{m.ten}</h2>
      <p className="nguonYTuong">
        <span data-code={!!m.loi || m.taiSuDung || undefined}>
          {m.loi ? "Đã duyệt" : m.taiSuDung ? "Dùng lại mã được" : "Chỉ xem cách làm"}
        </span>
        {m.sanPham} · {m.loaiTrang} · {m.thietBi.map((t) => THIET_BI[t]).join(", ")}
      </p>
      {m.loi && <LoiNoi loi={m.loi} />}
      <p className="hop">
        <Check aria-hidden="true" />
        {m.lyDoHop}
      </p>
      <p>{m.chucNang}</p>
      <p className="khongLap">
        <Ban aria-hidden="true" />
        {m.canTranh}
      </p>
      <p className="nguonYTuong">
        Mục tiêu: {m.mucTieu}
        <br />
        Dự án: {m.duAn.map(tenDuAn).join(", ")}
        <br />
        Việc: {m.nghiepVu.map(tenViec).join(", ")}
        <br />
        {m.giayPhep}. Kiểm {ngayVn(m.ngayKiem)}.
      </p>
      {m.url && (
        <div>
          <a href={m.url} {...ra}>
            <ExternalLink aria-hidden="true" />
            Mở trang gốc
          </a>
        </div>
      )}
    </article>
  )
}
