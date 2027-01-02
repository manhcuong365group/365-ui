import assert from "node:assert/strict";
import { test } from "node:test";
import { loadUi } from "./build.mjs";

const { menuTop } = loadUi().ui;

test("Menu ba chấm nằm trọn trong màn ở mọi vị trí nút", () => {
  for (const screen of [480, 640, 740, 900]) for (const h of [90, 310, 400, 620, 900]) for (let top = 0; top <= screen - 44; top += 4) {
    const shown = Math.min(h, screen - 8); // row-menu.css: max-height
    const y = menuTop({ top, bottom: top + 44 }, shown, screen);
    assert.ok(y >= 4 && y + shown <= screen - 4, `màn ${screen}, menu ${h}, nút ${top}: menu ở ${y}`);
  }
});

test("Đủ chỗ dưới thì mở xuống, thiếu dưới đủ trên thì mở lên", () => {
  assert.equal(menuTop({ top: 100, bottom: 144 }, 300, 740), 148);
  assert.equal(menuTop({ top: 600, bottom: 644 }, 300, 740), 296);
});
