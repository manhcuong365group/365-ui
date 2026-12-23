import {
  Component,
  type CSSProperties,
  type ReactNode,
  Suspense,
  useState,
  useRef,
  useEffect,
} from "react"
import type { Piece } from "./catalog"
import { Khung } from "./365/Khung"
import { propsTrangThai, useMau, type TrangThai } from "./365/mau"
// A failed preview chunk should not unmount the rest of the gallery.
class PreviewBoundary extends Component<{ children: ReactNode }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    return this.state.failed ? (
      <button onClick={() => location.reload()}>
        {document.documentElement.lang === "vi" ? "Tải lại trang" : "Reload page"}
      </button>
    ) : (
      this.props.children
    )
  }
}

export function Stage({
  piece,
  startSignedIn = false,
  wide = false,
  paused = false,
  bend = 32,
  speed = 1,
  bounce = 0.82,
  intensity = 1,
  wordmark,
  trangThai,
}: {
  piece: Piece
  startSignedIn?: boolean
  wide?: boolean
  paused?: boolean
  bend?: number
  speed?: number
  bounce?: number
  intensity?: number
  wordmark?: string
  trangThai?: TrangThai
}) {
  const [ready, mount] = useState(wide || typeof IntersectionObserver === "undefined")
  const [event, report] = useState("")
  const canvas = useRef<HTMLDivElement>(null)
  const mau = useMau(piece.dungCho ?? "web")
  useEffect(() => {
    if (ready) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) mount(true)
      },
      { rootMargin: "320px" },
    )
    observer.observe(canvas.current!)
    return () => observer.disconnect()
  }, [ready])
  useEffect(() => {
    const node = canvas.current!
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect
      node.style.setProperty(
        "--scale",
        String(Math.min(wide ? 1.18 : 1, width / 350, height / 244)),
      )
    })
    observer.observe(node)
    return () => observer.disconnect()
  }, [wide])
  useEffect(() => {
    if (!event) return
    const timer = setTimeout(() => report(""), 1800)
    return () => clearTimeout(timer)
  }, [event])
  const props =
    piece.id === "SearchHeader" ? { onSearch: (q: string) => report("Search · " + q) } : {}
  const props365 = {
    ...(piece.dungCho === "web" && mau.hotline ? { dienThoai: mau.hotline, zalo: mau.zalo } : {}),
    ...(wide ? piece.rong : piece.the),
    ...(trangThai ? propsTrangThai(trangThai.props) : {}),
  }
  return (
    <div
      ref={canvas}
      className={"stage " + piece.background}
      data-trang={(!wide && piece.trang) || undefined}
      style={piece.dungCho ? (mau.vars as CSSProperties) : undefined}
      onClick={(e) => {
        const link = (e.target as Element).closest("a")
        if (link) {
          e.preventDefault()
          report(link.getAttribute("href") || "")
        }
      }}
    >
      <div className="demo" inert={!wide && !!piece.trang}>
        <PreviewBoundary>
          <Suspense
            fallback={
              import.meta.env.VITE_CHI_FRAGMA ? (
                <span aria-busy="true" />
              ) : (
                <span className="dangTai" role="status">
                  Đang tải
                </span>
              )
            }
          >
            {ready && piece.mau365 && <Khung m={piece.mau365} wide={wide} />}
            {ready && !piece.mau365 && (
              <piece.View
                key={String(startSignedIn)}
                startSignedIn={startSignedIn}
                {...props}
                {...props365}
                paused={paused}
                speed={speed}
                bend={bend}
                bounce={bounce}
                intensity={intensity}
                wordmark={wordmark}
              />
            )}
          </Suspense>
        </PreviewBoundary>
      </div>
      {event && <output>{event}</output>}
    </div>
  )
}
