import { useState, useEffect, useRef, lazy, Suspense } from "react"
import { createRoot } from "react-dom/client"
import {
  Flower2,
  TreePine,
  Bookmark,
  LayoutGrid,
  Moon,
  Sun,
  Search,
  X,
  CodeXml,
  Languages,
  Expand,
  ArrowLeft,
  MonitorSmartphone,
  PanelTop,
  PanelsTopLeft,
  PanelBottom,
  Menu,
  SlidersHorizontal,
  Image as Landscape,
  Check,
  Layers,
  Eclipse,
  Sparkles,
  Square,
  Newspaper,
  Radio,
  Smile,
  Leaf,
  ChevronDown,
  RotateCcw,
  Store,
  Building2,
  Lightbulb,
  ScanSearch,
} from "lucide-react"
import "@fontsource-variable/fraunces"
import "@fontsource-variable/inter"
import "@fontsource-variable/jetbrains-mono"
import {
  parts,
  themes,
  kinds,
  features,
  type Feature,
  type Part,
  colors,
  type Color,
  type Theme,
  type Kind,
  pieces,
  loadPiece,
  type LoadedPiece,
  type Piece,
} from "./catalog"
import { ProjectLinks } from "./ProjectLinks"
import Detail from "./Detail"
import { Stage } from "./Stage"
import "./style.css"
import "./studio.css"
import { Footer, InfoPage, PiecePage, infoName, home, piecePath } from "./Site"
import "./site.css"
import "./365/365.css"
import { ChonMau } from "./365/Khung"
import { coBanWeb } from "./365/web"
import type { DungCho } from "./365/mau"
import { TenGoi, TuDien } from "./365/TenGoi"
import { hieuCau } from "../../nguon-ui/ten-goi.mjs"
import { BO, HopNguon, LuoiNguon, maMuc, useNguon, type Muc } from "./365/Nguon"

// Danh sách ý tưởng và mẫu thật chỉ tải khi mở mục đó.
const MucYTuong = lazy(() => import("./365/YTuong"))
const MucMauThat = lazy(() => import("./365/MauThat"))
type MucRieng = "" | "y-tuong" | "mau-that"

const offline = location.protocol === "file:"
const normalizedPath = location.pathname.endsWith("/") ? location.pathname : location.pathname + "/"
const direct = offline ? undefined : pieces.find((p) => piecePath(p.slug) === normalizedPath)
const route = () => (offline ? location.hash : normalizedPath)
function initialPart() {
  const key = offline ? location.hash.slice(6) : new URL(location.href).searchParams.get("part")
  return partIds.find((id) => id === key) ?? ""
}

function useStored<T>(key: string, initial: T) {
  const [value, set] = useState<T>(() => {
    try {
      return JSON.parse(localStorage.getItem(key) ?? "null") ?? initial
    } catch {
      return initial
    }
  })
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      /* In private mode the current session still works. */
    }
  }, [key, value])
  return [value, set] as const
}

type Language = "en" | "vi"
const icons = {
  header: PanelTop,
  content: PanelsTopLeft,
  footer: PanelBottom,
  menu: Menu,
  access: SlidersHorizontal,
  background: Landscape,
}
const partIds = Object.keys(parts) as Part[]
const themeIcons = {
  tet: Flower2,
  christmas: TreePine,
  glass: Layers,
  cosmos: Eclipse,
  light: Sparkles,
  minimal: Square,
  editorial: Newspaper,
  retro: Radio,
  playful: Smile,
  nature: Leaf,
}
const colorIds = Object.keys(colors) as Color[]
const themeIds = Object.keys(themes) as Theme[]
const featureIds = Object.keys(features) as Feature[]
const kindIds = Object.keys(kinds) as Kind[]
const normalize = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").replaceAll("đ", "d")
const keywords = new Map(
  pieces.map((p) => [
    p.id,
    normalize(
      [
        p.name,
        p.id,
        p.behavior,
        p.vi,
        ...p.devices,
        parts[p.part].en,
        parts[p.part].vi,
        p.kind === "account" ? "account tài khoản" : kinds[p.kind].en + " " + kinds[p.kind].vi,
        ...p.features.flatMap((id) => [features[id].en, features[id].vi]),
        ...p.themes.flatMap((t) => [themes[t].en, themes[t].vi]),
        p.edition === 16 ? "snow tuyết snowfall rc16" : "",
        p.themes.includes("christmas") ? "noel xmas holiday mùa đông" : "",
        p.edition === 14 ? "spectrum rc14" : "",
        p.edition === 12 ? "kinetic rc12 vfx animation transition hiệu ứng chuyển cảnh" : "",
        p.edition === 11 || p.id === "CipherOtp" ? "keylight rc11" : "",
        p.edition === 9
          ? "stellar rc9"
          : p.edition === 7
            ? "reworked thiết kế lại rc7"
            : p.edition === 6
              ? "rc6"
              : "",
        p.part === "menu" ? "navigation điều hướng" : "",
        p.kind === "button"
          ? "button butom nút bấm"
          : p.kind === "dock"
            ? "bottom nav thanh dưới"
            : "",
        p.part === "access" ? "controls điều khiển phụ kiện" : "",
        p.themes.includes("glass") ? "liquid soft chất lỏng" : "",
        p.part === "background" ? "motion vfx chuyển động nền" : "",
        p.webgl ? "webgl" : "",
        p.nguon,
        p.tuKhoa ?? "",
        p.cssOnly ? "css only" : "",
      ].join(" "),
    ),
  ]),
)
// Ngoài bốn mục dưới, Nguồn còn là mã của một bộ mở (flowbite, hyperui…).
const NGUON = ["365", "365-moi", "fragma", "de-xuat"]
type Selection = { piece: Piece; tab: number }
function currentSelection(): Selection | null {
  const slug =
    offline && location.hash.startsWith("#piece-")
      ? location.hash.slice(7)
      : new URL(location.href).searchParams.get("piece")
  const piece = pieces.find((item) => item.slug === slug)
  return piece ? { piece, tab: history.state?.fragmaTab === 1 ? 1 : 0 } : null
}

function Inspector({
  piece,
  ...props
}: Omit<Parameters<typeof Detail>[0], "piece"> & { piece: Piece }) {
  const [loaded, setLoaded] = useState<LoadedPiece>()
  const [failed, fail] = useState(false)
  const [attempt, retry] = useState(0)
  const vi = props.lang === "vi"
  const pending = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    let active = true
    const opener = document.activeElement
    const show = window.setTimeout(() => pending.current?.showModal(), 180)
    loadPiece(piece).then(
      (value) => {
        if (active) {
          clearTimeout(show)
          pending.current?.close()
          setLoaded(value)
        }
      },
      () => {
        if (active) fail(true)
      },
    )
    return () => {
      active = false
      clearTimeout(show)
      if (opener instanceof HTMLElement && opener.isConnected) opener.focus({ preventScroll: true })
    }
  }, [piece, attempt])
  if (loaded) {
    // Export the same initial state as the Logout preview, including prompt references.
    const preview = props.startSignedIn
      ? {
          ...loaded,
          source: loaded.source.replace("startSignedIn = false", "startSignedIn = true"),
          behavior:
            "Start signed in to a local demo. Sign out to return to the entry screen. " +
            loaded.behavior,
          vi: "Mở sẵn phiên mô phỏng. Đăng xuất để trở về màn hình ban đầu. " + loaded.vi,
        }
      : loaded
    return <Detail piece={preview} {...props} />
  }
  return (
    <dialog ref={pending} className="pending" onCancel={props.close} aria-label={piece.name}>
      <span role="status">
        {failed
          ? vi
            ? "Không tải được mã nguồn"
            : "Could not load source"
          : vi
            ? "Đang tải…"
            : "Loading…"}
      </span>
      {failed && (
        <button
          onClick={() => {
            fail(false)
            retry(attempt + 1)
          }}
        >
          {vi ? "Thử lại" : "Retry"}
        </button>
      )}
      <button aria-label={vi ? "Đóng" : "Close"} onClick={props.close}>
        <X />
      </button>
    </dialog>
  )
}
const SO_THAM_CHIEU = BO.reduce((s, b) => s + b.so, 0)
const thuocNguon = (p: Piece, nguon: string) =>
  !nguon || (nguon === "de-xuat" ? p.deXuat : nguon === "365-moi" ? p.lo : p.nguon === nguon)
// Mẫu 365 đứng trước: cả trang, bản mới, rồi phần còn lại. Mẫu Fragma trộn như bản gốc nhưng cùng một thứ tự ở mọi lần tải.
function mixGallery() {
  const remaining = pieces.filter((p) => p.nguon !== "365")
  let hat = 365
  for (let i = remaining.length - 1; i > 0; i--) {
    hat = (hat * 16807) % 2147483647
    const j = hat % (i + 1)
    ;[remaining[i], remaining[j]] = [remaining[j], remaining[i]]
  }

  const mixed: Piece[] = []
  while (remaining.length) {
    const recent = mixed.slice(-2)
    const differentTheme = (piece: Piece) =>
      (mixed.length >= 3 || !piece.themes.includes("christmas")) &&
      recent.every((other) => other.themes[0] !== piece.themes[0])
    // Prefer a different UI section too, while there are enough choices.
    let index = remaining.findIndex(
      (piece) => differentTheme(piece) && recent.every((other) => other.part !== piece.part),
    )
    if (index < 0) index = remaining.findIndex(differentTheme)
    mixed.push(remaining.splice(Math.max(0, index), 1)[0])
  }
  return [...pieces365, ...mixed]
}
// Mẫu 365 luôn đứng trước: bộ Tết, mẫu làm lại gần nhất, cả trang rồi tới bản mới.
const hang = (p: Piece) =>
  p.themes.includes("tet") ? 4 : p.lo === 4 ? 3 : p.trang ? 2 : p.lo ? 1 : 0
const pieces365 = pieces.filter((p) => p.nguon === "365").sort((a, b) => hang(b) - hang(a))
const theoThuTu = [...pieces365, ...pieces.filter((p) => p.nguon !== "365")]
// Hai lối vào lớn ở đầu trang.
const LOI_VAO = [
  ["web", Store, "Web bán hàng", "Shop sites"],
  ["noi-bo", Building2, "Hệ thống nội bộ", "Internal systems"],
] as const

function App() {
  const [discovery] = useState(mixGallery)
  const [lang, localize] = useStored<Language>("fragma.lang", "vi")
  const [light, theme] = useStored("fragma.light", false)
  const [saved, save] = useStored<string[]>("fragma.saved", [])
  const [info, setInfo] = useState(() => infoName(route()))
  const [onlySaved, filterSaved] = useState(
    () => !offline && new URL(location.href).searchParams.has("saved"),
  )
  const [device, platform] = useState("")
  const [part, setPart] = useState<Part | "">(initialPart)
  const [kind, setKind] = useState<Kind | "">("")
  const [feature, setFeature] = useState<Feature | "">("")
  const [expanded, expand] = useState(false)
  const [color, setColor] = useState<Color | "">("")
  const [style, changeTheme] = useState<Theme | "">(() => {
    const initial = new URL(location.href).searchParams.get("theme")
    return themeIds.find((id) => id === initial) ?? ""
  })
  function setStyle(next: Theme | "") {
    changeTheme(next)
    if (location.protocol === "file:") return
    const url = new URL(location.href)
    if (next) url.searchParams.set("theme", next)
    else url.searchParams.delete("theme")
    history.replaceState(history.state, "", url)
  }
  const [nguon, chonNguon] = useState(() => {
    const dau = new URL(location.href).searchParams.get("nguon")
    return dau && (NGUON.includes(dau) || BO.some((b) => b.id === dau)) ? dau : ""
  })
  const [dungCho, chonDungCho] = useState<DungCho | "">(() => {
    const dau = new URL(location.href).searchParams.get("dungCho")
    return nguon.startsWith("365") && (dau === "web" || dau === "noi-bo") ? dau : ""
  })
  const [mucRieng, datMucRieng] = useState<MucRieng>(() => {
    const dau = new URL(location.href).searchParams.get("muc")
    return !import.meta.env.VITE_CHI_FRAGMA && (dau === "y-tuong" || dau === "mau-that") ? dau : ""
  })
  function moRieng(muc: MucRieng) {
    if (muc) browse(false)
    datMucRieng(muc)
    const url = new URL(location.href)
    if (muc) url.searchParams.set("muc", muc)
    else url.searchParams.delete("muc")
    history.replaceState(history.state, "", url)
  }
  const [moLoc, datMoLoc] = useState(false)
  function setNguon(next: string, cho: DungCho | "" = next.startsWith("365") ? dungCho : "") {
    chonNguon(next)
    chonDungCho(cho)
    const url = new URL(location.href)
    for (const [k, v] of [
      ["nguon", next],
      ["dungCho", cho],
    ])
      if (v) url.searchParams.set(k, v)
      else url.searchParams.delete(k)
    history.replaceState(history.state, "", url)
  }
  const [query, search] = useState("")
  const [technology, setTechnology] = useState("")
  const [detail, select] = useState(currentSelection)
  useEffect(() => {
    const sync = () => select(currentSelection())
    function changePage() {
      if (!offline) return
      setInfo(infoName(route()))
      browse(location.hash === "#saved")
      setPart(initialPart())
      if (location.hash === "#christmas") changeTheme("christmas")
      sync()
      window.scrollTo(0, 0)
    }
    window.addEventListener("hashchange", changePage)
    window.addEventListener("popstate", sync)
    return () => {
      window.removeEventListener("popstate", sync)
      window.removeEventListener("hashchange", changePage)
    }
  }, [])
  function open(next: Selection) {
    if (location.protocol !== "file:") {
      const url = new URL(location.href)
      url.searchParams.set("piece", next.piece.slug)
      history.pushState({ fragmaTab: next.tab }, "", url)
    }
    select(next)
  }
  function close() {
    if (history.state?.fragmaTab !== undefined) {
      history.back()
      return
    }
    if (location.protocol !== "file:") {
      const url = new URL(location.href)
      url.searchParams.delete("piece")
      history.replaceState(history.state, "", url)
    }
    if (offline && location.hash.startsWith("#piece-")) location.hash = "library"
    select(null)
  }
  const field = useRef<HTMLInputElement>(null)
  const vi = lang === "vi"
  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])
  useEffect(() => {
    function focus(e: KeyboardEvent) {
      if (
        detail ||
        document.querySelector(".projectInfo[open]") ||
        (e.target instanceof HTMLElement &&
          e.target.matches("input,textarea,select,[contenteditable]")) ||
        e.ctrlKey ||
        e.metaKey ||
        e.altKey
      )
        return
      if (e.key === "/") {
        e.preventDefault()
        field.current?.focus()
      }
    }
    window.addEventListener("keydown", focus)
    return () => window.removeEventListener("keydown", focus)
  }, [detail])
  function toggle(id: string) {
    save((ids) => (ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]))
  }
  function browse(bookmarks: boolean) {
    filterSaved(bookmarks)
    if (!offline) {
      const url = new URL(location.href)
      if (bookmarks) url.searchParams.set("saved", "1")
      else url.searchParams.delete("saved")
      history.replaceState(history.state, "", url)
    }
    resetFilters()
  }
  function choosePart(id: Part | "") {
    if (!offline) {
      const url = new URL(location.href)
      if (id) url.searchParams.set("part", id)
      else url.searchParams.delete("part")
      history.replaceState(history.state, "", url)
    }
    setPart(id)
    setKind("")
    setFeature("")
    expand(false)
  }
  function chooseKind(id: Kind | "") {
    setKind(id)
    if (id && feature && !pieces.some((p) => p.kind === id && p.features.includes(feature)))
      setFeature("")
    expand(false)
  }
  function resetFilters() {
    platform("")
    setTechnology("")
    choosePart("")
    setColor("")
    setStyle("")
    setNguon("")
    search("")
  }
  const normalized = normalize(query.trim())
  const buttonQuery = ["button", "buttons", "butom", "nut bam"].includes(normalized)
  const words = normalized.split(/\s+/)
  // Từ điển tên gọi: câu đúng một tên thì thêm mẫu 365 đã gắn và mẫu mang tên tiếng Anh đó.
  const hieu = hieuCau(import.meta.env.VITE_CHI_FRAGMA ? "" : query)
  const dungTen = (p: Piece) =>
    hieu.mau.includes(p.id) ||
    hieu.chac.some((e) => e.en.some((en) => normalize(p.name).includes(normalize(en))))
  const active = !!(part || style || color || device || technology || nguon || query)
  const soLoc = [part, kind, feature, style, color, device, technology, nguon].filter(
    Boolean,
  ).length
  const collection = active || onlySaved ? theoThuTu : discovery
  const candidates = collection.filter(
    (p) =>
      (!technology ||
        (technology === "webgl"
          ? p.webgl
          : technology === "css"
            ? p.cssOnly
            : technology === "react" || coBanWeb(p.id))) &&
      thuocNguon(p, nguon) &&
      (!dungCho || p.dungCho === dungCho) &&
      (!device || p.devices.includes(device)) &&
      (!onlySaved || saved.includes(p.id)) &&
      (!part || part === p.part) &&
      (!kind || kind === p.kind) &&
      (!color || p.palette[color]) &&
      (!style || p.themes.includes(style)) &&
      (buttonQuery
        ? p.kind === "button"
        : words.every((word) => keywords.get(p.id)!.includes(word)) || dungTen(p)),
  )
  // Exclude the current function from the counts so users can switch directly.
  const counts = new Map<Feature, number>()
  if (part)
    for (const p of candidates)
      for (const id of p.features) counts.set(id, (counts.get(id) ?? 0) + 1)
  const choices = part
    ? featureIds.filter(
        (id) =>
          features[id].part === part &&
          (!kind || pieces.some((p) => p.kind === kind && p.features.includes(id))),
      )
    : []
  const limit = 6
  const shownFeatures = choices.filter((id, i) => expanded || i < limit || id === feature)
  // Bộ mở: chọn riêng một bộ, hoặc đứng sau mẫu 365 và Fragma khi không lọc theo mục của Fragma.
  const boMo = BO.some((b) => b.id === nguon)
  const hienMo =
    !import.meta.env.VITE_CHI_FRAGMA &&
    !onlySaved &&
    (boMo || !(nguon || part || style || color || device || technology))
  const kho = useNguon(hienMo ? (boMo ? nguon : "") : null, query)
  const [mucMo, chonMuc] = useState<{ ma: string; tab: number } | null>(() => {
    const ma = new URL(location.href).searchParams.get("mau")
    return ma ? { ma, tab: 0 } : null
  })
  const dangMo = mucMo && kho.muc?.find((m) => maMuc(m) === mucMo.ma)
  function moMuc(m: Muc | null, tab = 0) {
    const url = new URL(location.href)
    if (m) url.searchParams.set("mau", maMuc(m))
    else url.searchParams.delete("mau")
    history.replaceState(history.state, "", url)
    chonMuc(m && { ma: maMuc(m), tab })
  }
  const theoTen = (p: Piece) => hieu.mau.indexOf(p.id) + 1 || 99
  if (hieu.mau.length) candidates.sort((a, b) => theoTen(a) - theoTen(b))
  const visible = feature ? candidates.filter((p) => p.features.includes(feature)) : candidates
  const startSignedIn = feature === "logout"
  const buttonScope = feature === "buttons" || kind === "button" || buttonQuery
  const allButtons = pieces.filter((p) => p.kind === "button").length
  function showAllButtons() {
    browse(false)
    choosePart("access")
    setFeature("buttons")
  }
  function goHome(savedOnly: boolean) {
    moRieng("")
    if (direct || info) {
      location.href = savedOnly ? (offline ? "#saved" : "/?saved=1") : home
    } else browse(savedOnly)
  }
  const savedLabel = vi ? "Đã lưu" : "Saved"
  /** Bộ Tết là của 365, Giáng sinh là của Fragma: nguồn đang chọn không có chủ đề đó thì bỏ lọc nguồn. */
  function chonChuDe(id: Theme) {
    if (!pieces.some((p) => p.themes.includes(id) && thuocNguon(p, nguon))) setNguon("")
    setStyle(id)
  }
  const loiVao = !import.meta.env.VITE_CHI_FRAGMA && !onlySaved && (
    <div className="loiVao">
      <button
        className="loiTet"
        aria-pressed={!mucRieng && style === "tet"}
        onClick={() => {
          moRieng("")
          if (style === "tet") setStyle("")
          else chonChuDe("tet")
        }}
      >
        <img src="/tet/de.svg" alt="" width={460} height={420} />
        <span>
          {vi ? "Tết Đinh Mùi" : "Lunar New Year"}
          <small>
            {pieces.filter((p) => p.themes.includes("tet")).length} {vi ? "mẫu Tết" : "pieces"}
          </small>
        </span>
      </button>
      {LOI_VAO.map(([id, Icon, ten, en]) => {
        const chon = !mucRieng && nguon === "365" && dungCho === id
        return (
          <button
            key={id}
            aria-pressed={chon}
            onClick={() => {
              moRieng("")
              if (chon) setNguon("")
              else setNguon("365", id)
            }}
          >
            <Icon aria-hidden="true" />
            <span>
              {vi ? ten : en}
              <small>
                {pieces.filter((p) => p.dungCho === id).length} {vi ? "mẫu 365" : "pieces"}
              </small>
            </span>
          </button>
        )
      })}
      <button
        aria-pressed={mucRieng === "mau-that"}
        onClick={() => moRieng(mucRieng === "mau-that" ? "" : "mau-that")}
      >
        <ScanSearch aria-hidden="true" />
        <span>
          {vi ? "Mẫu thật" : "Real screens"}
          <small>{vi ? "Tìm theo việc, đã duyệt" : "By task"}</small>
        </span>
      </button>
      <button
        aria-pressed={mucRieng === "y-tuong"}
        onClick={() => moRieng(mucRieng === "y-tuong" ? "" : "y-tuong")}
      >
        <Lightbulb aria-hidden="true" />
        <span>
          {vi ? "Ý tưởng" : "Ideas"}
          <small>{vi ? "Trang mẫu bên ngoài" : "Outside templates"}</small>
        </span>
      </button>
    </div>
  )
  return (
    <div className={"app" + (light ? " light" : "")}>
      <header className="bar">
        <div className="wrap">
          <button
            className="brand"
            aria-label="Thư viện giao diện 365"
            onClick={() => goHome(false)}
          >
            <img src="/mark.svg" alt="" />
            Thư viện <span>giao diện 365</span>
          </button>
          <nav>
            <button aria-pressed={!direct && !info && !onlySaved} onClick={() => goHome(false)}>
              <LayoutGrid />
              {vi ? "Khám phá" : "Explore"}
            </button>
            <button aria-pressed={onlySaved} onClick={() => goHome(!onlySaved)}>
              <Bookmark />
              {savedLabel}
              {saved.length > 0 && <small>{saved.length}</small>}
            </button>
          </nav>
          {!import.meta.env.VITE_CHI_FRAGMA && !info && !direct && <TuDien chon={search} />}
          <ProjectLinks vi={vi} />
          <button
            className="locale"
            aria-label={vi ? "English" : "Tiếng Việt"}
            onClick={() => localize(vi ? "en" : "vi")}
          >
            <Languages />
            {vi ? "VI" : "EN"}
          </button>
          <button
            className="icon theme"
            aria-label={light ? "Dark mode" : "Light mode"}
            onClick={() => theme(!light)}
          >
            {light ? <Moon /> : <Sun />}
          </button>
        </div>
      </header>
      {info ? (
        <InfoPage name={info} vi={vi} />
      ) : direct ? (
        <PiecePage
          piece={direct}
          vi={vi}
          preview={<Stage piece={direct} wide paused={!!detail} />}
          open={(tab) => open({ piece: direct, tab })}
          saved={saved.includes(direct.id)}
          toggle={() => toggle(direct.id)}
        />
      ) : mucRieng ? (
        <main className="wrap">
          <div className="intro">
            <h1>
              {mucRieng === "mau-that"
                ? vi
                  ? "Mẫu thật"
                  : "Real screens"
                : vi
                  ? "Ý tưởng"
                  : "Ideas"}
              <em>.</em>
            </h1>
          </div>
          {loiVao}
          <Suspense fallback={<p role="status">{vi ? "Đang tải…" : "Loading…"}</p>}>
            {mucRieng === "mau-that" ? <MucMauThat /> : <MucYTuong />}
          </Suspense>
        </main>
      ) : (
        <main
          className="wrap"
          data-loc={import.meta.env.VITE_CHI_FRAGMA ? undefined : moLoc ? "mo" : "dong"}
        >
          <div className="intro">
            <div>
              <h1>
                {onlySaved ? savedLabel : vi ? "Thư viện UI" : "Components"}
                <em>.</em>
              </h1>
              <p>
                {onlySaved ? (
                  vi ? (
                    "Các mẫu đã lưu trên trình duyệt này."
                  ) : (
                    "Your collection in this browser."
                  )
                ) : (
                  <>
                    <strong>{pieces.length}</strong>{" "}
                    {vi
                      ? "mẫu React tương tác, có sẵn mã nguồn và prompt AI."
                      : "interactive React components with code and AI prompts."}
                    {!import.meta.env.VITE_CHI_FRAGMA &&
                      (vi ? " Thêm " : " Plus ") +
                        SO_THAM_CHIEU.toLocaleString("vi-VN") +
                        (vi
                          ? " mẫu tham chiếu từ 10 bộ mở."
                          : " references from 10 open libraries.")}
                  </>
                )}
              </p>
            </div>
            <div className="find">
              <label className="search">
                <Search />
                <input
                  type="text"
                  ref={field}
                  value={query}
                  placeholder={vi ? "Tìm mẫu giao diện…" : "Search components…"}
                  onKeyDown={(e) => {
                    if (e.key === "Escape") search("")
                  }}
                  onChange={(e) => search(e.target.value)}
                />
                {query ? (
                  <button aria-label="Clear" onClick={() => search("")}>
                    <X />
                  </button>
                ) : (
                  <kbd>/</kbd>
                )}
              </label>
              <label
                className="platform technology"
                title={
                  vi
                    ? "Mẫu CSS chỉ dùng CSS cho hiệu ứng, mã xuất vẫn là React"
                    : "CSS effects use no JS handlers. Exports are React components."
                }
              >
                <CodeXml />
                <select
                  aria-label={vi ? "Công nghệ" : "Technology"}
                  value={technology}
                  onChange={(e) => setTechnology(e.target.value)}
                >
                  <option value="">{vi ? "Công nghệ" : "Technology"}</option>
                  {!import.meta.env.VITE_CHI_FRAGMA && (
                    <>
                      <option value="react">React, Next.js</option>
                      <option value="blade">Laravel Blade</option>
                      <option value="html">PHP, Twig, HTML</option>
                    </>
                  )}
                  <option value="webgl">WebGL</option>
                  <option value="css">{vi ? "Hiệu ứng CSS" : "CSS effects"}</option>
                </select>
              </label>
              <label className="platform">
                <MonitorSmartphone />
                <select
                  aria-label="Platform"
                  value={device}
                  onChange={(e) => platform(e.target.value)}
                >
                  <option value="">{vi ? "Mọi nền tảng" : "All platforms"}</option>
                  <option>Mobile</option>
                  <option>Desktop</option>
                  <option>Web</option>
                </select>
              </label>
            </div>
          </div>
          {loiVao}
          {!import.meta.env.VITE_CHI_FRAGMA && (
            <button
              className="nutLoc"
              aria-expanded={moLoc}
              aria-controls="bo-loc"
              onClick={() => datMoLoc(!moLoc)}
            >
              <SlidersHorizontal aria-hidden="true" />
              {vi ? "Bộ lọc" : "Filters"}
              {soLoc > 0 && <small>{soLoc}</small>}
              <ChevronDown aria-hidden="true" />
            </button>
          )}
          <div className="browsePanel" id="bo-loc" data-bo-mo={boMo || undefined}>
            {!import.meta.env.VITE_CHI_FRAGMA && (
              <div className="filterRow">
                <b id="nguonLabel">{vi ? "Nguồn" : "Source"}</b>
                <div
                  className="filters themeFilters nguon365"
                  role="group"
                  aria-labelledby="nguonLabel"
                >
                  {(
                    [
                      ["", vi ? "Tất cả" : "All"],
                      ["365", "365"],
                      ["365-moi", vi ? "365 bản mới" : "365 new"],
                      ["fragma", "Fragma"],
                      ["de-xuat", vi ? "Nên dùng cho 365" : "Picked for 365"],
                      ...BO.map((b) => [b.id, b.ten, b.so] as const),
                    ] as (readonly [string, string, number?])[]
                  ).map(([id, ten, so]) => (
                    <button
                      key={id}
                      aria-pressed={nguon === id}
                      onClick={() => setNguon(id === nguon ? "" : id)}
                    >
                      {ten}
                      <small>
                        {(
                          so ??
                          pieces.filter((p) => thuocNguon(p, id)).length + (id ? 0 : SO_THAM_CHIEU)
                        ).toLocaleString("vi-VN")}
                      </small>
                    </button>
                  ))}
                </div>
              </div>
            )}
            {nguon.startsWith("365") && (
              <div className="filterRow">
                <b id="dungChoLabel">{vi ? "Dùng cho" : "Used in"}</b>
                <div
                  className="filters themeFilters dungCho365"
                  role="group"
                  aria-labelledby="dungChoLabel"
                >
                  {(
                    [
                      ["", vi ? "Tất cả" : "All"],
                      ["noi-bo", vi ? "Nội bộ" : "Internal"],
                      ["web", vi ? "Web bán hàng" : "Shop sites"],
                    ] as const
                  ).map(([id, ten]) => (
                    <button
                      key={id}
                      aria-pressed={dungCho === id}
                      onClick={() => setNguon(nguon, id === dungCho ? "" : id)}
                    >
                      {ten}
                    </button>
                  ))}
                  {dungCho !== "web" && <ChonMau phamVi="noi-bo" vi={vi} />}
                  {dungCho !== "noi-bo" && <ChonMau phamVi="web" vi={vi} />}
                </div>
              </div>
            )}
            <div className="filterRow">
              <b id="partLabel">{vi ? "Phần giao diện" : "UI part"}</b>
              <div className="filters partFilters" role="group" aria-labelledby="partLabel">
                <button aria-pressed={!part} onClick={() => choosePart("")}>
                  <LayoutGrid />
                  {vi ? "Tất cả" : "All"}
                </button>
                {partIds.map((id) => {
                  const Icon = icons[id]
                  return (
                    <button
                      key={id}
                      aria-pressed={part === id}
                      onClick={() => choosePart(id === part ? "" : id)}
                    >
                      <Icon />
                      {parts[id][lang]}
                    </button>
                  )
                })}
              </div>
            </div>
            {part && !boMo && (
              <div className="filterRow featureRow">
                <b id="featureLabel">{vi ? "Chức năng" : "Function"}</b>
                <div className="filters featureFilters" role="group" aria-labelledby="featureLabel">
                  <button aria-pressed={!feature} onClick={() => setFeature("")}>
                    {vi ? "Tất cả" : "All"}
                  </button>
                  {shownFeatures.map((id) => {
                    const count = counts.get(id) ?? 0
                    return (
                      <button
                        key={id}
                        aria-pressed={feature === id}
                        aria-label={features[id][lang]}
                        disabled={count === 0 && feature !== id}
                        onClick={() => setFeature(feature === id ? "" : id)}
                      >
                        {features[id][lang]}
                        <span aria-hidden="true">{count}</span>
                      </button>
                    )
                  })}
                  {choices.length > limit && (
                    <button
                      className="moreFeatures"
                      aria-expanded={expanded}
                      onClick={() => expand(!expanded)}
                    >
                      {expanded ? (vi ? "Thu gọn" : "Less") : vi ? "Thêm" : "More"}
                      <ChevronDown aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>
            )}
            <div className="filterRow">
              <b id="themeLabel">{vi ? "Chủ đề" : "Theme"}</b>
              <div className="filters themeFilters" role="group" aria-labelledby="themeLabel">
                <button aria-pressed={!style} onClick={() => setStyle("")}>
                  {vi ? "Tất cả" : "All"}
                </button>
                {themeIds.map((id) => {
                  const Icon = themeIcons[id]
                  return (
                    <button
                      key={id}
                      data-holiday={id === "christmas" || id === "tet" ? "" : undefined}
                      aria-pressed={style === id}
                      onClick={() => (id === style ? setStyle("") : chonChuDe(id))}
                    >
                      <Icon aria-hidden="true" className="themeIcon14" />
                      {themes[id][lang]}
                    </button>
                  )
                })}
              </div>
            </div>
            <div className="filterRow paletteRow">
              <b id="paletteLabel">{vi ? "Màu sắc" : "Color"}</b>
              <div className="paletteFilters" role="group" aria-labelledby="paletteLabel">
                <button aria-pressed={!color} onClick={() => setColor("")}>
                  {vi ? "Tất cả" : "All"}
                </button>
                {colorIds.map((id) => (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={id === color}
                    aria-label={colors[id][lang]}
                    title={colors[id][lang]}
                    onClick={() => setColor(id === color ? "" : id)}
                  >
                    <i style={{ background: colors[id].hex }} />
                    {id === color && <Check aria-hidden="true" />}
                  </button>
                ))}
                {color && <span>{colors[color][lang]}</span>}
              </div>
            </div>
            {active && !boMo && (
              <div className="filterSummary">
                {part && (
                  <select
                    aria-label={vi ? "Loại thành phần" : "Component type"}
                    value={kind}
                    onChange={(e) => chooseKind(e.target.value as Kind | "")}
                  >
                    <option value="">{vi ? "Tất cả loại" : "All types"}</option>
                    {kindIds
                      .filter((k) => kinds[k].part === part)
                      .map((k) => (
                        <option value={k} key={k}>
                          {kinds[k][lang]}
                        </option>
                      ))}
                  </select>
                )}
                <span role="status">
                  {visible.length} {vi ? "mẫu" : visible.length === 1 ? "result" : "results"}
                </span>
                {buttonScope && visible.length < allButtons && (
                  <button className="clearExtras14" onClick={showAllButtons}>
                    {vi ? "Xem cả " + allButtons + " nút" : "Show all " + allButtons + " buttons"}
                  </button>
                )}
                <button onClick={resetFilters}>
                  <RotateCcw />
                  {vi ? "Xóa lọc" : "Reset filters"}
                </button>
              </div>
            )}
          </div>
          {!onlySaved && <TenGoi ten={hieu.ten} mo={(piece) => open({ piece, tab: 0 })} />}
          <div className="grid">
            {visible.map((piece) => {
              const marked = saved.includes(piece.id)
              const shell = piece.edition !== undefined || piece.background === "immersive"
              const enlarge = (
                <button
                  className={piece.edition !== undefined ? "icon previewAction" : "float expand"}
                  aria-label={"Preview " + piece.name}
                  onClick={() => open({ piece, tab: 0 })}
                >
                  <Expand />
                </button>
              )
              const bookmark = (
                <button
                  className={shell ? "icon mark" : "float mark"}
                  aria-label={(vi ? "Lưu " : "Save ") + piece.name}
                  aria-pressed={marked}
                  onClick={() => toggle(piece.id)}
                >
                  <Bookmark fill={marked ? "currentColor" : "none"} />
                </button>
              )
              return (
                <article key={piece.id} data-piece={piece.id}>
                  <div className="frame">
                    <Stage startSignedIn={startSignedIn} piece={piece} paused={!!detail} />
                    {!shell && bookmark}
                    {piece.edition === undefined && enlarge}
                  </div>
                  <div className="meta">
                    <div className="cardName">
                      <h2>
                        <a
                          className="title"
                          href={offline ? "#piece-" + piece.slug : piecePath(piece.slug)}
                          onClick={(event) => {
                            if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey)
                              return
                            event.preventDefault()
                            open({ piece, tab: 0 })
                          }}
                        >
                          {piece.name}
                        </a>
                      </h2>
                      <small>
                        {parts[piece.part][lang]}
                        <span className="swatches14">
                          {(Object.keys(piece.palette) as Color[]).map((id) => (
                            <i
                              key={id}
                              style={{ backgroundColor: piece.palette[id] }}
                              title={colors[id][lang] + " · " + piece.palette[id]}
                              aria-label={colors[id][lang]}
                              role="img"
                            />
                          ))}
                        </span>
                        {piece.nguon === "365"
                          ? piece.dungCho === "web"
                            ? vi
                              ? "365, web bán hàng"
                              : "365, shop sites"
                            : vi
                              ? "365, nội bộ"
                              : "365, internal"
                          : themes[style || piece.themes[0]][lang]}
                        {piece.deXuat && (
                          <span className="nen365">{vi ? "Nên dùng" : "Picked"}</span>
                        )}
                      </small>
                    </div>
                    {piece.edition !== undefined && enlarge}
                    {shell && bookmark}
                    <button
                      className="icon source"
                      aria-label={"Code " + piece.name}
                      onClick={() => open({ piece, tab: 1 })}
                    >
                      <CodeXml />
                    </button>
                  </div>
                </article>
              )
            })}
          </div>
          {hienMo && (boMo || kho.ds.length > 0) && (
            <LuoiNguon kho={kho} chon={boMo ? nguon : ""} mo={moMuc} />
          )}
          {!visible.length && !boMo && !kho.ds.length && (
            <section className="empty">
              <h2>
                {onlySaved && !saved.length
                  ? vi
                    ? "Chưa có mẫu đã lưu"
                    : "No saved components yet"
                  : vi
                    ? "Không tìm thấy mẫu phù hợp"
                    : "No matching components"}
              </h2>
              <button
                className="cta"
                onClick={() => (onlySaved && saved.length ? resetFilters() : browse(false))}
              >
                <ArrowLeft />
                {onlySaved && saved.length
                  ? vi
                    ? "Xem mẫu đã lưu"
                    : "View saved"
                  : vi
                    ? "Xem tất cả"
                    : "Browse all"}
              </button>
            </section>
          )}
        </main>
      )}
      <Footer
        vi={vi}
        filter={
          info || direct
            ? undefined
            : (id) => {
                browse(false)
                choosePart(id)
              }
        }
      />
      {dangMo && <HopNguon key={mucMo.ma} m={dangMo} tab={mucMo.tab} dong={() => moMuc(null)} />}
      {detail && (
        <Inspector
          key={detail.piece.id}
          piece={detail.piece}
          startSignedIn={startSignedIn}
          initial={detail.tab}
          lang={lang}
          close={close}
          saved={saved.includes(detail.piece.id)}
          toggle={() => toggle(detail.piece.id)}
        />
      )}
    </div>
  )
}
createRoot(document.getElementById("root")!).render(<App />)
