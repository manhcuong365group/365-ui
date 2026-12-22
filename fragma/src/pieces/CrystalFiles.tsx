import { useState } from "react"
import { Folder, File, Check, Search } from "lucide-react"

export default function CrystalFiles({ onPick }: { onPick?: (names: string[]) => void } = {}) {
  const [tab, open] = useState(0),
    [selected, pick] = useState<string[]>([]),
    [q, search] = useState(""),
    [sent, confirm] = useState(false)
  const rows = [
    ["Eclipse.svg", "Aura.svg", "Bolt.svg"],
    ["Paris.raw", "Kyoto.raw", "Huế.raw"],
    ["Scale.pdf", "Motion.pdf", "Grid.pdf"],
  ]

  return (
    <div className="fg-crystalfiles">
      <section>
        <label>
          <Search />
          <input
            placeholder="Find a file"
            aria-label="Find a file"
            value={q}
            onChange={(e) => search(e.target.value)}
          />
        </label>
        <div>
          <nav>
            {["Icons", "Stills", "Notes"].map((title, i) => (
              <button
                type="button"
                key={i}
                aria-pressed={tab === i}
                onClick={() => {
                  open(i)
                  search("")
                }}
              >
                <Folder />
                {title}
              </button>
            ))}
          </nav>
          <div>
            {rows[tab]
              .filter((f) => f.toLowerCase().includes(q.toLowerCase()))
              .map((f) => (
                <button
                  type="button"
                  key={f}
                  aria-pressed={selected.includes(f)}
                  onClick={() => {
                    confirm(false)
                    pick(selected.includes(f) ? selected.filter((x) => x !== f) : [...selected, f])
                  }}
                >
                  {selected.includes(f) ? <Check /> : <File />}
                  {f}
                </button>
              ))}
            <small>Empty folder</small>
          </div>
        </div>
        <div>
          <span>{selected.length} selected</span>
          <button
            type="button"
            disabled={!selected.length || sent}
            onClick={() => {
              confirm(true)
              onPick?.(selected)
            }}
          >
            {sent ? "Added" : "Add files"}
          </button>
        </div>
      </section>
      <style>{`
.fg-crystalfiles {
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
  background: linear-gradient(30deg, #5872af, #bcddff 41%, #ffa7b9 72%, #fff1c2);
  color: #182844;
  & section {
    width: 24em;
    background: #ffffff77;
    backdrop-filter: blur(var(--fg-frost,16px));
    padding: 1em;
    border-radius: 1.6em;
    box-shadow:
      inset 0 1px 1px #fff,
      0 1em 2em #20174544;
  }
  & label,
  & section > div {
    display: flex;
    gap: 0.8em;
    align-items: center;
    justify-content: space-between;
  }
  & label {
    background: #fff8;
    border-radius: 1em;
    padding: 0.55em 0.7em;
  }
  & input {
    flex: 1;
  }
  & section > div:first-of-type {
    align-items: flex-start;
    height: 8.7em;
    margin: 0.7em 0;
  }
  & nav {
    width: 38%;
  }
  & section > div > div {
    flex: 1;
  }
  & button {
    height: 2.8em;
    padding: 0 0.8em;
    border-radius: 0.9em;
  }
  & button[aria-pressed] {
    justify-content: flex-start;
    width: 100%;
  }
  & [aria-pressed="true"] {
    background: white;
    color: #2b45bb;
  }
  & section > div:last-child button {
    background: #182844;
    color: white;
  }
  & button + small {
    display: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .fg-crystalfiles *,
  .fg-crystalfiles *::before,
  .fg-crystalfiles *::after {
    animation: none !important;
    transition: none !important;
    scroll-behavior: auto !important;
  }
}
`}</style>
    </div>
  )
}
