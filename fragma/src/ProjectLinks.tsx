import { useRef, useState, useEffect } from "react"
import { ArrowUpRight, CodeXml, Globe, BookOpen, X } from "lucide-react"
import { pieces, parts, themes } from "./catalog"
import { author, repo, ocean, pagePath, ten } from "./Site"

export function ProjectLinks({ vi }: { vi: boolean }) {
  const panel = useRef<HTMLDialogElement>(null)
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
                <h2 id="projectHeading">{ten}</h2>
              </div>
              <p>
                {vi
                  ? "Mẫu giao diện dùng chung của 365 Group: mẫu @365/ui đang chạy trên hệ thống nội bộ và web bán hàng, cùng toàn bộ mẫu của Fragma UI."
                  : "Shared interface examples for 365 Group: the @365/ui components used in our systems and shop sites, plus every Fragma UI example."}
              </p>
              <p>
                {vi
                  ? "Trang này dựng trên mã nguồn Fragma UI của Pham Hoang Bao Minh, dùng theo giấy phép MIT. "
                  : "This site is built on Fragma UI by Pham Hoang Bao Minh, used under the MIT license. "}
                <a href={pagePath("license")}>{vi ? "Xem giấy phép" : "Read the license"}</a>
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
                <CodeXml aria-hidden="true" />
                {vi ? "Mã nguồn Fragma UI" : "Fragma UI source"}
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
                <div className="avatar">PM</div>
                <small>{vi ? "Tác giả Fragma UI" : "Creator of Fragma UI"}</small>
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
