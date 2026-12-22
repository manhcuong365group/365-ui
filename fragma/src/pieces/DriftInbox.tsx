import { useState, useRef } from "react"
import { Archive, Undo2, Inbox } from "lucide-react"

export default function DriftInbox({
  onArchive,
  onRestore,
}: { onArchive?: (index: number) => void; onRestore?: (index: number) => void } = {}) {
  const [stack, save] = useState<number[]>([]),
    start = useRef(0)
  const mail = [
    ["Lin", "Brand direction", "08:25"],
    ["June", "Album artwork", "07:42"],
    ["Alex", "Print proofs", "07:30"],
  ]
  function archive(i: number) {
    if (stack.includes(i)) return
    save([...stack, i])
    onArchive?.(i)
  }

  return (
    <div className="fg-driftinbox">
      <section>
        <div>
          <strong>
            <Inbox /> Inbox · {3 - stack.length}
          </strong>
          {stack.length > 0 && (
            <button
              type="button"
              onClick={() => {
                onRestore?.(stack[stack.length - 1])
                save(stack.slice(0, -1))
              }}
            >
              <Undo2 />
              Undo
            </button>
          )}
        </div>
        {mail.map(
          ([name, title, time], i) =>
            !stack.includes(i) && (
              <div key={i} className="row">
                <div
                  onPointerDown={(e) => {
                    start.current = e.clientX
                    e.currentTarget.setPointerCapture(e.pointerId)
                  }}
                  onPointerMove={(e) => {
                    if (e.currentTarget.hasPointerCapture(e.pointerId))
                      e.currentTarget.style.translate =
                        Math.max(-120, Math.min(0, e.clientX - start.current)) + "px"
                  }}
                  onPointerCancel={(e) => (e.currentTarget.style.translate = "0")}
                  onPointerUp={(e) => {
                    e.currentTarget.style.translate = "0"
                    if (start.current - e.clientX > 54) archive(i)
                  }}
                >
                  <b style={{ background: ["#ffc0a6", "#abebff", "#d4ed99"][i] }}>{name[0]}</b>
                  <span>
                    {name}
                    <small>{title}</small>
                  </span>
                  <small>{time}</small>
                </div>
                <button type="button" aria-label={"Archive " + name} onClick={() => archive(i)}>
                  <Archive />
                </button>
              </div>
            ),
        )}
        {stack.length === 3 && <strong>All caught up</strong>}
      </section>
      <style>{`
.fg-driftinbox {
  position: relative;
  display: grid;
  place-items: center;
  isolation: isolate;
  overflow: hidden;
  container-type: size;
  width: 100%;
  height: 100%;
  min-height: 180px;
  color: #fff;
  font:
    500 14px/1.3 "Inter Variable",
    system-ui,
    sans-serif;
  & * {
    box-sizing: border-box;
  }
  & button,
  & input {
    font: inherit;
    color: inherit;
    border: none;
    background: none;
    padding: 0;
    min-width: 0;
  }
  & button {
    display: flex;
    justify-content: center;
    align-items: center;
    cursor: pointer;
    gap: 0.5em;
    transition:
      transform calc(0.28s / var(--fg-rate,1)),
      background-color 0.22s,
      color 0.22s;
  }
  & button:active {
    transform: scale(0.96);
  }
  & button:disabled {
    cursor: default;
    opacity: 0.48;
  }
  & :focus-visible {
    outline: 2px solid #438dff;
    outline-offset: 2px;
  }
  & svg.lucide {
    width: 1.35em;
    height: 1.35em;
    flex: none;
  }
  & > section {
    position: relative;
    font-size: clamp(9px, min(3.35cqw, 5cqh), 22px);
  }
  background: linear-gradient(135deg, #535b97, #8d83aa 45%, #ffaf9a);
  & section {
    width: 23em;
    height: 17em;
  }
  & section > div,
  & .row > div,
  & strong {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.7em;
  }
  & section > div:first-child {
    height: 3em;
  }
  & strong {
    font-size: 1.3em;
    letter-spacing: -0.04em;
  }
  & .row {
    background: #1717306e;
    border-radius: 1.4em;
    margin-top: 0.4em;
    box-shadow: inset 0 1px 1px #fff9;
    backdrop-filter: blur(var(--fg-frost,16px));
    overflow: hidden;
  }
  & .row > div {
    padding: 0.75em;
    user-select: none;
    touch-action: pan-y;
    transition: translate calc(0.18s / var(--fg-rate,1));
    flex: 1;
  }
  & b {
    display: grid;
    place-items: center;
    border-radius: 50%;
    width: 2.6em;
    height: 2.6em;
    color: #211e35;
  }
  & span {
    flex: 1;
  }
  & small {
    display: block;
    color: #fffefa;
  }
  & .row button {
    padding: 1em;
    background: #fff2;
  }
}

@media (prefers-reduced-motion: reduce) {
  .fg-driftinbox *,
  .fg-driftinbox *::before,
  .fg-driftinbox *::after {
    animation: none !important;
    transition: none !important;
    scroll-behavior: auto !important;
  }
}
`}</style>
    </div>
  )
}
