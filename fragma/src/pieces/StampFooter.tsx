import { useState } from "react"
import { Send, RotateCcw } from "lucide-react"

export default function StampFooter({
  onSubmit,
}: { onSubmit?: (email: string, weekly: boolean) => void } = {}) {
  const [weekly, choose] = useState(true),
    [signed, stamp] = useState(false)

  return (
    <div className="fg-stampfooter">
      <section>
        <footer>
          <small>FIELD NOTES / POST</small>
          <strong>Letters from Huế</strong>
          {signed ? (
            <div>
              <b>DEMO ✓</b>
              <span>Preview stamped</span>
              <button type="button" onClick={() => stamp(false)}>
                <RotateCcw />
                Edit
              </button>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault()
                onSubmit?.(String(new FormData(e.currentTarget).get("email")), weekly)
                stamp(true)
              }}
            >
              <button type="button" aria-pressed={weekly} onClick={() => choose(true)}>
                Weekly
              </button>
              <button type="button" aria-pressed={!weekly} onClick={() => choose(false)}>
                Monthly
              </button>
              <label>
                <input
                  aria-label="Newsletter email"
                  name="email"
                  type="email"
                  required
                  placeholder="name@example.com"
                />
                <button type="submit" aria-label="Stamp preview">
                  <Send />
                </button>
              </label>
            </form>
          )}
        </footer>
      </section>
      <style>{`
.fg-stampfooter {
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
  background: repeating-linear-gradient(120deg, #811b0c 0 12px, #a02712 12px 24px);
  color: #a43626;
  & section {
    background: #ffefd1;
    rotate: 3deg;
    padding: 1.4em;
    width: 23em;
    height: 15em;
    box-shadow: 0 0.7em 1.5em #3d050555;
    border: 0.22em dotted #be6336;
  }
  & small {
    letter-spacing: 0.22em;
  }
  & strong {
    display: block;
    font: italic 2.45em Georgia;
    letter-spacing: -0.068em;
    margin: 0.22em 0 0.5em;
  }
  & form {
    display: flex;
    flex-wrap: wrap;
    gap: 0.62em;
  }
  & button {
    padding: 0.56em 0.95em;
    border-radius: 3em;
    border: 1px solid;
    font-size: 0.9em;
  }
  & button[aria-pressed="true"],
  & label button {
    background: #a43626;
    color: #ffefd1;
  }
  & label,
  & footer > div {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    padding: 0.4em 0;
    border-bottom: 1px solid;
  }
  & b {
    position: absolute;
    top: 0;
    right: -1em;
    border: 0.2em double;
    border-radius: 50%;
    padding: 1.4em 0.5em;
    rotate: 19deg;
    animation: stampPost calc(0.43s / var(--fg-rate,1));
  }
  & input {
    flex: 1;
  }
}
@keyframes stampPost {
  from {
    scale: 3;
    opacity: 0;
  }
  75% {
    scale: 0.92;
  }
}
@media (prefers-reduced-motion: reduce) {
  .fg-stampfooter *,
  .fg-stampfooter *::before,
  .fg-stampfooter *::after {
    animation: none !important;
    transition: none !important;
    scroll-behavior: auto !important;
  }
}
`}</style>
    </div>
  )
}
