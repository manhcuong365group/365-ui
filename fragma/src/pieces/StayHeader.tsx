import { useState } from "react"
import { CalendarDays, UsersRound, Plus, Minus, ArrowUpRight } from "lucide-react"
import { Optic } from "../fx/Optic"

export default function StayHeader({
  bend = 32,
  onApply,
}: { bend?: number; onApply?: (date: string, guests: number) => void } = {}) {
  const [date, set] = useState("2027-04-16"),
    [guests, change] = useState(2),
    [open, expand] = useState(false)

  return (
    <div className="fg-stayheader">
      <section>
        <div className="stay-bar">
          <b>Alba.</b>
          <button
            type="button"
            aria-expanded={open}
            aria-label="Edit stay"
            onClick={() => expand(!open)}
          >
            <Optic power={bend} tint="#25302d4d" />
            <CalendarDays />
            {date.slice(5) || "Date"} <UsersRound />
            {guests}
            <ArrowUpRight />
          </button>
        </div>
        {open ? (
          <form
            onSubmit={(e) => {
              e.preventDefault()
              expand(false)
              onApply?.(date, guests)
            }}
          >
            <label>
              Arrival{" "}
              <input
                required
                aria-label="Arrival"
                type="date"
                value={date}
                onChange={(e) => set(e.target.value)}
              />
            </label>
            <div>
              Guests{" "}
              <button
                type="button"
                aria-label="Fewer guests"
                disabled={guests === 1}
                onClick={() => change(guests - 1)}
              >
                <Minus />
              </button>
              {guests}
              <button
                type="button"
                aria-label="More guests"
                disabled={guests >= 8}
                onClick={() => change(guests + 1)}
              >
                <Plus />
              </button>
            </div>
            <button type="submit">Apply</button>
          </form>
        ) : (
          <strong>
            Stay a little
            <br />
            longer.
          </strong>
        )}
      </section>
      <style>{`
.fg-stayheader {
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
    linear-gradient(#0b201a5e, #21241988),
    url("/images/1470770841072-f978cf4d019e.webp") center/cover;
  & section {
    width: 25em;
    height: 16em;
  }
  & .stay-bar,
  & form > div,
  & label {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 1em;
  }
  & .stay-bar button {
    padding: 0.9em 1.3em;
    position: relative;
    isolation: isolate;
    border-radius: 50px;
  }
  & b {
    font: italic 2.2em Georgia;
  }
  & strong {
    display: block;
    margin-top: 0.62em;
    font: 400 4.2em/0.94 Georgia;
    letter-spacing: -0.06em;
  }
  & form {
    margin: 0.7em 0 0 auto;
    display: grid;
    gap: 0.76em;
    background: #fffc;
    color: #162821;
    border-radius: 1.5em;
    backdrop-filter: blur(14px);
    width: 21em;
    padding: 1em;
    animation: stayForm calc(0.36s / var(--fg-rate,1));
  }
  & form button {
    border-radius: 3em;
    padding: 0.62em;
    background: #17382b;
    color: white;
  }
  & input {
    width: 12em;
    padding: 0.45em;
    background: white;
    border-radius: 0.65em;
  }
  & form > div button:first-child {
    margin-left: auto;
  }
}
@keyframes stayForm {
  from {
    opacity: 0;
    transform-origin: 90% top;
    scale: 0.5;
  }
}
@media (prefers-reduced-motion: reduce) {
  .fg-stayheader *,
  .fg-stayheader *::before,
  .fg-stayheader *::after {
    animation: none !important;
    transition: none !important;
    scroll-behavior: auto !important;
  }
}
`}</style>
    </div>
  )
}
