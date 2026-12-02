/* @365/ui — JS nhỏ cho khung app (app không dùng React, vd Laravel Blade). Không phụ thuộc thư viện.
 * - [data-shell-toggle]: desktop (≥768px) thu gọn/mở sidebar, lưu cookie ui_sidebar; mobile mở drawer.
 * - [data-shell-close], .ui-shell-scrim, Esc: đóng drawer, trả focus về nút ☰.
 * - Ctrl/⌘K: focus ô [data-shell-search] (bỏ qua khi đang gõ textarea/contenteditable). */
(function () {
  var shell = document.querySelector(".ui-shell");
  if (!shell) return;
  var side = shell.querySelector(".ui-sidebar");
  var scrim = shell.querySelector(".ui-shell-scrim");
  var lastToggle = null;
  var desktop = function () { return window.matchMedia("(min-width: 768px)").matches; };
  function setDrawer(open) {
    if (!side) return;
    side.setAttribute("data-open", open ? "true" : "false");
    if (scrim) scrim.hidden = !open;
    document.documentElement.style.overflow = open ? "hidden" : "";
    if (open) { var c = side.querySelector("[data-shell-close]"); if (c) c.focus(); }
    else if (lastToggle) lastToggle.focus();
  }
  function syncExpanded() {
    var collapsed = shell.getAttribute("data-sidebar") === "collapsed";
    document.querySelectorAll("[data-shell-toggle]").forEach(function (b) { b.setAttribute("aria-expanded", desktop() ? String(!collapsed) : String(side && side.getAttribute("data-open") === "true")); });
  }
  document.addEventListener("click", function (e) {
    var t = e.target.closest && e.target.closest("[data-shell-toggle],[data-shell-close],.ui-shell-scrim");
    if (!t) return;
    if (t.hasAttribute("data-shell-toggle")) {
      lastToggle = t;
      if (desktop()) {
        var collapsed = shell.getAttribute("data-sidebar") !== "collapsed";
        shell.setAttribute("data-sidebar", collapsed ? "collapsed" : "expanded");
        document.cookie = "ui_sidebar=" + (collapsed ? "collapsed" : "expanded") + ";path=/;max-age=31536000;SameSite=Lax";
      } else setDrawer(true);
    } else setDrawer(false);
    syncExpanded();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && side && side.getAttribute("data-open") === "true") { setDrawer(false); syncExpanded(); }
    if ((e.ctrlKey || e.metaKey) && (e.key === "k" || e.key === "K")) {
      var el = document.activeElement;
      if (el && (el.tagName === "TEXTAREA" || el.isContentEditable)) return;
      var s = document.querySelector("[data-shell-search]");
      if (s) { e.preventDefault(); s.focus(); }
    }
  });
  syncExpanded();
})();
