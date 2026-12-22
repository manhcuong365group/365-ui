import { useState } from "react"
import { Cloud, Stars } from "lucide-react"
import { Optic } from "../fx/Optic"

export default function MarbleSwitch({
  bend = 32,
  onChange,
}: { bend?: number; onChange?: (scene: string) => void } = {}) {
  const [mode, set] = useState(1)
  const names = ["Day", "Dusk", "Night"]
  function select(i: number) {
    set(i)
    onChange?.(names[i])
  }

  return (
    <div className="fg-marbleswitch">
      <section>
        <button
          type="button"
          className="sky"
          aria-label="Cycle sky"
          data-mode={mode}
          onClick={() => select((mode + 1) % 3)}
        >
          <Cloud />
          <Stars />
          <i style={{ left: mode * 31.4 + 3 + "%" }}>
            <Optic power={bend} tint={["#fff29cd9", "#ffcb83cb", "#e2eaffde"][mode]} />
          </i>
        </button>
        <nav>
          {names.map((name, i) => (
            <button type="button" key={name} aria-pressed={i === mode} onClick={() => select(i)}>
              {name}
            </button>
          ))}
        </nav>
      </section>
      <style>{`
.fg-marbleswitch {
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
  background: linear-gradient(20deg, #e1e1ec, #faf6f1);
  color: #41334b;
  & section {
    width: 22em;
  }
  & .sky {
    width: 100%;
    height: 9em;
    overflow: hidden;
    border-radius: 9em;
    position: relative;
    background: linear-gradient(#668ce7, #ceeeff);
    box-shadow:
      inset 0 0.32em 0.82em #13043499,
      0 0.2em 0 white,
      0 0 0 0.46em #e3e2e6,
      0 1.1em 1.4em #37233d2b;
  }
  & .sky[data-mode="1"] {
    background: linear-gradient(#9661aa, #ffac89 60%, #ffe59d);
  }
  & .sky[data-mode="2"] {
    background: linear-gradient(#202254, #514f9b);
  }
  & .sky:before,
  & .sky:after {
    content: "";
    position: absolute;
    inset: 0;
    background: #473e67;
    clip-path: polygon(0 45%, 18% 64%, 30% 39%, 41% 68%, 55% 56%, 66% 72%, 83% 34%, 100% 67%, 100% 100%, 0 100%);
    transition: translate 0.58s;
  }
  & .sky:after {
    background: #25274e;
    scale: 1.2 1;
    translate: 0 21%;
  }
  & [data-mode="2"]:before {
    translate: 0 11%;
  }
  & .sky i {
    position: absolute;
    width: 34%;
    aspect-ratio: 1;
    border-radius: 100px;
    isolation: isolate;
    box-shadow:
      0 0.45em 1em #1d133955,
      0 0 1.8em #fff9;
    z-index: 1;
    transition: left calc(0.78s / var(--fg-rate,1)) var(--fg-curve,cubic-bezier(0.28, 1.09, 0.33, 1));
  }
  & .sky svg.lucide {
    position: absolute;
    top: 15%;
    left: 18%;
    color: white;
    width: 1.9em;
    height: 1.9em;
  }
  & .sky svg + svg.lucide {
    left: 73%;
  }
  & nav {
    margin-top: 2em;
    display: flex;
    justify-content: space-between;
  }
  & nav button {
    width: 31%;
    height: 2.65em;
    border-radius: 2em;
  }
  & [aria-pressed="true"] {
    background: #363045;
    color: #fff;
  }
}

@media (prefers-reduced-motion: reduce) {
  .fg-marbleswitch *,
  .fg-marbleswitch *::before,
  .fg-marbleswitch *::after {
    animation: none !important;
    transition: none !important;
    scroll-behavior: auto !important;
  }
}
`}</style>
    </div>
  )
}
