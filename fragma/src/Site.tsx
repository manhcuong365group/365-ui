import { useRef, type ReactNode } from "react"
import { ArrowUp, ArrowUpRight, ArrowLeft, Bookmark, CodeXml, Expand, Sparkles } from "lucide-react"
import { parts, pieces, themes, kinds, type Piece, type Part } from "./catalog"
import license from "../LICENSE?raw"
import { version } from "../package.json"

export const ocean = "https://theoceandev.com/"
export const feedback = ocean + "feedback"
export const author = "https://github.com/minh-kendo25"
export const repo = author + "/Fragma-UI"
const offline = typeof location !== "undefined" && location.protocol === "file:"
export const home = offline ? "#library" : "/"
export const piecePath = (slug: string) => "/components/" + slug + "/"
export const pagePath = (name: string) => (offline ? "#" + name : "/" + name + "/")
export const pages = {
  about: ["About Fragma UI", "Về Fragma UI"],
  guide: ["Getting started", "Hướng dẫn"],
  changelog: ["Changelog", "Nhật ký cập nhật"],
  privacy: ["Privacy policy", "Chính sách bảo mật"],
  terms: ["Terms of use", "Điều khoản sử dụng"],
  license: ["MIT license", "Giấy phép MIT"],
}
export type PageName = keyof typeof pages
export function infoName(path: string): PageName | undefined {
  return (Object.keys(pages) as PageName[]).find((key) => pagePath(key) === path)
}

export function Footer({ vi, filter }: { vi: boolean; filter?: (part: Part) => void }) {
  const beam = useRef<SVGLinearGradientElement>(null)
  function moveBeam(position: number) {
    beam.current?.setAttribute("x1", String(position - 0.5))
    beam.current?.setAttribute("x2", String(position + 0.5))
  }
  const lang = vi ? "vi" : "en"
  const doc = (id: PageName) => <a href={pagePath(id)}>{pages[id][vi ? 1 : 0]}</a>
  return (
    <footer className="siteFoot">
      <div className="wrap">
        <div className="footColumns">
          <div className="footBrand">
            <a href={home}>
              <img src="/mark.svg" alt="" />
              Fragma UI
            </a>
            <p>
              {vi
                ? "Thử giao diện, chỉnh chuyển động và mang mã React về dự án của bạn."
                : "Try a component, tune its motion and bring the React code into your project."}
            </p>
            <a href={ocean}>
              The Ocean Dev <ArrowUpRight />
            </a>
          </div>
          <nav aria-label={vi ? "Thư viện" : "Library"}>
            <h2>{vi ? "Thư viện" : "Library"}</h2>
            {(Object.keys(parts) as Part[]).map((id) => (
              <a
                key={id}
                href={offline ? "#part-" + id : "/?part=" + id}
                onClick={(event) => {
                  if (!filter || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)
                    return
                  event.preventDefault()
                  filter(id)
                  window.scrollTo(0, 0)
                }}
              >
                {parts[id][lang]}
              </a>
            ))}
          </nav>
          <nav aria-label={vi ? "Dự án" : "Project"}>
            <h2>{vi ? "Dự án" : "Project"}</h2>
            {doc("about")}
            {doc("guide")}
            {doc("changelog")}
            <a href={offline ? "#christmas" : "/?theme=christmas"}>
              {vi ? "Bộ sưu tập Giáng sinh" : "Christmas collection"}
            </a>
            <a href={author}>
              {vi ? "GitHub tác giả" : "Author on GitHub"} <ArrowUpRight />
            </a>
          </nav>
          <nav aria-label={vi ? "Thông tin" : "Information"}>
            <h2>{vi ? "Thông tin" : "Information"}</h2>
            {doc("privacy")}
            {doc("terms")}
            {doc("license")}
            <a className="footContact" href={feedback}>
              {vi ? "Liên hệ" : "Contact"} <ArrowUpRight />
            </a>
          </nav>
        </div>
        <div
          className="footArt"
          aria-hidden="true"
          onPointerMove={(e) => {
            const rect = e.currentTarget.getBoundingClientRect()
            if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
              moveBeam((e.clientX - rect.left) / rect.width)
          }}
          onPointerLeave={() => moveBeam(0.5)}
        >
          <svg viewBox="0 0 1100 150" fill="currentColor">
            <defs>
              <linearGradient ref={beam} id="footGlow" x1="0" x2="1" y1="0" y2="0">
                <stop stopColor="var(--foot-dim)" />
                <stop offset=".34" stopColor="var(--foot-mid)" />
                <stop offset=".5" stopColor="var(--accent)" />
                <stop offset=".66" stopColor="var(--foot-mid)" />
                <stop offset="1" stopColor="var(--foot-dim)" />
              </linearGradient>
            </defs>
            <text
              x="550"
              textAnchor="middle"
              y="145"
              textLength="1098"
              lengthAdjust="spacingAndGlyphs"
              fill="url(#footGlow)"
            >
              FRAGMA UI
            </text>
          </svg>
        </div>
        <div className="footBase">
          <span>
            © 2026 Fragma UI <span>·</span> Pham Hoang Bao Minh
          </span>
          <button
            type="button"
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
                  ? "instant"
                  : "smooth",
              })
            }
          >
            {vi ? "Về đầu trang" : "Back to top"} <ArrowUp />
          </button>
        </div>
      </div>
    </footer>
  )
}

export function InfoPage({ name, vi }: { name: PageName; vi: boolean }) {
  const contact = (
    <a href={feedback}>{vi ? "Liên hệ qua The Ocean Dev" : "Contact The Ocean Dev"}</a>
  )
  const mit = <a href={pagePath("license")}>{vi ? "Giấy phép MIT" : "MIT license"}</a>
  const t = (en: string, vn: string) => (vi ? vn : en)
  const block = (title: string, body: ReactNode) => (
    <section>
      <h2>{title}</h2>
      <p>{body}</p>
    </section>
  )
  const updates = [
    [
      "16",
      "Snowfall",
      "Snowy backgrounds, navigation and headers",
      "Hình nền, thanh menu và đầu trang phủ tuyết",
      "MidnightExpress",
    ],
    [
      "15",
      "Christmas",
      "Interactive cards, lights and holiday gifts",
      "Thiệp, đèn và quà Giáng sinh tương tác",
      "SnowGlobe",
    ],
    [
      "14",
      "Spectrum",
      "Color filters and more button interactions",
      "Bộ lọc màu và hiệu ứng nút bấm",
      "CherryPop",
    ],
    ["13", "Find by function", "Browse UI parts by function", "Tìm mẫu theo chức năng", ""],
    [
      "12",
      "Kinetic",
      "Animated actions and transitions",
      "Nút tương tác và chuyển cảnh",
      "ReelRoll",
    ],
  ]
  const info = {
    about: (
      <>
        <p>
          {t(
            "Fragma UI is a collection of " +
              pieces.length +
              " interactive React examples for web, mobile and desktop. Try a piece in your browser, change its motion and take the code or an AI prompt into your project.",
            "Fragma UI gồm " +
              pieces.length +
              " mẫu React tương tác cho web, điện thoại và máy tính. Bạn có thể thử từng mẫu, chỉnh chuyển động và sao chép mã nguồn hoặc prompt AI cho dự án của mình.",
          )}
        </p>
        {block(
          t("Explore the library", "Khám phá thư viện"),
          <>
            {t(
              "Start with a UI part such as a header or menu, then filter by theme, device or color. ",
              "Chọn phần giao diện như đầu trang hoặc thanh menu, rồi lọc theo chủ đề, thiết bị hay màu sắc. ",
            )}
            <a href={pagePath("guide")}>{t("Read the guide", "Xem hướng dẫn")}</a>
          </>,
        )}
        {block(
          t("Creator and maintainer", "Tác giả và người duy trì"),
          <>
            Pham Hoang Bao Minh · <a href={author}>@minh-kendo25</a>
            <br />
            <a href={ocean}>The Ocean Dev</a> · {contact}
            <br />
            <a href="mailto:theocean2505@gmail.com">theocean2505@gmail.com</a>
          </>,
        )}
      </>
    ),
    guide: (
      <>
        {block(
          t("1. Find a component", "1. Tìm một mẫu"),
          t(
            "Search by name or choose a UI part, theme or platform. Use the bookmark to save a component in this browser.",
            "Tìm theo tên hoặc lọc theo phần giao diện, chủ đề hay nền tảng. Dùng biểu tượng đánh dấu để lưu mẫu trong trình duyệt này.",
          ),
        )}
        {block(
          t("2. Preview and adjust", "2. Xem thử và tinh chỉnh"),
          t(
            "Open a piece and switch between Mobile, Tablet and Desktop. If Playground is available, change a setting and compare the result with the default.",
            "Mở mẫu rồi chuyển giữa điện thoại, máy tính bảng và máy tính. Nếu có Playground, thử chỉnh một thông số và so sánh với bản mặc định.",
          ),
        )}
        {block(
          t("3. Use the result", "3. Dùng trong dự án"),
          t(
            "Copy or download the React tab as a .tsx file. Install lucide-react if the file imports it. Use the default export in your app and replace demo content and actions. The AI prompt tab lets you choose another stack.",
            "Sao chép hoặc tải mã React dưới dạng tệp .tsx. Cài lucide-react nếu mẫu có dùng thư viện này. Nhập component mặc định vào ứng dụng, thay dữ liệu và thao tác minh họa. Tab Prompt AI cho phép chọn công nghệ khác.",
          ),
        )}
        <p>
          {mit} · {contact}
        </p>
      </>
    ),
    changelog: (
      <>
        <p>
          {t("Recent highlights", "Các thay đổi gần đây")} · v{version}
        </p>
        {updates.map(([rc, title, en, vn, id]) => {
          const item = pieces.find((p) => p.id === id)
          return (
            <section key={rc}>
              <h2>
                RC{rc} · {title}
              </h2>
              <p>
                {t(en, vn)}.{" "}
                {item && (
                  <a href={offline ? "#piece-" + item.slug : piecePath(item.slug)}>{item.name} →</a>
                )}
              </p>
            </section>
          )
        })}
      </>
    ),
    privacy: (
      <>
        <p>
          {t(
            "This page explains how the Fragma UI gallery handles data when you browse, save and copy examples.",
            "Trang này giải thích cách thư viện Fragma UI xử lý dữ liệu khi bạn xem, lưu và sao chép mẫu.",
          )}
        </p>
        {block(
          t("On your device", "Trên thiết bị của bạn"),
          t(
            "Fragma UI stores your language, color mode and saved component IDs in this browser’s local storage. Remove a bookmark to unsave it, or clear site data in your browser to reset all three settings.",
            "Fragma UI lưu ngôn ngữ, chế độ sáng tối và mã định danh các mẫu đã lưu trong bộ nhớ cục bộ của trình duyệt. Bỏ đánh dấu để xóa một mẫu, hoặc xóa dữ liệu trang web trong trình duyệt để đặt lại cả ba tùy chọn.",
          ),
        )}
        {block(
          t("Demos and prompts", "Bản thử và prompt"),
          t(
            "Use fictional details in the examples. The gallery builds prompts in your browser. Copying a prompt places it on your clipboard. You choose whether to share it with an AI service.",
            "Hãy dùng dữ liệu giả khi thử mẫu. Thư viện tạo prompt trong trình duyệt. Nút sao chép đưa nội dung vào bộ nhớ tạm. Bạn quyết định có gửi nội dung đó cho dịch vụ AI hay không.",
          ),
        )}
        {block(
          t("Traffic analytics", "Thống kê lượt truy cập"),
          t(
            "On fragmaui.io.vn, Vercel Web Analytics measures visits and page views without cookies. Fragma UI removes URL query parameters and fragments from the page URLs it reports. Text entered in demos and generated prompts are not sent to Web Analytics.",
            "Trên fragmaui.io.vn, Vercel Web Analytics đo lượt truy cập và lượt xem trang mà không dùng cookie. Fragma UI bỏ tham số truy vấn và phần sau dấu # khỏi địa chỉ trang được gửi. Nội dung nhập trong bản thử và prompt đã tạo không được gửi đến Web Analytics.",
          ),
        )}
        {block(
          t("Hosting and external services", "Lưu trữ và dịch vụ bên ngoài"),
          t(
            "Vercel serves the site and receives request data such as your IP address and requested URL. The repository counter uses a server request to GitHub. Opening the author dialog loads an avatar from GitHub. Links to other sites, including the feedback form, follow those sites’ own policies.",
            "Vercel phân phối trang và nhận thông tin yêu cầu như địa chỉ IP và URL được truy cập. Máy chủ hỏi GitHub về số sao của dự án. Khi bạn mở hộp giới thiệu, trình duyệt tải ảnh tác giả từ GitHub. Các trang ngoài, gồm cả biểu mẫu góp ý, áp dụng chính sách riêng.",
          ),
        )}
        <p>{contact}</p>
      </>
    ),
    terms: (
      <>
        {block(
          t("Using the examples", "Sử dụng mẫu"),
          <>
            {t(
              "Original Fragma UI code is available under the ",
              "Mã gốc do Fragma UI viết được phát hành theo ",
            )}
            {mit}.{" "}
            {t(
              "Keep the copyright and permission notice with copies or substantial portions of the software.",
              "Giữ thông báo bản quyền và cấp phép trong bản sao hoặc phần đáng kể của phần mềm.",
            )}
          </>,
        )}
        {block(
          t("Before shipping", "Trước khi triển khai"),
          t(
            "The gallery provides interface demos. Connect your own services for sign-in, OTP, payments and email. Review copied code and AI output, replace demo assets and test accessibility and security in your project.",
            "Thư viện cung cấp giao diện minh họa. Bạn cần kết nối dịch vụ riêng cho đăng nhập, OTP, thanh toán và gửi thư. Hãy kiểm tra mã và kết quả do AI tạo, thay tài nguyên minh họa và thử khả năng tiếp cận, bảo mật trong dự án của bạn.",
          ),
        )}
        {block(
          t("Other materials", "Tài nguyên khác"),
          t(
            "Photos, fonts and third-party libraries keep their own licenses. Check those terms before reuse.",
            "Ảnh, phông chữ và thư viện bên thứ ba có giấy phép riêng. Kiểm tra các điều khoản đó trước khi sử dụng lại.",
          ),
        )}
        <p>{contact}</p>
      </>
    ),
    license: (
      <>
        <p>
          {t(
            "This license covers original Fragma UI code. Photos, fonts and dependencies retain their own licenses.",
            "Giấy phép này áp dụng cho mã gốc do Fragma UI viết. Ảnh, phông chữ và các thư viện phụ thuộc có giấy phép riêng.",
          )}
        </p>
        <pre className="mitText">{license}</pre>
        {!offline && (
          <a href="/NOTICE.txt">{t("Third-party notices", "Thông báo về tài nguyên bên thứ ba")}</a>
        )}
      </>
    ),
  }
  return (
    <main className="readingPage wrap">
      <a className="backHome" href={home}>
        <ArrowLeft /> Fragma UI
      </a>
      <h1>{pages[name][vi ? 1 : 0]}</h1>
      {info[name]}
    </main>
  )
}

export function PiecePage({
  piece,
  vi,
  preview,
  open,
  saved,
  toggle,
}: {
  piece: Piece
  vi: boolean
  preview?: ReactNode
  open?: (tab: number) => void
  saved?: boolean
  toggle?: () => void
}) {
  const lang = vi ? "vi" : "en"
  const related = pieces.filter((p) => p.kind === piece.kind && p.id !== piece.id).slice(0, 3)
  return (
    <main className="wrap piecePage">
      <a className="backHome" href={home}>
        <ArrowLeft /> {vi ? "Thư viện" : "Library"}
      </a>
      <div className="pieceLead">
        <div>
          <span className="pieceKind">
            {parts[piece.part][lang]} / {kinds[piece.kind][lang]}
          </span>
          <h1>{piece.name}</h1>
          <p>{vi ? piece.vi : piece.behavior}</p>
        </div>
        {open && (
          <div className="pieceTools">
            <button onClick={() => open(0)}>
              <Expand /> {vi ? "Xem thử" : "Preview"}
            </button>
            <button onClick={() => open(1)}>
              <CodeXml />
              React
            </button>
            <button onClick={() => open(2)}>
              <Sparkles />
              {vi ? "Prompt AI" : "AI prompt"}
            </button>
            <button onClick={toggle} aria-label={vi ? "Lưu mẫu" : "Bookmark"} aria-pressed={saved}>
              <Bookmark fill={saved ? "currentColor" : "none"} />
            </button>
          </div>
        )}
      </div>
      {preview && <div className="pieceStage">{preview}</div>}
      <div className="pieceFacts">
        <p>
          {piece.devices.join(" · ")} &nbsp; / &nbsp; {piece.size}
        </p>
        <p>{piece.themes.map((t) => themes[t][lang]).join(" · ")}</p>
      </div>
      {related.length > 0 && (
        <div className="morePieces">
          <h2>{vi ? "Mẫu liên quan" : "Related components"}</h2>
          {related.map((p) => (
            <a key={p.id} href={piecePath(p.slug)}>
              {p.name} <ArrowUpRight />
            </a>
          ))}
        </div>
      )}
    </main>
  )
}
