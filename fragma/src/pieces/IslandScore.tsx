import { useState } from "react"
import { ChevronDown, Flag } from "lucide-react"

export default function IslandScore() {
  const [min, scrub] = useState(68),
    [open, expand] = useState(true)
  const goals = [14, 32, 61, 84],
    a = Number(min >= 14) + Number(min >= 61),
    b = Number(min >= 32) + Number(min >= 84)

  return (
    <div className="fg-islandscore">
      <section>
        <button
          type="button"
          aria-label="Match timeline"
          aria-expanded={open}
          onClick={() => expand(!open)}
        >
          <i>NV</i> Nova{" "}
          <strong>
            {a} – {b}
          </strong>{" "}
          Atlas <i>AT</i>
          <ChevronDown />
        </button>
        {open && (
          <div>
            <span>
              {min === 90 ? "FT" : min + "′"} · {goals.filter((v) => v <= min).length} goals
            </span>
            <button type="button" onClick={() => scrub(min === 90 ? 0 : 90)}>
              <Flag />
              {min === 90 ? "Replay" : "Final"}
            </button>
            <input
              aria-label="Match minute"
              type="range"
              max="90"
              value={min}
              onChange={(e) => scrub(+e.target.value)}
            />
            <nav>
              {goals.map((t) => (
                <button
                  type="button"
                  key={t}
                  aria-label={"Goal " + t}
                  onClick={() => scrub(t)}
                  aria-pressed={t <= min}
                >
                  {t}′
                </button>
              ))}
            </nav>
          </div>
        )}
      </section>
      <style>{`
.fg-islandscore {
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
  background:
    radial-gradient(circle at center, transparent 24%, #fff5 24.2% 24.7%, transparent 25%),
    linear-gradient(90deg, transparent 49.7%, #fff4 50% 50.3%, transparent 50.3%),
    repeating-linear-gradient(90deg, #1c6949 0 10%, #185f41 10% 20%);
  & section {
    width: 24em;
    border-radius: 2.7em;
    background: #091419bd;
    box-shadow:
      inset 0 1px 1px #fff9,
      0 1em 2em #03281977;
    backdrop-filter: blur(var(--fg-frost,16px));
  }
  & section > button {
    width: 100%;
    padding: 1em;
    gap: 0.7em;
  }
  & i {
    background: #8dc9ff;
    color: #101416;
    padding: 0.55em;
    font-weight: 800;
    border-radius: 50%;
    font-size: 0.85em;
  }
  & i + i {
    background: #ffba5a;
  }
  & strong {
    font-size: 1.72em;
    margin: 0 0.14em;
  }
  & [aria-expanded="true"] svg {
    rotate: 180deg;
  }
  & section > div {
    padding: 1em 1.65em;
    display: grid;
    grid-template-columns: 1fr auto;
    gap: 1.15em;
    animation: scoreIn calc(0.33s / var(--fg-rate,1));
  }
  & input,
  & nav {
    grid-column: 1/-1;
    display: flex;
    justify-content: space-between;
    accent-color: #c4ff93;
  }
  & nav button {
    background: #fff2;
    border-radius: 1em;
    width: 4em;
    height: 2.6em;
  }
  & [aria-pressed="true"] {
    color: #ccffa6;
  }
  & span {
    color: #c4ff93;
  }
}
@keyframes scoreIn {
  from {
    opacity: 0;
    translate: 0 -1em;
  }
}
@media (prefers-reduced-motion: reduce) {
  .fg-islandscore *,
  .fg-islandscore *::before,
  .fg-islandscore *::after {
    animation: none !important;
    transition: none !important;
    scroll-behavior: auto !important;
  }
}
`}</style>
    </div>
  )
}
