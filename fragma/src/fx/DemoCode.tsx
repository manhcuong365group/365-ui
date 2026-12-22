import * as CodeReact from "react"

// Local interaction study. These public examples never authenticate a user.
export function useDemoCode(samples: readonly [string, string], auto: boolean, speed: number) {
  const [version, change] = CodeReact.useState(0)
  const expected = samples[version]
  const [value, setValue] = CodeReact.useState("")
  const [state, setState] = CodeReact.useState<"idle" | "playing" | "error" | "success">("idle")
  const [selection, select] = CodeReact.useState([0, 0])
  const input = CodeReact.useRef<HTMLInputElement>(null)
  const message = CodeReact.useId()
  const done = state === "success"
  const playing = state === "playing"
  const wrong = state === "error"
  const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches
  function range(start: number, end = start) {
    input.current?.setSelectionRange(start, end)
    select([start, end])
  }
  function check() {
    if (value.length !== 6) {
      input.current?.focus()
      range(value.length)
      return
    }
    if (value === expected) {
      setState("success")
      input.current?.blur()
    } else {
      setState("error")
      if (!playing) {
        input.current?.focus()
        range(0, 6)
      }
    }
  }
  function reset(resend = false) {
    if (resend) change((i) => 1 - i)
    setValue("")
    setState("idle")
    range(0)
    if (resend) input.current?.focus()
  }
  function play() {
    setValue("")
    setState("playing")
  }
  CodeReact.useEffect(() => {
    if (playing) {
      const timer = window.setTimeout(
        () => {
          if (value.length === 6) setState("success")
          else setValue(reduced() ? expected : expected.slice(0, value.length + 1))
        },
        reduced() ? 0 : (value.length === 6 ? 360 : 155) / speed,
      )
      return () => clearTimeout(timer)
    }
    if (auto && state === "idle" && value.length === 6) {
      const timer = window.setTimeout(check, reduced() ? 0 : 280 / speed)
      return () => clearTimeout(timer)
    }
  }, [state, value, auto, expected, speed])
  function write(raw: string, caret = raw.length) {
    const clean = raw.replace(/\D/g, "").slice(0, 6)
    const index = Math.min(clean.length, raw.slice(0, caret).replace(/\D/g, "").length)
    setState("idle")
    setValue(clean)
    select([index, index])
    // React restores a controlled input after the event. Preserve the editing position.
    queueMicrotask(() => input.current?.setSelectionRange(index, index))
  }
  const cells = (
    <div className="codeRow" data-state={state}>
      {Array.from({ length: 6 }, (_, i) => {
        const [start, end] = selection
        const current = start === end ? Math.min(start, 5) === i : i >= start && i < end
        return (
          <span
            className="cell"
            key={i}
            aria-hidden="true"
            data-cursor={current}
            data-filled={!!value[i]}
            style={{ "--i": i, "--offset": 2.5 - i } as CodeReact.CSSProperties}
          >
            {value[i] ? <b key={value[i]}>{value[i]}</b> : <i />}
          </span>
        )
      })}
      <input
        ref={input}
        aria-label="Six digit demo code"
        aria-describedby={message}
        aria-invalid={wrong}
        inputMode="numeric"
        autoComplete="off"
        spellCheck={false}
        type="text"
        value={value}
        readOnly={playing || done}
        tabIndex={done || playing ? -1 : 0}
        onChange={(e) => write(e.target.value, e.target.selectionStart ?? e.target.value.length)}
        onPaste={(e) => {
          if (playing || done) return
          e.preventDefault()
          const digits = e.clipboardData.getData("text").replace(/\D/g, "")
          if (!digits) return
          if (digits.length >= 6) write(digits)
          else {
            const node = e.currentTarget,
              start = node.selectionStart ?? value.length,
              end = node.selectionEnd ?? start
            write(value.slice(0, start) + digits + value.slice(end), start + digits.length)
          }
        }}
        onSelect={(e) => {
          const n = e.currentTarget
          select([n.selectionStart ?? 0, n.selectionEnd ?? 0])
        }}
        onClick={(e) => {
          if (!e.detail || playing || done) return
          const rect = e.currentTarget.getBoundingClientRect()
          const i = Math.max(
            0,
            Math.min(value.length, 5, Math.floor(((e.clientX - rect.left) / rect.width) * 6)),
          )
          range(i, Math.min(value.length, i + 1))
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            e.preventDefault()
            if (!playing && !done) check()
          }
        }}
      />
      <style>{`
      .fg-code-entry .codeRow{position:relative;display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:.5em;height:4.2em}
      .fg-code-entry .codeRow input{position:absolute;z-index:2;inset:0;width:100%;height:100%;opacity:0;cursor:text;font-size:16px}
      .fg-code-entry .cell{position:relative;display:grid;place-items:center;min-width:0;font-variant-numeric:tabular-nums}
      .fg-code-entry .cell b{display:block;line-height:1}
      .fg-code-entry .cell i{display:block;width:.46em;height:.46em;border-radius:50%;background:currentColor;opacity:.32}
      .fg-code-entry .codeRow:focus-within .cell[data-cursor=true]{outline:2px solid var(--focus,currentColor);outline-offset:.14em}
      .fg-code-entry .codeRow[data-state=error]{animation:fgCodeWrong .42s both}
      .fg-code-entry .codeRow[data-state=error] .cell{box-shadow:inset 0 0 0 2px #ea4857}
      .fg-code-entry .codeRow[data-state=success]{pointer-events:none}
      @keyframes fgCodeWrong{20%,60%{transform:translateX(-.36em)}40%,80%{transform:translateX(.36em)}}
      @media(prefers-reduced-motion:reduce){.fg-code-entry .codeRow{animation:none!important}}
    `}</style>
    </div>
  )
  const status = (
    <span id={message} role="status" aria-live="polite">
      {done
        ? "Code accepted"
        : wrong
          ? "Incorrect code"
          : playing
            ? "Playing demo"
            : value.length + " of 6"}
    </span>
  )
  return { expected, value, cells, status, done, playing, wrong, reset, play, check, state }
}
