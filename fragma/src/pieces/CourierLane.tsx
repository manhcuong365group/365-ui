import { useState } from "react"
import { Truck, Package, ChevronRight, ReceiptText, ArrowLeft } from "lucide-react"

export default function CourierLane() {
  const [stage, next] = useState(2),
    [back, flip] = useState(false)
  const labels = ["Packed", "At depot", "On the way", "Delivered"]

  return (
    <div className="fg-courierlane">
      <section>
        <div>
          <Package /> Parcel #0248{" "}
          <button
            type="button"
            aria-label="Toggle receipt"
            aria-pressed={back}
            onClick={() => flip(!back)}
          >
            {back ? <ArrowLeft /> : <ReceiptText />}
          </button>
        </div>
        {back ? (
          <div className="receipt">
            <b>Print № 08</b>
            <span>A3 · Cotton paper</span>
            <span>Quantity 01</span>
            <span>Hà Nội · Studio 12</span>
          </div>
        ) : (
          <>
            <strong>{labels[stage]}</strong>
            <div className="road">
              <i style={{ left: (stage / 3) * 100 + "%" }}>
                <Truck />
              </i>
              {labels.map((label, i) => (
                <button
                  type="button"
                  key={label}
                  aria-label={label}
                  aria-pressed={i <= stage}
                  onClick={() => next(i)}
                />
              ))}
            </div>
            <div>
              Step {stage + 1} of 4
              <button type="button" onClick={() => next((stage + 1) % 4)}>
                {stage === 3 ? "Reset" : "Next"}
                <ChevronRight />
              </button>
            </div>
          </>
        )}
      </section>
      <style>{`
.fg-courierlane {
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
  background: #ef7842;
  color: #241811;
  & section {
    width: 23em;
    background: #fff6df;
    padding: 1.45em;
    height: 16em;
    border-radius: 1.4em;
    box-shadow: 0 0.8em 1.6em #7b1a1344;
    rotate: -3deg;
  }
  & section > div {
    display: flex;
    align-items: center;
    gap: 0.5em;
  }
  & button {
    margin-left: auto;
    border-radius: 2em;
    padding: 0.45em 0.8em;
    background: #231b16;
    color: white;
  }
  & strong {
    display: block;
    font-size: 2.2em;
    letter-spacing: -0.065em;
    margin-top: 0.34em;
  }
  & .road {
    position: relative;
    margin: 2.8em 1em 1.6em;
    height: 2px;
    background: repeating-linear-gradient(90deg, #9f8975 0 4px, transparent 4px 7px);
    justify-content: space-between;
  }
  & .road button {
    margin: 0;
    background: #c2b7a4;
    width: 1.15em;
    height: 1.15em;
    padding: 0;
    box-shadow: 0 0 0 0.28em #fff6df;
  }
  & .road button[aria-pressed="true"] {
    background: #eb5522;
  }
  & i {
    position: absolute;
    bottom: 0.63em;
    translate: -50%;
    font-size: 1.42em;
    transition: left calc(0.62s / var(--fg-rate,1)) var(--fg-curve,cubic-bezier(0.2, 1.22, 0.5, 1));
  }
  & .receipt {
    flex-direction: column;
    padding: 1.2em;
    border-top: 1px dashed;
    margin-top: 1em;
  }
}

@media (prefers-reduced-motion: reduce) {
  .fg-courierlane *,
  .fg-courierlane *::before,
  .fg-courierlane *::after {
    animation: none !important;
    transition: none !important;
    scroll-behavior: auto !important;
  }
}
`}</style>
    </div>
  )
}
