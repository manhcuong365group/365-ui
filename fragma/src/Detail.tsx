import { useState, useEffect, useRef, type CSSProperties } from "react"
import {
  Bookmark,
  Link2,
  X,
  Eye,
  CodeXml,
  Sparkles,
  Copy,
  Check,
  Monitor,
  Smartphone,
  Tablet,
  RotateCcw,
  SlidersHorizontal,
  Download,
  ScanLine,
  Sun,
  Moon,
  Maximize2,
  Minimize2,
} from "lucide-react"
import { parts, kinds, themes, type LoadedPiece as Piece } from "./catalog"
import { piecePath } from "./Site"
import { Stage } from "./Stage"
import { ChonMau } from "./365/Khung"
import { banWeb, coBanWeb } from "./365/web"
import { doiMau, noiDung, useMau, type TrangThai } from "./365/mau"
import {
  platforms,
  options,
  defaults,
  controls,
  tuned,
  design,
  prompt,
  download,
  springCurve,
  type Settings,
} from "./design"

const sizes = { Desktop: 1024, Tablet: 768, Mobile: 360 }
type Device = keyof typeof sizes
function Viewport({
  piece,
  startSignedIn,
  paused = false,
  device,
  settings,
  trangThai,
}: {
  piece: Piece
  startSignedIn: boolean
  paused?: boolean
  device: Device
  settings: Settings
  trangThai?: TrangThai
}) {
  const frame = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const parent = frame.current!
    const resize = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect
      if (!width || !height) return
      const target = sizes[device]
      const scale = Math.min(1, width / target)
      parent.style.setProperty("--zoom", String(scale))
      parent.style.setProperty("--height", height / scale + "px")
    })
    resize.observe(parent)
    return () => resize.disconnect()
  }, [device])
  const vars = {
    "--fg-rate": settings.speed,
    "--fg-frost": settings.frost + "px",
    "--fg-accent": settings.accent || undefined,
    "--fg-curve": settings.spring ? springCurve(settings) : undefined,
  } as CSSProperties
  return (
    <div className={"viewport " + device.toLowerCase()} ref={frame} style={vars}>
      <div className="actual" style={{ width: sizes[device] }}>
        <Stage
          piece={piece}
          startSignedIn={startSignedIn}
          wide
          paused={paused}
          speed={settings.speed}
          bend={settings.bend}
          bounce={settings.bounce}
          intensity={settings.intensity}
          wordmark={settings.wordmark}
          trangThai={trangThai}
        />
      </div>
    </div>
  )
}

function Playground({
  piece,
  value,
  change,
  vi,
}: {
  piece: Piece
  value: Settings
  change: (v: Settings) => void
  vi: boolean
}) {
  const available = controls(piece)
  function slider(
    key: "speed" | "bounce" | "stiffness" | "damping" | "intensity" | "frost" | "bend",
    label: string,
    min: number,
    max: number,
    step: number,
  ) {
    return (
      <label>
        {label}
        <input
          aria-label={label}
          type="range"
          min={min}
          max={max}
          step={step}
          value={value[key]}
          onChange={(e) => change({ ...value, [key]: Number(e.target.value) })}
        />
        <b>
          {value[key]}
          {key === "speed" ? "×" : key === "frost" ? "px" : ""}
        </b>
      </label>
    )
  }
  return (
    <div className="adjust">
      {available.rate && slider("speed", vi ? "Tốc độ" : "Speed", 0.25, 2, 0.25)}
      {available.bend && slider("bend", vi ? "Khúc xạ" : "Refraction", 0, 60, 1)}
      {available.frost && slider("frost", vi ? "Độ mờ kính" : "Glass blur", 0, 40, 1)}
      {available.intensity && slider("intensity", vi ? "Độ nhạy" : "Pointer gain", 0, 1.5, 0.1)}
      {piece.id === "SignalFlag" && (
        <label>
          {vi ? "Chữ trên cờ" : "Flag text"}
          <input
            className="flagText"
            aria-label="Flag text"
            maxLength={14}
            value={value.wordmark}
            onChange={(e) => change({ ...value, wordmark: e.target.value })}
          />
        </label>
      )}
      {available.accent && (
        <label>
          {vi ? "Màu" : "Accent"}
          <input
            type="color"
            aria-label="Accent color"
            value={value.accent || available.accent}
            onChange={(e) => change({ ...value, accent: e.target.value })}
          />
          {value.accent || available.accent}
        </label>
      )}
      {available.bounce && slider("bounce", vi ? "Độ nảy" : "Bounce", 0.2, 1, 0.02)}
      {available.curve && (
        <label>
          <input
            type="checkbox"
            checked={value.spring}
            onChange={(e) => change({ ...value, spring: e.target.checked })}
          />
          Spring
        </label>
      )}
      {available.curve && value.spring && (
        <>
          {slider("stiffness", vi ? "Độ cứng" : "Stiffness", 100, 400, 5)}
          {slider("damping", vi ? "Giảm chấn" : "Damping", 9, 32, 1)}
        </>
      )}
      <button onClick={() => change(defaults)}>{vi ? "Mặc định" : "Defaults"}</button>
    </div>
  )
}

export default function Detail({
  piece: goc,
  lang,
  close,
  startSignedIn,
  initial,
  saved,
  toggle,
}: {
  piece: Piece
  lang: "vi" | "en"
  close: () => void
  startSignedIn: boolean
  initial: number
  saved: boolean
  toggle: () => void
}) {
  const m365 = goc.mau365
  const mau = useMau(goc.dungCho ?? "web")
  const piece = goc.dungCho && !m365 ? { ...goc, source: doiMau(goc.source, mau) } : goc
  const dialog = useRef<HTMLDialogElement>(null)
  const [tab, setTab] = useState(initial)
  const [device, view] = useState<Device>(piece.devices[0] === "Mobile" ? "Mobile" : "Desktop")
  const [reset, restart] = useState(0)
  const [trangThai, chonTrangThai] = useState(-1)
  const [light, theme] = useState(false)
  const [settings, adjust] = useState(defaults)
  const [play, configure] = useState(false)
  const [cinema, expand] = useState(false)
  const [stack, target] = useState(platforms[0])
  const [language, translate] = useState(lang)
  const [include, choose] = useState(options.map(() => true))
  const [copied, confirm] = useState("")
  const [reference, attach] = useState(false)
  const [short, compact] = useState(false)
  const code = useRef<HTMLPreElement>(null)
  const vi = lang === "vi"
  const [ban365, dat365] = useState<Awaited<ReturnType<typeof noiDung>>>()
  useEffect(() => {
    if (!m365) return
    let con = true
    dat365(undefined)
    noiDung(m365, mau).then((x) => con && dat365(x))
    return () => {
      con = false
    }
  }, [m365, mau])
  // Mẫu web 365 có thêm bản Laravel Blade và HTML.
  const coWeb = !!goc.dungCho && !m365 && coBanWeb(goc.id)
  const [web, datWeb] = useState<Awaited<ReturnType<typeof banWeb>>>()
  useEffect(() => {
    if (!coWeb) return
    let con = true
    banWeb(goc.id, mau).then((x) => con && datWeb(x))
    return () => {
      con = false
    }
  }, [coWeb, goc.id, mau])
  const link = location.protocol === "file:" ? "" : location.origin + piecePath(piece.slug)
  const linkLabel =
    copied === link ? (vi ? "Đã chép" : "Copied") : vi ? "Sao chép liên kết" : "Copy link"
  const tabs = [
    vi ? "Xem thử" : "Preview",
    "React",
    vi ? "Prompt AI" : "AI prompt",
    m365 ? "HTML/Blade" : vi ? "Thông số" : "Design spec",
    ...(coWeb ? ["Laravel Blade", "HTML, PHP"] : []),
  ]
  const specTab = !m365 && tab === 3
  const webTab = tab > 3
  const spec = design(piece, settings, vi)
  const recipe = design(piece, settings, language === "vi")
  const content = m365
    ? ban365
      ? [ban365.react, ban365.react, ban365.ai, ban365.html][tab]
      : vi
        ? "Đang tải…"
        : "Loading…"
    : webTab
      ? (web?.[tab === 4 ? "blade" : "html"] ?? (vi ? "Đang tải…" : "Loading…"))
      : specTab
        ? JSON.stringify(spec, null, 2)
        : tab === 1
          ? tuned(piece, settings)
          : tab === 2
            ? short
              ? JSON.stringify(recipe, null, 2)
              : prompt(piece, settings, language === "vi", stack, include, reference)
            : ""
  // Dòng giấy phép gập lại khi xem. Sao chép và tải về vẫn lấy nguyên `content`.
  const giayPhep = import.meta.env.VITE_CHI_FRAGMA
    ? undefined
    : content.match(/^\/\*\nMIT License[\s\S]*?\n\*\/\n/)?.[0]
  const suffix = webTab
    ? tab === 4
      ? ".blade.php"
      : ".html"
    : m365 && tab === 3
      ? ".html"
      : specTab || (tab === 2 && short)
        ? ".json"
        : tab === 1
          ? ".tsx"
          : ".txt"
  useEffect(() => {
    const element = dialog.current!
    element.showModal()
    return () => element.close()
  }, [])
  useEffect(() => {
    if (!copied) return
    const timer = setTimeout(() => confirm(""), 1600)
    return () => clearTimeout(timer)
  }, [copied])
  async function copy(value = content) {
    try {
      await navigator.clipboard.writeText(value)
      confirm(value)
    } catch {
      if (value === content && code.current) window.getSelection()?.selectAllChildren(code.current)
      window.prompt(vi ? "Sao chép thủ công" : "Copy manually", value)
    }
  }
  const hint = m365
    ? "@365/ui · " + mau.ten
    : specTab
      ? piece.size
      : tab === 1
        ? piece.id + ".tsx" + (piece.source.includes("lucide-react") ? " · npm i lucide-react" : "")
        : tab === 2
          ? short
            ? "JSON"
            : stack
          : ""
  const adjustable = Object.values(controls(piece)).some(Boolean)
  return (
    <dialog
      ref={dialog}
      className={cinema ? "cinema" : undefined}
      aria-label={piece.name}
      onCancel={(e) => {
        if (cinema) {
          e.preventDefault()
          expand(false)
        } else close()
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) close()
      }}
    >
      <section className="panel">
        <div className="line">
          <div className="identity">
            <h2>{piece.name}</h2>
            <div>
              {parts[piece.part][lang]} / {kinds[piece.kind][lang]} <span>·</span>{" "}
              {piece.themes.map((t) => themes[t][lang]).join(" · ")}
            </div>
          </div>
          {link && (
            <button
              className="icon"
              aria-label={linkLabel}
              title={linkLabel}
              onClick={() => copy(link)}
            >
              {copied === link ? <Check /> : <Link2 />}
            </button>
          )}
          <button
            className="icon"
            aria-label={vi ? "Lưu mẫu" : "Bookmark"}
            aria-pressed={saved}
            onClick={toggle}
          >
            <Bookmark fill={saved ? "currentColor" : "none"} />
          </button>
          <button className="icon" aria-label={vi ? "Đóng" : "Close"} onClick={close}>
            <X />
          </button>
        </div>
        <div className="tools">
          {tabs.map((label, i) => {
            const Icon = i === 3 ? ScanLine : ([Eye, CodeXml, Sparkles][i] ?? CodeXml)
            return (
              <button
                key={i}
                aria-pressed={tab === i}
                onClick={() => {
                  setTab(i)
                  confirm("")
                }}
              >
                <Icon />
                {label}
              </button>
            )
          })}
          {goc.dungCho && !m365 && !coWeb && (
            <small className="chiReact">{vi ? "Chỉ React" : "React only"}</small>
          )}
        </div>
        {tab === 0 ? (
          <div className="viewer">
            <div
              className="devices"
              data-caption={
                cinema &&
                (piece.edition === 9 ||
                  piece.edition === 11 ||
                  piece.edition === 12 ||
                  piece.edition === 14) &&
                piece.part !== "background"
                  ? piece.name
                  : undefined
              }
            >
              {(["Desktop", "Tablet", "Mobile"] as Device[]).map((key, i) => {
                const Icon = [Monitor, Tablet, Smartphone][i]
                return (
                  <button
                    className="icon"
                    key={key}
                    aria-label={key}
                    title={key}
                    aria-pressed={device === key}
                    onClick={() => view(key)}
                  >
                    <Icon />
                  </button>
                )
              })}
              <small>{sizes[device]}px</small>
              {piece.trangThai && (
                <label className="chonMau365">
                  <select
                    aria-label={vi ? "Trạng thái" : "State"}
                    value={trangThai}
                    onChange={(e) => chonTrangThai(Number(e.target.value))}
                  >
                    <option value={-1}>{vi ? "Bình thường" : "Default"}</option>
                    {piece.trangThai.map((t, i) => (
                      <option key={t.ten} value={i}>
                        {t.ten}
                      </option>
                    ))}
                  </select>
                </label>
              )}
              {piece.dungCho && <ChonMau phamVi={piece.dungCho} vi={vi} />}
              {piece.background === "immersive" && (
                <button
                  className="icon cinemaSwitch"
                  title={
                    cinema
                      ? vi
                        ? "Thoát toàn màn hình"
                        : "Exit cinema"
                      : vi
                        ? "Xem tràn màn hình"
                        : "Cinema view"
                  }
                  aria-label={cinema ? "Exit cinema" : "Cinema view"}
                  aria-pressed={cinema}
                  onClick={() => expand(!cinema)}
                >
                  {cinema ? <Minimize2 /> : <Maximize2 />}
                </button>
              )}
              <button
                className="icon"
                aria-label="Preview background"
                aria-pressed={light}
                onClick={() => theme(!light)}
              >
                {light ? <Moon /> : <Sun />}
              </button>
              <button
                className="icon"
                title="Replay"
                aria-label="Reset"
                onClick={() => restart(reset + 1)}
              >
                <RotateCcw />
              </button>
              {adjustable && (
                <button
                  className="tune"
                  aria-label="Playground"
                  aria-pressed={play}
                  onClick={() => configure(!play)}
                >
                  <SlidersHorizontal />
                  <span>Playground</span>
                </button>
              )}
            </div>
            {play && <Playground piece={piece} value={settings} change={adjust} vi={vi} />}
            <div className="mat" data-light={light}>
              <Viewport
                startSignedIn={startSignedIn}
                key={reset + "/" + trangThai}
                trangThai={piece.trangThai?.[trangThai]}
                piece={piece}
                settings={settings}
                device={device}
              />
            </div>
            <div className="usage">
              {spec.behavior}
              {piece.dungCho && (vi ? " Nguồn màu: " : " Color source: ") + mau.nguon}
            </div>
          </div>
        ) : (
          <>
            {tab === 2 && !m365 && (
              <div className="promptSetup">
                <select
                  aria-label="Framework"
                  disabled={short}
                  value={stack}
                  onChange={(e) => target(e.target.value)}
                >
                  {platforms.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
                <select
                  aria-label="Prompt language"
                  value={language}
                  onChange={(e) => translate(e.target.value as typeof lang)}
                >
                  <option value="en">English</option>
                  <option value="vi">Tiếng Việt</option>
                </select>
                <button onClick={() => compact(!short)} aria-pressed={short}>
                  {short ? (vi ? "Prompt đầy đủ" : "Full prompt") : vi ? "Spec gọn" : "Short spec"}
                </button>
                {!short && (
                  <div>
                    {options.map((labels, i) => (
                      <label key={i}>
                        <input
                          type="checkbox"
                          checked={include[i]}
                          onChange={() => choose(include.map((x, j) => (i === j ? !x : x)))}
                        />
                        {labels[vi ? 1 : 0]}
                      </label>
                    ))}
                    <label>
                      <input
                        type="checkbox"
                        checked={reference}
                        onChange={(e) => attach(e.target.checked)}
                      />
                      {vi ? "Kèm mã React tham chiếu" : "Include React reference"}
                    </label>
                  </div>
                )}
              </div>
            )}
            {specTab && (
              <div className="swatches">
                {spec.palette.map((color) => (
                  <i key={color} title={color} style={{ background: color }} />
                ))}
                <span>{spec.devices.join(" · ")}</span>
              </div>
            )}
            {webTab && web && (
              <div className="line hint tepWeb">
                <a href="/web/365-web.css" download>
                  365-web.css
                </a>
                <a href="/web/365-web.js" download>
                  365-web.js
                </a>
                <a href={web.trang} target="_blank" rel="noopener">
                  {vi ? "Mở trang HTML" : "Open the HTML page"}
                </a>
                {tab === 4 && (
                  <span>{vi ? "Đã thử trên Laravel 8 và 13" : "Tested on Laravel 8 and 13"}</span>
                )}
              </div>
            )}
            <div className="line hint">
              <span>{hint}</span>
              {piece.dungCho && <ChonMau phamVi={piece.dungCho} vi={vi} />}
              <button
                className="icon"
                aria-label={vi ? "Tải về" : "Download"}
                title={vi ? "Tải về" : "Download"}
                onClick={() => download(piece.id + suffix, content)}
              >
                <Download />
              </button>
              <button
                className="cta"
                disabled={(!!m365 && !ban365) || (webTab && !web)}
                onClick={() => copy()}
              >
                {copied === content ? <Check /> : <Copy />}
                {copied === content ? (vi ? "Đã chép" : "Copied") : vi ? "Sao chép" : "Copy"}
              </button>
            </div>
            {giayPhep && (
              <details className="giayPhep">
                <summary>
                  {vi ? "Giấy phép MIT, " : "MIT License, "}
                  {giayPhep.match(/^Copyright.*$/m)?.[0]}
                  <small>{vi ? "Có sẵn trong mã chép và tải về" : "Included when you copy"}</small>
                </summary>
                <div tabIndex={0}>{giayPhep}</div>
              </details>
            )}
            <pre tabIndex={0} ref={code}>
              {giayPhep ? content.slice(giayPhep.length) : content}
            </pre>
          </>
        )}
      </section>
    </dialog>
  )
}
