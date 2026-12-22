import { useState } from "react"
import { PanelLeft, Inbox, Layers3, CalendarDays, CircleCheck, Plus, X, Dot } from "lucide-react"

export default function AtlasWorkspace() {
  const [open, expand] = useState(true)
  const [tab, select] = useState(0)
  const [done, mark] = useState<string[]>([])
  const [tasks, update] = useState([
    ["Cover artwork", "Icon library", "Type studies"],
    ["Client review", "Delivery notes"],
    ["Brief", "Prototype", "Export"],
  ])
  const [adding, edit] = useState(false)
  const names = ["Projects", "Inbox", "Today"]
  return (
    <div className="fg-atlasworkspace">
      <div className="window" data-wide={open}>
        <header>
          <button
            aria-label="Toggle workspace sidebar"
            aria-expanded={open}
            onClick={() => expand(!open)}
          >
            <PanelLeft size={16} />
          </button>
          Atlas <span>/</span> {names[tab]}
        </header>
        <aside>
          {[Layers3, Inbox, CalendarDays].map((Icon, i) => (
            <button
              key={i}
              aria-label={names[i]}
              aria-pressed={tab === i}
              onClick={() => {
                select(i)
                edit(false)
              }}
            >
              <Icon size={15} />
              <span>{names[i]}</span>
            </button>
          ))}
        </aside>
        <section>
          <div>
            <strong>{names[tab]}</strong>
            <button aria-label="Add task" onClick={() => edit(!adding)}>
              {adding ? <X size={16} /> : <Plus size={16} />}
            </button>
          </div>
          {adding && (
            <form
              onSubmit={(e) => {
                e.preventDefault()
                const label = String(new FormData(e.currentTarget).get("task")).trim()
                if (!label) return
                update(tasks.map((list, i) => (i === tab ? [label, ...list] : list)))
                edit(false)
              }}
            >
              <input
                name="task"
                placeholder="Task name"
                aria-label="Task name"
                required
                autoFocus
              />
              <button aria-label="Save task">
                <Plus size={15} />
              </button>
            </form>
          )}
          {tasks[tab].map((task, i) => {
            const id = tab + "-" + (tasks[tab].length - i)
            return (
              <button
                key={id}
                aria-pressed={done.includes(id)}
                onClick={() =>
                  mark(done.includes(id) ? done.filter((v) => v !== id) : [...done, id])
                }
              >
                <CircleCheck size={15} />
                {task}
                <Dot />
              </button>
            )
          })}
        </section>
      </div>
      <style>{`
.fg-atlasworkspace {
  position:relative; width:100%; height:100%; min-height:180px; overflow:hidden; container-type:inline-size;
  font:500 14px/1.45 Inter,system-ui,sans-serif;
  &, & * {box-sizing:border-box}
  & button, & input {color:inherit; font:inherit; border:none; background:none; padding:0}
  & button {cursor:pointer; display:flex; align-items:center; justify-content:center; gap:7px}
  & button:focus-visible {outline:2px solid currentColor;outline-offset:-3px}
  & svg {flex:none}
  background:linear-gradient(130deg,#c7c4ff,#eae8ff 45%,#bbb6f3);color:#222233;display:grid;place-items:center;
  & .window {display:grid;width:89%;height:80%;border-radius:13px;overflow:hidden;grid-template:35px 1fr / 43px 1fr;background:white;box-shadow:0 12px 25px #33287730;transition:grid-template-columns calc(.35s / var(--fg-rate,1)); font-size:12px}
  & .window[data-wide=true]{grid-template-columns:min(31cqw,164px) 1fr}
  & header,& section>div,& form {display:flex;align-items:center;gap:10px}
  & header {grid-column:1/-1;border-bottom:1px solid #ecebf5;padding-left:6px;font-weight:600}
  & header span {color:#bab8d2}
  & aside {background:#f8f8fc;padding:7px 5px;overflow:hidden}
  & button {min-width:30px;min-height:29px;border-radius:6px}
  & button:hover {background:#f0effb}
  & aside button,& section>button {justify-content:start;padding:0 9px;width:100%;overflow:hidden;white-space:nowrap}
  & [data-wide=false] aside span {visibility:hidden}
  & aside [aria-pressed=true]{background:#e8e5ff;color:var(--fg-accent,#5a48dd)}
  & section {padding:7px 6%;overflow:auto;min-width:0}
  & section>div {font-size:15px;margin-bottom:4px;justify-content:space-between}
  & section>button {border-top:1px solid #efeff6;padding:4px 0;border-radius:0;font-size:11px}
  & section>button svg:last-child {color:var(--fg-accent,#5a48dd);margin-left:auto}
  & section [aria-pressed=true] {text-decoration:line-through;color:#8987a1}
  & input {width:80%;min-width:0}
  @container(min-width:540px){ & .window {font-size:15px;grid-template-rows:48px 1fr} & section>button {font-size:14px;padding:12px 0} & button{min-height:38px} }
  @container(max-width:319px){& aside span{display:none} & .window[data-wide=true]{grid-template-columns:50px 1fr}}
}
@media(prefers-reduced-motion:reduce){.fg-atlasworkspace *{transition:none!important;animation:none!important;scroll-behavior:auto!important}}
`}</style>
    </div>
  )
}
