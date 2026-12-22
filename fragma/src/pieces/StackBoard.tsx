import { useState } from "react"
import { Undo2, Ellipsis, GripVertical } from "lucide-react"

export default function StackBoard({ onChange }: { onChange?: (columns: number[]) => void } = {}) {
  const [board, update] = useState([0, 1, 0, 2]),
    [old, keep] = useState<number[] | null>(null)
  const labels = ["Ideas", "Making", "Done"],
    tasks = ["Grid", "Type", "Icons", "Motion"]
  function move(i: number, to: number) {
    if (!Number.isInteger(i) || !tasks[i] || board[i] === to) return
    const next = board.map((x, j) => (i === j ? to : x))
    keep(board)
    update(next)
    onChange?.(next)
  }

  return (
    <div className="fg-stackboard">
      <section>
        <div>
          <b>Studio sprint</b>
          {old ? (
            <button
              type="button"
              onClick={() => {
                update(old)
                onChange?.(old)
                keep(null)
              }}
            >
              <Undo2 /> Undo
            </button>
          ) : (
            <Ellipsis />
          )}
        </div>
        <nav aria-label="Task board">
          {labels.map((name, j) => (
            <div
              key={j}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault()
                move(parseInt(e.dataTransfer.getData("application/x-fragma-task"), 10), j)
              }}
            >
              <small>
                {name} · {board.filter((x) => x === j).length}
              </small>
              {tasks.map(
                (task, i) =>
                  board[i] === j && (
                    <button
                      type="button"
                      key={task}
                      draggable
                      onDragStart={(e) =>
                        e.dataTransfer.setData("application/x-fragma-task", String(i))
                      }
                      onClick={() => move(i, (j + 1) % 3)}
                      style={{ background: ["#fdd679", "#d9c3ff", "#fdb6cc", "#c1efb9"][i] }}
                    >
                      <GripVertical />
                      {task}
                    </button>
                  ),
              )}
            </div>
          ))}
        </nav>
      </section>
      <style>{`
.fg-stackboard {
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
  background: #c4c2bc;
  color: #212320;
  & section {
    background: #fcfcfa;
    width: 25em;
    padding: 1.1em;
    border-radius: 1.25em;
    box-shadow: 0 1em 2em #3b39272b;
  }
  & section > div,
  & nav {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 0.47em;
  }
  & b {
    font-size: 1.22em;
    letter-spacing: -0.05em;
  }
  & nav {
    margin-top: 1em;
    align-items: stretch;
  }
  & nav div {
    background: #f0f0ed;
    flex: 1;
    padding: 0.35em;
    height: 11em;
    border-radius: 0.8em;
    overflow: auto;
    scrollbar-width: thin;
  }
  & small {
    display: block;
    margin: 0.5em 0 1em 0.42em;
  }
  & nav button {
    display: flex;
    justify-content: flex-start;
    width: 100%;
    height: 3em;
    padding-left: 0.2em;
    gap: 0.15em;
    font-size: 0.9em;
    margin-bottom: 0.4em;
    border-radius: 0.75em;
    cursor: grab;
    animation: sprintCard calc(0.39s / var(--fg-rate,1)) var(--fg-curve,cubic-bezier(0.34, 1.6, 0.55, 1));
  }
}
@keyframes sprintCard {
  from {
    scale: 0.78;
    rotate: 6deg;
  }
}
@media (prefers-reduced-motion: reduce) {
  .fg-stackboard *,
  .fg-stackboard *::before,
  .fg-stackboard *::after {
    animation: none !important;
    transition: none !important;
    scroll-behavior: auto !important;
  }
}
`}</style>
    </div>
  )
}
