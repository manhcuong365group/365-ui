import { useState, useRef, useEffect } from "react"
import { Search, FilePlus2, Moon, Sun, Copy, Command, ChevronRight, X } from "lucide-react"

export default function CommandDeck() {
  const [open, toggle] = useState(false)
  const [dark, theme] = useState(true)
  const [query, search] = useState("")
  const [cursor, move] = useState(0)
  const [docs, add] = useState(["Untitled"])
  const input = useRef<HTMLInputElement>(null)
  const launch = useRef<HTMLButtonElement>(null)
  function close() {
    toggle(false)
    search("")
    move(0)
    launch.current?.focus()
  }
  const actions = [
    {
      label: "New document",
      icon: FilePlus2,
      run: () => add([...docs, "Untitled " + (docs.length + 1)]),
    },
    { label: "Duplicate", icon: Copy, run: () => add([...docs, docs.at(-1) + " copy"]) },
    { label: dark ? "Light mode" : "Dark mode", icon: dark ? Sun : Moon, run: () => theme(!dark) },
  ].filter((item) => item.label.toLowerCase().includes(query.toLowerCase()))
  useEffect(() => {
    const root = launch.current!.closest(".fg-commanddeck")!
    function shortcut(e: KeyboardEvent) {
      if (!(e.ctrlKey || e.metaKey) || e.key.toLowerCase() !== "k") return
      const dialog = document.querySelector("dialog[open]")
      if (dialog ? !dialog.contains(root) : !root.matches(":focus-within,:hover")) return
      e.preventDefault()
      if (open) close()
      else toggle(true)
    }
    window.addEventListener("keydown", shortcut)
    if (open) input.current?.focus()
    return () => window.removeEventListener("keydown", shortcut)
  }, [open])
  return (
    <div className="fg-commanddeck">
      <section
        data-dark={dark}
        onKeyDown={(e) => {
          if (!open) return
          if (e.key === "Escape") {
            e.preventDefault()
            e.stopPropagation()
            close()
          }
          if (e.key === "Enter" && e.target === input.current && actions[cursor]) {
            actions[cursor].run()
            close()
          }
          if (actions.length && ["ArrowDown", "ArrowUp"].includes(e.key)) {
            e.preventDefault()
            move((cursor + (e.key === "ArrowDown" ? 1 : -1) + actions.length) % actions.length)
          }
        }}
      >
        <div className="sheet">
          <small>WORKSPACE &nbsp; / &nbsp; {docs.length}</small>
          <strong>{docs.at(-1)}</strong>
        </div>
        <button className="launch" ref={launch} aria-expanded={open} onClick={() => toggle(true)}>
          <Command size={17} />
          Quick actions<kbd>Ctrl K</kbd>
        </button>
        {open && (
          <div className="palette">
            <label>
              <Search size={16} />
              <input
                ref={input}
                value={query}
                aria-label="Find command"
                placeholder="Find a command"
                onChange={(e) => {
                  search(e.target.value)
                  move(0)
                }}
              />
              <button aria-label="Close palette" onClick={close}>
                <X size={16} />
              </button>
            </label>
            {actions.map(({ icon: Icon, label, run }, i) => (
              <button
                key={label}
                data-active={cursor === i}
                onPointerMove={() => move(i)}
                onClick={() => {
                  run()
                  close()
                }}
              >
                <Icon size={15} />
                {label}
                <ChevronRight size={14} />
              </button>
            ))}
            {!actions.length && <small>No commands found</small>}
          </div>
        )}
      </section>
      <style>{`
.fg-commanddeck {
  position:relative; width:100%; height:100%; min-height:180px; overflow:hidden; container-type:inline-size;
  font:500 14px/1.45 Inter,system-ui,sans-serif;
  &, & * {box-sizing:border-box}
  & button, & input {color:inherit; font:inherit; border:none; background:none; padding:0}
  & button {cursor:pointer; display:flex; align-items:center; justify-content:center; gap:7px}
  & button:focus-visible {outline:2px solid currentColor;outline-offset:-3px}
  & svg {flex:none}
  & section {--panel:#fff;--bg:#e7e7ed;--ink:#202027;color:var(--ink);background:radial-gradient(ellipse at 40% 100%,#8e79ef66,transparent 70%),var(--bg);display:grid;place-items:center;height:100%}
  & [data-dark=true]{--panel:#24242c;--bg:#111119;--ink:#f3f2ff}
  & .sheet {text-align:center;margin-bottom:62px;max-width:90%}
  & small {font:10px monospace;letter-spacing:.15em;opacity:.72}
  & strong{font-size:clamp(24px,8cqw,48px);letter-spacing:-.06em;display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  & .launch,& .palette {background:var(--panel);border:1px solid #9893b54a;position:absolute;border-radius:14px;box-shadow:0 14px 34px #09062644}
  & .launch {padding:12px 16px;gap:11px;top:56%;width:min(235px,90%);font-size:13px}
  & kbd {margin-left:auto;background:#9393ac33;padding:3px 6px;border-radius:5px;font-size:11px}
  & .palette {padding:6px;width:min(340px,82%);animation:deckIn calc(.32s / var(--fg-rate,1)) var(--fg-curve,cubic-bezier(.25,.85,.3,1.25));max-height:96%;overflow:auto}
  & label,& .palette>button {display:flex;align-items:center;width:100%;padding:8px;gap:10px;font-size:13px;justify-content:flex-start;border-radius:8px}
  & input {min-width:0;flex:1}
  & .palette>button svg:last-child {margin-left:auto}
  & [data-active=true]{background:var(--fg-accent,#7563ed);color:white}
  @keyframes deckIn {from{opacity:0;transform:scale(.88) translateY(12px)}}
}
@media(prefers-reduced-motion:reduce){.fg-commanddeck *{transition:none!important;animation:none!important;scroll-behavior:auto!important}}
`}</style>
    </div>
  )
}
