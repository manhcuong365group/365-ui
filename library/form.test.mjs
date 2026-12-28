import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { test } from "node:test";
import { loadUi } from "./build.mjs";

const need = createRequire(import.meta.url);
const { JSDOM } = need("jsdom");
const { window } = new JSDOM("<!doctype html><div id=r></div>");
Object.assign(globalThis, { window, document: window.document, IS_REACT_ACT_ENVIRONMENT: true });

test("ShopQuoteForm: ô số điện thoại báo lỗi khi rời ô, sửa đúng thì hết", async () => {
  const { createElement, act } = need("react");
  const { createRoot } = need("react-dom/client");
  const gui = [];
  await act(async () => createRoot(document.getElementById("r")).render(createElement(loadUi({ FormData: window.FormData }).ui.ShopQuoteForm, { needs: ["Khác"], phone: "19009365", onSubmit: async (q) => { gui.push(q.phone); } })));
  const o = document.querySelector("[name=phone]"), form = document.querySelector("form");
  const go = (v) => act(async () => {
    Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value").set.call(o, v);
    o.dispatchEvent(new window.Event("input", { bubbles: true }));
  });
  const roi = () => act(async () => { o.focus(); o.blur(); });
  const loi = () => document.getElementById(o.getAttribute("aria-describedby"))?.textContent;

  await roi();
  assert.equal(loi(), undefined, "rời ô trống: chưa báo");
  await go("090");
  assert.equal(loi(), undefined, "đang gõ dở: chưa báo");
  await roi();
  assert.match(loi(), /Nhập 10 số/);
  assert.equal(o.getAttribute("aria-invalid"), "true");
  assert.equal(o.value, "090");
  // Bấm chuột vào nút gửi không được làm ô mất focus trước: câu lỗi hiện ra sẽ đẩy nút đi.
  const xuong = new window.MouseEvent("mousedown", { bubbles: true, cancelable: true });
  document.querySelector("[type=submit]").dispatchEvent(xuong);
  assert.ok(xuong.defaultPrevented, "nút gửi phải chặn mousedown");
  await go("09000000");
  assert.match(loi(), /Nhập 10 số/, "chưa đúng thì còn lỗi");
  await act(async () => { form.dispatchEvent(new window.Event("submit", { bubbles: true, cancelable: true })); });
  assert.deepEqual(gui, []);
  // Không assert.equal hai phần tử DOM: khi trượt, Node dựng bản so sánh ngốn hết RAM.
  assert.ok(document.activeElement === o, "gửi khi còn sai: đưa con trỏ về ô");
  await go("+84 900 000 000");
  assert.equal(loi(), undefined);
  assert.equal(o.hasAttribute("aria-invalid"), false);
  await act(async () => { form.dispatchEvent(new window.Event("submit", { bubbles: true, cancelable: true })); });
  assert.deepEqual(gui, ["+84900000000"]);
});
