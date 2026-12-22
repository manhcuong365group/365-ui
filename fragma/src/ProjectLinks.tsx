import { useRef, useState, useEffect } from "react"
import { ArrowUpRight, CodeXml, Globe, BookOpen, Star, LockKeyhole, X } from "lucide-react"
import { pieces, parts, themes } from "./catalog"
import { author, repo, ocean } from "./Site"

export function ProjectLinks({ vi }: { vi: boolean }) {
  const [stars, setStars] = useState<number | null>(null)
  useEffect(() => {
    if (location.hostname !== "fragmaui.io.vn" && !location.hostname.endsWith(".vercel.app")) return
    const controller = new AbortController()
    fetch("/api/repository", {
      credentials: "omit",
      referrerPolicy: "no-referrer",
      signal: controller.signal,
    })
      .then(async (response) => {
        if (!response.ok) return
        const info = await response.json()
        if (Number.isSafeInteger(info.stars)) setStars(info.stars)
      })
      .catch(() => {}) // A private repository or unavailable API has no public count.
    return () => controller.abort()
  }, [])
  const panel = useRef<HTMLDialogElement>(null)
  const [portrait, setPortrait] = useState(location.protocol !== "file:")
  const [visible, show] = useState(false)
  useEffect(() => {
    if (visible) panel.current?.showModal()
  }, [visible])
  return (
    <div className="projectLinks">
      <button
        className="aboutLink"
        aria-haspopup="dialog"
        aria-label={vi ? "Giới thiệu" : "About"}
        onClick={() => show(true)}
      >
        <BookOpen aria-hidden="true" />
        <span>{vi ? "Giới thiệu" : "About"}</span>
      </button>
      <a
        className="repoLink"
        href={repo}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={
          stars !== null ? "GitHub" : vi ? "GitHub · Kho riêng tư" : "GitHub · Private repository"
        }
        title={
          stars !== null
            ? "Fragma UI"
            : vi
              ? "Repo riêng tư, cần quyền truy cập"
              : "Private repository · access required"
        }
      >
        GitHub{" "}
        {stars === null ? (
          <LockKeyhole aria-hidden="true" />
        ) : (
          <>
            <Star aria-hidden="true" />
            {stars}
          </>
        )}
      </a>
      {visible && (
        <dialog
          onClose={() => show(false)}
          ref={panel}
          className="projectInfo"
          aria-labelledby="projectHeading"
          onClick={(e) => {
            if (e.target === e.currentTarget) panel.current?.close()
          }}
        >
          <div className="aboutBody">
            <button
              type="button"
              className="icon closeAbout"
              aria-label={vi ? "Đóng" : "Close"}
              onClick={() => panel.current?.close()}
            >
              <X />
            </button>
            <section className="aboutCopy">
              <div className="aboutTitle">
                <img className="aboutLogo" src="/mark.svg" alt="" />
                <h2 id="projectHeading">{vi ? "Về Fragma UI" : "About Fragma UI"}</h2>
              </div>
              <p>
                {vi
                  ? "Fragma UI là thư viện các thành phần giao diện tương tác, từ thanh điều hướng đến những hiệu ứng phủ toàn màn hình."
                  : "Fragma UI is a library of interactive interface components, from navigation bars to full-screen effects."}
              </p>
              <p>
                {vi
                  ? "Xem thử trên từng thiết bị, chỉnh chuyển động rồi sao chép mã React hoặc prompt AI cho dự án của bạn."
                  : "Try each piece at different screen sizes, tune the motion and copy the React code or AI prompt for your project."}
              </p>
              <dl>
                {[
                  [pieces.length, vi ? "Mẫu React" : "Components"],
                  [Object.keys(parts).length, vi ? "Phần UI" : "UI parts"],
                  [Object.keys(themes).length, vi ? "Chủ đề" : "Themes"],
                ].map(([n, name]) => (
                  <div key={name}>
                    <dt>{name}</dt>
                    <dd>{n}</dd>
                  </div>
                ))}
              </dl>
              <a href={repo} target="_blank" rel="noopener noreferrer" className="repoNote">
                {stars !== null ? (
                  <>
                    <Star aria-hidden="true" />
                    Fragma-UI · {stars}
                  </>
                ) : (
                  <>
                    <LockKeyhole aria-hidden="true" />
                    {vi ? "Fragma-UI · Repo riêng tư" : "Fragma-UI · Private repository"}
                  </>
                )}
                <ArrowUpRight aria-hidden="true" />
              </a>
            </section>
            <section className="authorBox" aria-labelledby="authorName">
              <div className="authorArt" aria-hidden="true">
                <svg viewBox="0 0 380 145" preserveAspectRatio="none" fill="none">
                  {Array.from({ length: 50 }, (_, i) => (
                    <path
                      key={i}
                      d={`M-45 ${24 + i * 3.4} C90 ${-114 + i * 6} 206 ${294 - i * 5} 430 ${-32 + i * 2.2}`}
                    />
                  ))}
                </svg>
              </div>
              <div className="authorBio">
                <div className="avatar">
                  {portrait ? (
                    <img
                      src="https://avatars.githubusercontent.com/u/67198466?v=4&s=192"
                      referrerPolicy="no-referrer"
                      onError={() => setPortrait(false)}
                      alt=""
                    />
                  ) : (
                    "PM"
                  )}
                </div>
                <small>{vi ? "Tác giả và người duy trì" : "Creator & maintainer"}</small>
                <h3 id="authorName">Pham Hoang Bao Minh</h3>
                <a href={author} className="authorHandle" target="_blank" rel="noopener noreferrer">
                  @minh-kendo25
                </a>
                <div className="authorLinks">
                  <a href={ocean} target="_blank" rel="noopener noreferrer">
                    <Globe aria-hidden="true" /> The Ocean Dev <ArrowUpRight aria-hidden="true" />
                  </a>
                  <a href={author} target="_blank" rel="noopener noreferrer">
                    <CodeXml aria-hidden="true" /> {vi ? "Hồ sơ GitHub" : "GitHub profile"}{" "}
                    <ArrowUpRight aria-hidden="true" />
                  </a>
                </div>
              </div>
            </section>
          </div>
        </dialog>
      )}
    </div>
  )
}
