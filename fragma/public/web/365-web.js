/*! 365-web.js: phần bấm được của mẫu web 365, chạy không cần thư viện nào. Biểu tượng: Lucide (ISC). */
;(function () {
  if (window.x365) return
  var ICON = {
  "check": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-check\" aria-hidden=\"true\"><path d=\"M20 6 9 17l-5-5\"></path></svg>",
  "chevron-left": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-chevron-left\" aria-hidden=\"true\"><path d=\"m15 18-6-6 6-6\"></path></svg>",
  "chevron-right": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-chevron-right\" aria-hidden=\"true\"><path d=\"m9 18 6-6-6-6\"></path></svg>",
  "circle-check": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-circle-check lucide-check-circle-2\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"10\"></circle><path d=\"m16 9-5.5 5.5L8 12\"></path></svg>",
  "image-off": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-image-off\" aria-hidden=\"true\"><line x1=\"2\" x2=\"22\" y1=\"2\" y2=\"22\"></line><path d=\"M10.41 10.41a2 2 0 1 1-2.83-2.83\"></path><line x1=\"13.5\" x2=\"6\" y1=\"13.5\" y2=\"21\"></line><line x1=\"18\" x2=\"21\" y1=\"12\" y2=\"15\"></line><path d=\"M3.59 3.59A2 2 0 0 0 3 5v14a2 2 0 0 0 2 2h14c.55 0 1.052-.22 1.41-.59\"></path><path d=\"M21 15V5a2 2 0 0 0-2-2H9\"></path></svg>",
  "loader-circle": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-loader-circle lucide-loader-2\" aria-hidden=\"true\"><path d=\"M21 12a9 9 0 1 1-6.219-8.56\"></path></svg>",
  "section": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-section\" aria-hidden=\"true\"><path d=\"M16 5a4 3 0 0 0-8 0c0 4 8 3 8 7a4 3 0 0 1-8 0\"></path><path d=\"M8 19a4 3 0 0 0 8 0c0-4-8-3-8-7a4 3 0 0 1 8 0\"></path></svg>",
  "triangle-alert": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-triangle-exclamation-point lucide-alert-triangle lucide-triangle-alert\" aria-hidden=\"true\"><path d=\"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3\"></path><path d=\"M12 9v4\"></path><path d=\"M12 17h.01\"></path></svg>",
  "x": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-x\" aria-hidden=\"true\"><path d=\"M18 6 6 18\"></path><path d=\"m6 6 12 12\"></path></svg>",
  "arrow-right": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-arrow-right\" aria-hidden=\"true\"><path d=\"M5 12h14\"></path><path d=\"m12 5 7 7-7 7\"></path></svg>"
}
  var P = ".t365__"
  var tien = function (n) {
    return n ? String(n).replace(/\B(?=(\d{3})+$)/g, ".") + " đ" : "Liên hệ"
  }
  var soDep = function (s) {
    return s.length === 10
      ? s.replace(/(\d{4})(\d{3})(\d{3})/, "$1 $2 $3")
      : s.replace(/^(1[89]00)(\d+)$/, "$1 $2")
  }
  function the(ten, thuoc, trong) {
    var e = document.createElement(ten)
    for (var k in thuoc) e.setAttribute(k, thuoc[k])
    ;[].concat(trong || []).forEach(function (x) {
      // Chuỗi trong { icon } là SVG có sẵn, mọi chữ khác luôn vào dạng văn bản.
      if (x && x.icon) e.insertAdjacentHTML("beforeend", ICON[x.icon])
      else if (x) e.append(x)
    })
    return e
  }
  function bao(goc, ten, chiTiet) {
    goc.dispatchEvent(new CustomEvent("x365:" + ten, { bubbles: true, detail: chiTiet }))
  }
  function dsNut(goc, chon) {
    return Array.prototype.slice.call(goc.querySelectorAll(chon))
  }
  function anChon(ds, k) {
    ds.forEach(function (b, i) {
      b.setAttribute("aria-pressed", i === k)
    })
  }
  /** Ảnh hỏng, kể cả hỏng trước khi script chạy, thì thay bằng khung xám. */
  function anhHong(goc, thay) {
    dsNut(goc, P + "anh img").forEach(function (a) {
      var doi = function () {
        a.replaceWith.apply(a, [thay()])
      }
      if (a.complete && a.currentSrc && !a.naturalWidth) doi()
      else a.addEventListener("error", doi, { once: true })
    })
  }
  function hinh(icon) {
    return the("i", {}, { icon: icon }).firstChild
  }

  /** Hàng nút chọn nhóm: nút đầu là tất cả, nút khác giữ lại thẻ có data-nhom trùng chữ trên nút. */
  function locNhom(goc) {
    var nut = dsNut(goc, P + "chon button")
    nut.forEach(function (b, k) {
      b.addEventListener("click", function () {
        anChon(nut, k)
        dsNut(goc, "[data-nhom]").forEach(function (x) {
          x.hidden = !!k && x.dataset.nhom !== b.textContent.trim()
        })
      })
    })
  }

  /** Đếm tới data-dinh-den, tới nơi thì đổi chữ của `chu` thành data-da-toi. */
  function demNguoc(goc, chu) {
    var den = Date.parse(goc.dataset.dinhDen),
      so = dsNut(goc, "strong")
    function chay() {
      if (!goc.isConnected) return clearInterval(nhip)
      var g = Math.floor(Math.max(0, den - Date.now()) / 1000)
      ;[Math.floor(g / 86400), Math.floor(g / 3600) % 24, Math.floor(g / 60) % 60, g % 60].forEach(
        function (n, i) {
          so[i].textContent = (n < 10 ? "0" : "") + n
        },
      )
      if (g) return
      chu.textContent = goc.dataset.daToi
      goc.setAttribute("data-het", "true")
      clearInterval(nhip)
    }
    var nhip = setInterval(chay, 1000)
    chay()
  }
  /** Trình duyệt chặn bộ nhớ thì coi như chưa lưu gì. */
  function nho(kho, khoa, giaTri) {
    try {
      if (giaTri === undefined) return window[kho].getItem(khoa)
      window[kho].setItem(khoa, giaTri)
    } catch (e) {
      return null
    }
  }
  /** Hiệu ứng chỉ chạy khi thấy được: tab đang mở và khối nằm trong màn hình. Khách tắt thì nhớ cho lần sau. */
  function hieuUng(goc) {
    var khoa = "x365.tat." + /t365-tet-([a-z-]+)/.exec(goc.className)[1],
      thay = true
    function xet() {
      goc.toggleAttribute("data-dung", document.hidden || !thay)
    }
    new IntersectionObserver(function (ds) {
      thay = ds[ds.length - 1].isIntersecting
      xet()
    }).observe(goc)
    document.addEventListener("visibilitychange", xet)
    if (nho("localStorage", khoa) === "1") goc.setAttribute("data-tat", "true")
    goc.querySelector(P + "tat").addEventListener("click", function () {
      var tat = !goc.hasAttribute("data-tat")
      if (tat) goc.setAttribute("data-tat", "true")
      else goc.removeAttribute("data-tat")
      nho("localStorage", khoa, tat ? "1" : "0")
    })
  }
  /** Phần khách đóng được. Ghim trên web thật (data-dinh) thì ẩn tới hết phiên. */
  function dongDuoc(goc, chon, khoi, khoa) {
    khoi = goc.querySelector(P + khoi)
    khoa = "x365.tat." + khoa
    if (goc.dataset.dinh && nho("sessionStorage", khoa)) khoi.hidden = true
    goc.querySelector(chon).addEventListener("click", function () {
      khoi.hidden = true
      if (goc.dataset.dinh) nho("sessionStorage", khoa, "1")
    })
  }

  var MAU = {
    "san-pham": function (goc) {
      anhHong(goc, function () {
        return the("span", {}, [{ icon: "image-off" }, "Chưa có ảnh"])
      })
      dsNut(goc, "button" + P + "nut").forEach(function (b) {
        var cu = b.querySelector("svg"),
          chu = b.querySelector("span"),
          cho
        b.addEventListener("click", function () {
          var a = b.closest("article").querySelector("h3 a")
          clearTimeout(cho)
          if (cu.isConnected) cu.replaceWith(hinh("check"))
          chu.textContent = "Đã thêm"
          cho = setTimeout(function () {
            b.querySelector("svg").replaceWith(cu)
            chu.textContent = "Thêm vào giỏ"
          }, 1600)
          bao(b, "them-gio", {
            ma: b.dataset.ma || "",
            ten: a.textContent.trim(),
            href: a.getAttribute("href"),
          })
        })
      })
    },
    "bai-viet": function (goc) {
      anhHong(goc, function () {
        return hinh("image-off")
      })
    },
    goi: function (goc) {
      var xe = dsNut(goc, P + "xe button"),
        goi = dsNut(goc, "article")
      var nut = goi.map(function (g) {
        return g.querySelector(P + "nut")
      })
      var dang = function () {
        return xe.filter(function (b) {
          return b.getAttribute("aria-pressed") === "true"
        })[0]
      }
      xe.forEach(function (b, k) {
        b.addEventListener("click", function () {
          anChon(xe, k)
          goi.forEach(function (g) {
            g.querySelector(P + "gia").textContent = tien(JSON.parse(g.dataset.gia)[k])
          })
        })
      })
      nut.forEach(function (b, k) {
        b.addEventListener("click", function () {
          anChon(nut, k)
          nut.forEach(function (x, i) {
            x.replaceChildren(
              i === k ? "Đã chọn" : "Chọn gói này",
              hinh(i === k ? "check" : "arrow-right"),
            )
          })
          bao(b, "chon-goi", {
            id: goi[k].dataset.id,
            nhomXe: dang() ? dang().textContent.trim() : "",
          })
        })
      })
    },
    "bao-gia": function (goc) {
      var form = goc.querySelector("form"),
        gui = form.querySelector("[type=submit]"),
        goi = goc.querySelector(P + "goi"),
        dang = false
      // Hai form chép cùng một đoạn HTML trong một trang: đổi id cho khỏi trùng.
      dsNut(form, "[id]").forEach(function (o) {
        if (document.getElementById(o.id) === o) return
        var moi = "x365-" + Math.random().toString(36).slice(2, 8)
        var nhan = form.querySelector('label[for="' + o.id + '"]')
        if (nhan) nhan.htmlFor = moi
        o.id = moi
      })
      function loi(o, chu) {
        var cu = o.parentNode.querySelector(P + "loi")
        if (cu) cu.remove()
        o.setAttribute("aria-invalid", !!chu)
        o.removeAttribute("aria-describedby")
        if (!chu) return
        o.setAttribute("aria-describedby", o.id + "l")
        var p = the("p", { class: "t365__loi", id: o.id + "l" }, chu)
        if (o.type === "tel") p.setAttribute("role", "alert")
        o.after(p)
      }
      function saiSdt(v) {
        return !/^0\d{9}$/.test(v.replace(/[\s.-]/g, "").replace(/^\+84/, "0"))
      }
      var LOI_SDT = "Nhập 10 số bắt đầu bằng 0, hoặc +84 và 9 số.",
        oSdt = form.elements.sdt
      oSdt.addEventListener("blur", function () {
        // Chỉ đổi khi trạng thái đổi, để trình đọc màn hình không đọc lại câu lỗi.
        var sai = saiSdt(oSdt.value)
        if (oSdt.value && sai !== (oSdt.getAttribute("aria-invalid") === "true"))
          loi(oSdt, sai ? LOI_SDT : "")
      })
      oSdt.addEventListener("input", function () {
        if (oSdt.getAttribute("aria-invalid") === "true" && !saiSdt(oSdt.value)) loi(oSdt, "")
      })
      // Giữ focus ở ô đang gõ khi bấm nút, link, ô chọn: câu lỗi hiện ra không đẩy chỗ bấm đi mất.
      goc.addEventListener("mousedown", function (e) {
        if (e.target.closest("button, a, .t365__nhu-cau label")) e.preventDefault()
      })
      function chay(co) {
        dang = co
        gui.setAttribute("aria-disabled", co)
        gui.replaceChildren(co ? "Đang gửi" : "Nhận báo giá")
        if (co) {
          var v = hinh("loader-circle")
          v.classList.add("t365__quay")
          gui.prepend(v)
        }
      }
      function xong(so) {
        var lai = the("button", { type: "button", class: "t365__nut" }, "Gửi yêu cầu khác")
        var k = the("div", { class: "t365__xong", tabindex: "-1", role: "status" }, [
          { icon: "circle-check" },
          the("b", {}, "Đã nhận yêu cầu"),
          the("p", {}, "Nhân viên sẽ gọi số " + soDep(so) + "."),
          lai,
        ])
        lai.addEventListener("click", function () {
          form.reset()
          k.replaceWith(form)
          form.elements.ten.focus()
        })
        form.replaceWith(k)
        k.focus()
      }
      form.addEventListener("submit", function (e) {
        e.preventDefault()
        if (dang) return
        var ten = form.elements.ten,
          sdt = form.elements.sdt
        var so = sdt.value.replace(/[\s.-]/g, "").replace(/^\+84/, "0")
        loi(ten, ten.value.trim() ? "" : "Nhập tên để nhân viên tiện xưng hô")
        loi(sdt, saiSdt(so) ? LOI_SDT : "")
        var sai = form.querySelector('[aria-invalid="true"]')
        if (sai) return sai.focus()
        var hong = form.querySelector(P + "hong")
        if (hong) hong.remove()
        var tin = new FormData(form)
        tin.set("sdt", so)
        chay(true)
        // Không có action là chạy thử, không gửi đi đâu.
        var viec = form.hasAttribute("action")
          ? fetch(form.action, {
              method: "POST",
              body: tin,
              headers: { Accept: "application/json" },
            }).then(function (r) {
              if (!r.ok) throw new Error(r.status)
            })
          : new Promise(function (r) {
              setTimeout(r, 800)
            })
        viec.then(
          function () {
            chay(false)
            xong(so)
            bao(goc, "da-gui", { sdt: so })
          },
          function () {
            chay(false)
            gui.before(
              the("p", { class: "t365__hong t365__rong", role: "alert" }, [
                { icon: "triangle-alert" },
                the("span", {}, ["Chưa gửi được. Bấm gửi lại, hoặc gọi ", goi.cloneNode(true)]),
              ]),
            )
          },
        )
      })
    },
    "so-sanh": function (goc) {
      var khung = goc.querySelector("section"),
        anh = dsNut(khung, "img"),
        nhan = dsNut(khung, P + "nhan"),
        keo = khung.querySelector("input"),
        nut = khung.querySelector("button")
      function ve() {
        var x = +keo.value
        anh[1].style.clipPath = "inset(0 " + (100 - x) + "% 0 0)"
        khung.querySelector(P + "vach").style.left = x + "%"
        keo.setAttribute(
          "aria-valuetext",
          nhan[0].textContent + " " + x + "%, " + nhan[1].textContent + " " + (100 - x) + "%",
        )
      }
      function toi(e) {
        var o = khung.getBoundingClientRect()
        keo.value = Math.round(((e.clientX - o.left) / o.width) * 100)
        ve()
      }
      keo.addEventListener("input", ve)
      khung.addEventListener("pointerdown", function (e) {
        if (e.button || e.target.closest("button")) return
        khung.setPointerCapture(e.pointerId)
        toi(e)
      })
      khung.addEventListener("pointermove", function (e) {
        if (khung.hasPointerCapture(e.pointerId)) toi(e)
      })
      nut.addEventListener("click", function () {
        ;["src", "alt"].forEach(function (k) {
          var t = anh[0].getAttribute(k)
          anh[0].setAttribute(k, anh[1].getAttribute(k))
          anh[1].setAttribute(k, t)
        })
        var c = nhan[0].textContent
        nhan[0].textContent = nhan[1].textContent
        nhan[1].textContent = c
        nut.setAttribute("aria-pressed", nut.getAttribute("aria-pressed") !== "true")
        ve()
      })
    },
    "bo-anh": function (goc) {
      var bo = JSON.parse(goc.dataset.bo),
        khung = goc.querySelector("section"),
        xe = dsNut(khung, "nav button"),
        lon = khung.querySelector(P + "lon"),
        nho = khung.querySelector(P + "nho"),
        dang = 0,
        so = 0,
        to = null
      function ve() {
        var ds = bo[dang].anh,
          a = ds[so]
        anChon(xe, dang)
        lon.setAttribute("aria-label", "Xem to: " + a.alt)
        lon.querySelector("img").src = a.src
        lon.querySelector("span").lastChild.textContent = so + 1 + "/" + ds.length
        anChon(dsNut(nho, "button"), so)
        if (!to) return
        to.querySelector("img").src = a.src
        to.querySelector("img").alt = a.alt
        to.querySelector("p").textContent = so + 1 + "/" + ds.length + ". " + a.alt
      }
      function lamNho() {
        nho.replaceChildren.apply(
          nho,
          bo[dang].anh.map(function (a, k) {
            var b = the(
              "button",
              { type: "button", "aria-label": "Ảnh " + (k + 1) + ": " + a.alt },
              the("img", { src: a.src, alt: "" }),
            )
            b.addEventListener("click", function () {
              so = k
              ve()
            })
            return b
          }),
        )
      }
      function di(d) {
        var n = bo[dang].anh.length
        so = (so + d + n) % n
        ve()
      }
      function dong() {
        to.remove()
        to = null
        khung.inert = false
        lon.focus({ preventScroll: true })
      }
      function nut(lop, ten, icon, viec) {
        var b = the(
          "button",
          { type: "button", class: "t365__" + lop, "aria-label": ten },
          { icon: icon },
        )
        b.addEventListener("click", viec)
        return b
      }
      xe.forEach(function (b, k) {
        b.addEventListener("click", function () {
          dang = k
          so = 0
          lamNho()
          ve()
        })
      })
      lon.addEventListener("click", function () {
        to = the(
          "div",
          {
            class: "t365__xem",
            role: "dialog",
            "aria-modal": "true",
            "aria-label": "Xem ảnh to",
            tabindex: "-1",
          },
          [the("img"), the("p", { role: "status" }), nut("dong", "Đóng", "x", dong)].concat(
            bo[dang].anh.length > 1
              ? [
                  nut("lui", "Ảnh trước", "chevron-left", function () {
                    di(-1)
                  }),
                  nut("toi", "Ảnh sau", "chevron-right", function () {
                    di(1)
                  }),
                ]
              : [],
          ),
        )
        to.addEventListener("keydown", function (e) {
          if (e.key === "Escape") {
            e.preventDefault()
            e.stopPropagation()
            dong()
          } else if (e.key === "ArrowRight") di(1)
          else if (e.key === "ArrowLeft") di(-1)
          else if (e.key === "Tab") {
            // Giữ phím Tab trong khung ảnh to.
            var ds = dsNut(to, "button"),
              cho = ds.indexOf(document.activeElement)
            e.preventDefault()
            ds[(cho + (e.shiftKey ? -1 : 1) + ds.length) % ds.length].focus()
          }
        })
        goc.append(to)
        khung.inert = true
        ve()
        to.focus({ preventScroll: true })
      })
      lamNho()
      ve()
    },
    "trang-chu": locNhom,
    "chi-nhanh": locNhom,
    "danh-muc": function (goc) {
      var form = goc.querySelector("form"),
        o = goc.querySelector("aside"),
        mo = goc.querySelector(P + "mo"),
        luoi = goc.querySelector(P + "luoi"),
        the1 = dsNut(luoi, P + "sp")
      mo.addEventListener("click", function () {
        var k = o.dataset.mo !== "true"
        o.dataset.mo = k
        mo.setAttribute("aria-expanded", k)
      })
      function loc() {
        // Có action thì máy chủ lọc.
        if (form.hasAttribute("action")) return form.requestSubmit()
        var hang = dsNut(o, '[type="checkbox"]:checked').map(function (x) {
          return x.value
        })
        var chon = o.querySelector('[type="radio"]:checked')
        var g = ((chon && chon.dataset.gia) || "0,0").split(",").map(Number)
        var xep = form.elements.xep.value,
          n = 0
        the1.forEach(function (s) {
          var gia = +s.dataset.gia
          s.hidden = !(
            (!hang.length || hang.indexOf(s.dataset.hang) >= 0) &&
            (!g[1] || (gia && gia >= g[0] && gia < g[1]))
          )
          if (!s.hidden) n++
        })
        var ds = the1.slice()
        if (xep)
          ds.sort(function (a, b) {
            return ((a.dataset.gia || 0) * 1 || 1e12) - ((b.dataset.gia || 0) * 1 || 1e12)
          })
        if (xep === "giam") ds.reverse()
        luoi.append.apply(luoi, ds)
        luoi.hidden = !n
        goc.querySelector(P + "het").hidden = !!n
        form.querySelector('[role="status"]').textContent = n + " sản phẩm"
      }
      form.addEventListener("change", loc)
      dsNut(goc, P + "bo").forEach(function (b) {
        b.addEventListener("click", function () {
          dsNut(o, "input").forEach(function (x) {
            x.checked = x.type === "radio" && x.value === "0"
          })
          loc()
        })
      })
    },
    "chi-tiet": function (goc) {
      var lon = goc.querySelector(P + "anh > img"),
        nho = dsNut(goc, P + "nho button"),
        loai = dsNut(goc, P + "loai button")
      nho.forEach(function (b, k) {
        b.addEventListener("click", function () {
          anChon(nho, k)
          lon.src = b.querySelector("img").src
          lon.alt = b.getAttribute("aria-label").replace(/^[^:]*: /, "")
        })
      })
      loai.forEach(function (b, k) {
        b.addEventListener("click", function () {
          anChon(loai, k)
          goc.querySelector(P + "tin " + P + "gia").textContent = tien(+b.dataset.gia)
        })
      })
    },
    "gio-hang": function (goc) {
      var tin = goc.querySelector(P + "bao"),
        ds = goc.querySelector("ul"),
        cot = goc.querySelector(P + "cot")
      function tinh() {
        var tong = 0
        var dong = dsNut(ds, "li").map(function (d) {
          var so = +d.querySelector("b").textContent
          tong += so * d.dataset.gia
          d.querySelector(P + "gia").textContent = tien(so * d.dataset.gia)
          d.querySelector("button").disabled = so < 2
          return { ma: d.dataset.ma, so: so }
        })
        goc.querySelector(P + "tong").textContent = tien(tong)
        cot.hidden = !dong.length
        goc.querySelector(P + "trong").hidden = !!dong.length
        bao(goc, "doi-gio", { dong: dong })
      }
      ds.addEventListener("click", function (e) {
        var b = e.target.closest("button")
        if (!b) return
        var d = b.closest("li"),
          so = d.querySelector("b")
        if (!b.matches(P + "xoa")) {
          var them = b === d.querySelector("button") ? -1 : 1
          so.textContent = Math.min(99, Math.max(1, +so.textContent + them))
          return tinh()
        }
        var sau = d.nextElementSibling
        var lai = the("button", { type: "button", class: "t365__nut" }, "Hoàn tác")
        lai.addEventListener("click", function () {
          ds.insertBefore(d, sau && sau.parentNode === ds ? sau : null)
          tin.hidden = true
          tinh()
          d.querySelector(P + "xoa").focus()
        })
        d.remove()
        tin.replaceChildren(
          the("span", {}, "Đã bỏ " + d.querySelector("h2").textContent.trim()),
          lai,
        )
        tin.hidden = false
        tin.focus()
        tinh()
      })
    },
    "tim-kiem": function (goc) {
      var form = goc.querySelector("form"),
        o = form.elements.q,
        phan = dsNut(goc, "section")
      function thuong(s) {
        return s
          .toLowerCase()
          .normalize("NFD")
          .replace(/[\u0300-\u036f]/g, "")
          .replace(/đ/g, "d")
      }
      function tim() {
        var tu = thuong(o.value).split(/\s+/)
        var dem = phan.slice(0, 2).map(function (p) {
          var n = dsNut(p, P + "sp, li").filter(function (x) {
            var ten = thuong(x.querySelector("h3").textContent)
            x.hidden = !tu.every(function (t) {
              return ten.indexOf(t) >= 0
            })
            return !x.hidden
          }).length
          p.hidden = !n
          return n
        })
        phan[2].hidden = dem[0] + dem[1] > 0
        goc.querySelector(P + "dem").textContent = dem[0] + " sản phẩm, " + dem[1] + " bài viết"
      }
      var that = form.hasAttribute("action")
      if (!that) {
        o.addEventListener("input", tim)
        form.addEventListener("submit", function (e) {
          e.preventDefault()
        })
      }
      dsNut(goc, P + "goi-y button").forEach(function (b) {
        b.addEventListener("click", function () {
          o.value = b.textContent.trim()
          if (that) form.requestSubmit()
          else tim()
        })
      })
    },
    "truoc-sau": function (goc) {
      dsNut(goc, "input").forEach(function (o) {
        o.addEventListener("input", function () {
          o.closest("figure").style.setProperty("--x", o.value + "%")
          o.setAttribute("aria-valuetext", "Trước " + o.value + "%")
        })
      })
    },
    video: function (goc) {
      var lon = goc.querySelector(P + "lon"),
        ds = dsNut(goc, "ul button")
      function phat(k) {
        var b = ds[k],
          d = b.dataset
        anChon(ds, k)
        lon.replaceChildren(
          d.youtube
            ? the("iframe", {
                src: "https://www.youtube-nocookie.com/embed/" + d.youtube + "?autoplay=1",
                title: d.ten,
                allow: "autoplay; fullscreen",
              })
            : the("video", {
                src: d.video,
                poster: b.querySelector("img").src,
                controls: "",
                autoplay: "",
                playsinline: "",
                "aria-label": d.ten,
              }),
        )
      }
      lon.querySelector("button").addEventListener("click", function () {
        phat(0)
      })
      ds.forEach(function (b, k) {
        b.addEventListener("click", function () {
          phat(k)
        })
      })
    },
    "chon-xe": function (goc) {
      var xe = JSON.parse(goc.dataset.xe),
        form = goc.querySelector("form"),
        o = form.elements,
        tin = form.querySelector('[role="status"]')
      function tim(ds, ten) {
        return ds.filter(function (x) {
          return x.ten === ten
        })[0]
      }
      function dien(s, ds) {
        while (s.options.length > 1) s.remove(1)
        ds.forEach(function (t) {
          s.append(the("option", {}, t))
        })
        s.disabled = !ds.length
      }
      form.addEventListener("change", function (e) {
        var h = tim(xe, o.hang.value),
          dong = h ? h.dong : []
        if (e.target === o.hang)
          dien(
            o.dong,
            dong.map(function (d) {
              return d.ten
            }),
          )
        var d = tim(dong, o.dong.value)
        if (e.target !== o.nam) dien(o.nam, d ? d.nam : [])
        tin.textContent = ""
      })
      form.addEventListener("submit", function (e) {
        if (form.hasAttribute("action")) return
        e.preventDefault()
        tin.textContent = "Đang xem món cho " + [o.hang.value, o.dong.value, o.nam.value].join(" ")
      })
    },
    "tet-dem-nguoc": function (goc) {
      demNguoc(goc, goc.querySelector("h2"))
    },
    "tet-li-xi": function (goc) {
      var nut = goc.querySelector("button"),
        loc = dsNut(goc, P + "thiep > div"),
        so = 0
      nut.addEventListener("click", function () {
        var mo = goc.toggleAttribute("data-mo")
        if (!mo) so = (so + 1) % loc.length
        loc.forEach(function (l, i) {
          l.hidden = !mo || i !== so
        })
        nut.setAttribute("aria-expanded", mo)
        nut.querySelector(P + "ten").textContent = mo ? "Bóc bao khác" : "Mở lì xì"
      })
    },
    "tet-nen": function (goc) {
      var nut = dsNut(goc, P + "doi button")
      nut.forEach(function (b, k) {
        b.addEventListener("click", function () {
          anChon(nut, k)
          goc.dataset.hoa = k ? "dao" : "mai"
        })
      })
    },
    "tet-thiep": function (goc) {
      var ten = goc.querySelector("h2 b"),
        nut = goc.querySelector("button"),
        tin = goc.querySelector('[role="status"]')
      goc.querySelector("input").addEventListener("input", function (e) {
        ten.textContent = e.target.value
      })
      nut.addEventListener("click", function () {
        var chu = dsNut(goc, P + "loi p").map(function (p) {
          return p.textContent
        })
        Promise.resolve()
          .then(function () {
            return navigator.clipboard.writeText(
              ["Kính gửi " + ten.textContent + ","].concat(chu).join("\n"),
            )
          })
          .then(
            function () {
              nut.querySelector("svg").replaceWith(hinh("check"))
              tin.textContent = "Đã chép, dán vào Zalo để gửi"
            },
            function () {
              tin.textContent = "Trình duyệt chặn chép. Bôi đen lời chúc rồi chép tay."
            },
          )
      })
    },
    "tet-hoa-roi": function (goc) {
      hieuUng(goc)
      var nut = dsNut(goc, P + "doi button")
      nut.forEach(function (b, k) {
        b.addEventListener("click", function () {
          anChon(nut, k)
          goc.dataset.hoa = b.dataset.id
        })
      })
    },
    "tet-phao-hoa": hieuUng,
    "tet-den-long": hieuUng,
    "tet-de": hieuUng,
    "tet-anh-vang": hieuUng,
    "tet-xu-roi": function (goc) {
      hieuUng(goc)
      goc.querySelector(P + "nhan").addEventListener("click", function () {
        var lop = goc.querySelector(P + "lop"),
          moi = lop.cloneNode(true)
        moi.setAttribute("data-roi", "true")
        lop.replaceWith(moi)
        goc.querySelector(P + "chuc span").hidden = false
      })
    },
    "tet-uu-dai": locNhom,
    "tet-thanh-uu-dai": function (goc) {
      demNguoc(goc, goc.querySelector("p"))
      dongDuoc(goc, "button", "thanh", "thanh-uu-dai")
    },
    "tet-combo": function (goc) {
      var moc = dsNut(goc, "[data-viec]"),
        o = dsNut(goc, "input")
      function tinh() {
        var chon = o.filter(function (x) {
          return x.checked
        })
        goc.querySelector(P + "so").textContent = chon.length + " việc"
        goc.querySelector(P + "phieu strong").textContent =
          String(
            chon.reduce(function (t, x) {
              return t + +x.dataset.gia
            }, 0),
          ).replace(/\B(?=(\d{3})+$)/g, ".") + " đ"
      }
      moc.forEach(function (b, k) {
        b.addEventListener("click", function () {
          anChon(moc, k)
          var viec = b.dataset.viec.split(",")
          o.forEach(function (x, i) {
            x.checked = viec.indexOf(String(i)) >= 0
          })
          tinh()
        })
      })
      goc.addEventListener("change", tinh)
    },
    "tet-lich-chi-nhanh": function (goc) {
      var nut = dsNut(goc, P + "ngay button")
      nut.forEach(function (b, k) {
        b.addEventListener("click", function () {
          anChon(nut, k)
          dsNut(goc, "li").forEach(function (li) {
            dsNut(li, P + "gio b").forEach(function (g, i) {
              g.hidden = i !== k
            })
            dsNut(li, "i").forEach(function (o, i) {
              o.toggleAttribute("data-chon", i === k)
            })
          })
        })
      })
    },
    "tet-hop-chao": function (goc) {
      var hop = goc.querySelector(P + "hop"),
        nut = goc.querySelector(P + "mo")
      function dat(mo) {
        hop.hidden = !mo
        nut.setAttribute("aria-expanded", mo)
      }
      function gap() {
        dat(false)
        nut.focus()
      }
      nut.addEventListener("click", function () {
        dat(hop.hidden)
      })
      goc.querySelector(P + "gap").addEventListener("click", gap)
      goc.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && !hop.hidden) gap()
      })
      dongDuoc(goc, P + "an", "goc", "hop-chao")
    },
  }
  /** Gắn cho các mẫu chưa gắn. Chèn mẫu vào trang sau khi tải (AJAX) thì gọi lại x365.chay(). */
  function chay(goc) {
    for (var ten in MAU)
      dsNut(
        goc && goc.querySelectorAll ? goc : document,
        ".t365-" + ten + ":not([data-san])",
      ).forEach(function (e) {
        e.setAttribute("data-san", "")
        MAU[ten](e)
      })
  }
  window.x365 = { chay: chay }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", chay)
  else chay()
})()
