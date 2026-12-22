use dioxus::prelude::*;
use std::sync::atomic::{AtomicUsize, Ordering};

const STYLE: &str = r#"
.fg-tabs {
  display: flex;
  position: relative;
  width: max-content;
  padding: 5px;
  border-radius: 14px;
  background: #e1d9c9;
  color: #514837;
  font: 500 14px Inter, system-ui, sans-serif;
}
.fg-tabs label, .fg-tabs i {
  width: 84px;
  height: 36px;
  border-radius: 10px;
}
.fg-tabs label { position: relative; display: grid; place-items: center; }
.fg-tabs label:has(:focus-visible) { outline: 2px solid currentColor; }
.fg-tabs input {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  margin: 0;
  cursor: pointer;
  opacity: 0;
}
.fg-tabs i {
  position: absolute;
  background: white;
  box-shadow: 0 2px 5px #47311722;
  transition: transform .26s;
}
@media (prefers-reduced-motion: reduce) {
  .fg-tabs i { transition: none; }
}
"#;

#[component]
pub fn SlidingTabs(on_change: EventHandler<String>) -> Element {
    static NEXT_ID: AtomicUsize = AtomicUsize::new(0);
    let group = use_hook(|| NEXT_ID.fetch_add(1, Ordering::Relaxed));
    let mut selected = use_signal(|| 0usize);
    let offset = selected() * 100;

    rsx! {
        style { {STYLE} }
        div {
            class: "fg-tabs",
            role: "radiogroup",
            aria_label: "Time range",
            i { style: "transform: translateX({offset}%)" }
            for (index, period) in ["Day", "Week", "Month"].into_iter().enumerate() {
                label {
                    key: "{period}",
                    input {
                        r#type: "radio",
                        name: "fragma-range-{group}",
                        value: "{period}",
                        checked: selected() == index,
                        onchange: move |_| {
                            selected.set(index);
                            on_change.call(period.to_owned());
                        },
                    }
                    "{period}"
                }
            }
        }
    }
}
