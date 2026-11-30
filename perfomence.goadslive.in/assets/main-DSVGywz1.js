(function () {
  const E = document.createElement("link").relList;
  if (E && E.supports && E.supports("modulepreload")) return;
  for (const n of document.querySelectorAll('link[rel="modulepreload"]')) y(n);
  new MutationObserver((n) => {
    for (const d of n)
      if (d.type === "childList")
        for (const x of d.addedNodes)
          x.tagName === "LINK" && x.rel === "modulepreload" && y(x);
  }).observe(document, { childList: !0, subtree: !0 });
  function A(n) {
    const d = {};
    return (
      n.integrity && (d.integrity = n.integrity),
      n.referrerPolicy && (d.referrerPolicy = n.referrerPolicy),
      n.crossOrigin === "use-credentials"
        ? (d.credentials = "include")
        : n.crossOrigin === "anonymous"
          ? (d.credentials = "omit")
          : (d.credentials = "same-origin"),
      d
    );
  }
  function y(n) {
    if (n.ep) return;
    n.ep = !0;
    const d = A(n);
    fetch(n.href, d);
  }
})();
document.addEventListener("DOMContentLoaded", () => {
  const C = document.querySelector(".style_close__JBXWG"),
    E = document.querySelector(".style_topbar__3UyhD");
  C &&
    E &&
    C.addEventListener("click", () => {
      E.style.display = "none";
    });
  const A = document.querySelector(".style_courseDropdown__k2ZrP"),
    y = document.querySelector(".style_dropdownContainer__lEdKO"),
    n = document.querySelector(".style_navbarDropdownOverlay__1Z0um"),
    d = document.querySelectorAll(".style_dropdownToggle__BmzqH");
  if (A && y) {
    const t = (o) => {
      o === void 0
        ? (y.classList.toggle("dropdown-active"),
          n && n.classList.toggle("dropdown-active"))
        : o
          ? (y.classList.add("dropdown-active"),
            n && n.classList.add("dropdown-active"))
          : (y.classList.remove("dropdown-active"),
            n && n.classList.remove("dropdown-active"));
    };
    d.forEach((o) => {
      o.addEventListener("click", (s) => {
        s.stopPropagation(), t();
      });
    }),
      n && n.addEventListener("click", () => t(!1));
    const e = document.querySelectorAll(".style_megaMenuTab__34r6T li");
    e.forEach((o, s) => {
      o.addEventListener("mouseenter", () => {
        e.forEach((r) => r.classList.remove("style_active__P3crq")),
          o.classList.add("style_active__P3crq");

      }),
        o.addEventListener("click", () => {
          e.forEach((r) => r.classList.remove("style_active__P3crq")),
            o.classList.add("style_active__P3crq");
        });
    });
  }
  const x = document.querySelectorAll(".style_hamburgerMenu__eZyEy"),
    h = document.querySelector(".style_dropdownMenu__zxBCs"),
    v = document.querySelector(".style_navbarQuickOverlay__HX_kH");
  if (h) {
    const t = () => {
      h.classList.contains("dropdown-active")
        ? (h.classList.remove("dropdown-active"),
          v && v.classList.remove("dropdown-active"))
        : (h.classList.add("dropdown-active"),
          v && v.classList.add("dropdown-active"));
    };
    x.forEach((e) => {
      e.addEventListener("click", (o) => {
        o.stopPropagation(), t();
      });
    }),
      v &&
      v.addEventListener("click", () => {
        h.classList.remove("dropdown-active"),
          v.classList.remove("dropdown-active");
      });
  }
  document.addEventListener("click", (t) => {
    y &&
      !A.contains(t.target) &&
      (y.classList.remove("dropdown-active"),
        n && n.classList.remove("dropdown-active")),
      h &&
      !h.contains(t.target) &&
      !t.target.closest(".style_hamburgerMenu__eZyEy") &&
      (h.classList.remove("dropdown-active"),
        v && v.classList.remove("dropdown-active"));
  });
  const O = document.querySelector(".style_brandRow__m0R_Q");
  O &&
    (O.classList.add("marquee-track"),
      Array.from(O.children).forEach((e) => {
        const o = e.cloneNode(!0);
        O.appendChild(o);
      }));
  const T = document.querySelectorAll("[data-parallax-strength]");
  T.length > 0 &&
    window.addEventListener("mousemove", (t) => {
      const { clientX: e, clientY: o } = t,
        s = window.innerWidth / 2,
        r = window.innerHeight / 2,
        f = (e - s) / s,
        u = (o - r) / r;
      T.forEach((l) => {
        const c = parseFloat(l.getAttribute("data-parallax-strength") || 0.1),
          i = f * c * 25,
          S = u * c * 25;
        l.style.transform = "translate(" + i + "px, " + S + "px)";
      });
    });
  const w = document.getElementById("serviceDropdownToggle"),
    b = document.getElementById("serviceDropdownContent"),
    M = document.querySelector(".service-dropdown-label"),
    H = document.querySelectorAll(
      '.service-checkbox-item input[type="checkbox"]'
    );
  if (w && b) {
    w.addEventListener("click", (e) => {
      e.stopPropagation(),
        b.classList.contains("show")
          ? (b.classList.remove("show"), w.classList.remove("active"))
          : (b.classList.add("show"), w.classList.add("active"));
    }),
      w.addEventListener("keydown", (e) => {
        (e.key === "Enter" || e.key === " ") && (e.preventDefault(), w.click());
      }),
      b.addEventListener("click", (e) => {
        e.stopPropagation();
      }),
      document.addEventListener("click", () => {
        b.classList.remove("show"), w.classList.remove("active");
      });
    const t = () => {
      const e = [];
      H.forEach((o) => {
        o.checked &&
          e.push(o.value === "Google Ads" ? "Google Ads" : "Meta Ads");
      }),
        M &&
        (M.textContent = e.length > 0 ? e.join(", ") : "--Select Services--");
    };
    H.forEach((e) => {
      e.addEventListener("change", t);
    }),
      t();
  }
  const P = document.querySelector(".digivirus-partners-section"),
    B = document.querySelectorAll(".elementor-element-6188106 .e-child");
  P &&
    B.length > 0 &&
    (P.addEventListener("mousemove", (t) => {
      const e = P.getBoundingClientRect(),
        o = (t.clientX - e.left) / e.width - 0.5,
        s = (t.clientY - e.top) / e.height - 0.5;
      B.forEach((r, f) => {
        const u = 1 + (f % 3) * 0.25,
          l = -o * 18 * u,
          c = -s * 10 * u;
        r.style.setProperty("--translateX", `${l.toFixed(2)}px`),
          r.style.setProperty("--translateY", `${c.toFixed(2)}px`),
          (r.style.transform = `translateX(${l.toFixed(
            2
          )}px) translateY(${c.toFixed(2)}px)`);
      });
    }),
      P.addEventListener("mouseleave", () => {
        B.forEach((t) => {
          t.style.transform = "";
        });
      }));
  const L = document.getElementById("dvFaqWidget");
  if (L) {
    let i = function (p, _ = !1) {
      l = (p + t.length) % t.length;
      const k = t[l];
      _
        ? (o.classList.add("is-switching"),
          setTimeout(() => {
            (s.textContent = k.dataset.q),
              (r.textContent = k.dataset.a),
              o.classList.remove("is-switching");
          }, 120))
        : ((s.textContent = k.dataset.q), (r.textContent = k.dataset.a));
    },
      S = function (p, _) {
        if (e.classList.contains("is-open")) {
          i(p, !0);
          return;
        }
        (u = _ || null),
          i(p, !1),
          (e.hidden = !1),
          requestAnimationFrame(() => e.classList.add("is-open")),
          f && f.focus(),
          (c = (k) => {
            k.key === "Escape" && q();
          }),
          document.addEventListener("keydown", c);
      },
      q = function () {
        e.classList.remove("is-open"),
          setTimeout(() => {
            (e.hidden = !0), u && u.focus();
          }, 180),
          c && (document.removeEventListener("keydown", c), (c = null));
      };
    var R = i,
      X = S,
      W = q;
    const t = Array.from(L.querySelectorAll(".dv-q")),
      e = L.querySelector("[data-modal]"),
      o = L.querySelector(".dv-dialog"),
      s = L.querySelector("#dvFaqTitle"),
      r = L.querySelector("#dvFaqBody"),
      f = L.querySelector("[data-close]");
    let u = null,
      l = 0,
      c = null;
    L.addEventListener("click", (p) => {
      const _ = p.target.closest(".dv-q");
      if (_) return S(t.indexOf(_), _);
      if (p.target === e || p.target.closest("[data-close]")) return q();
      if (p.target.closest("[data-prev]")) return i(l - 1, !0);
      if (p.target.closest("[data-next]")) return i(l + 1, !0);
    });
  }
  const F = document.querySelectorAll("#services .scroll-animation");
  if (F.length > 0) {
    let t = !1;
    window.addEventListener(
      "scroll",
      () => {
        t ||
          (window.requestAnimationFrame(() => {
            const e = document.getElementById("services");
            if (e && window.innerWidth > 991) {
              const o = e.getBoundingClientRect();
              if (o.top < window.innerHeight && o.bottom > 0) {
                const r =
                  ((window.innerHeight - o.top) /
                    (window.innerHeight + o.height) -
                    0.5) *
                  36;
                F.forEach((f, u) => {
                  const c = u % 2 === 0 ? -r : r;
                  f.style.transform = `translateX(${c.toFixed(1)}px)`;
                });
              }
            }
            t = !1;
          }),
            (t = !0));
      },
      { passive: !0 }
    );
  }
  const m = document.getElementById("dmc_lead_form"),
    g =
      document.getElementById("dmc_submit_btn") ||
      (m ? m.querySelector('button[type="submit"]') : null),
    a = document.getElementById("dmc_form_alert"),
    I =
      window.GOOGLE_SHEET_WEBAPP_URL ||
      "https://script.google.com/macros/s/AKfycbwTJUa5LkPikBKyFnNUuSHGSlMjUOeFDwhL-fCCxKzmS03QLHW_w4yPQsiomnYkMxXo/exec";
  m &&
    m.addEventListener("submit", async function (t) {
      var f, u, l, c;
      t.preventDefault();
      const e = Array.from(
        m.querySelectorAll('input[name="services"]:checked')
      ),
        o = e.map((i) => i.value).join(", ");
      if (e.length === 0) {
        a &&
          ((a.style.display = "block"),
            (a.style.background = "#fee2e2"),
            (a.style.color = "#b91c1c"),
            (a.style.border = "1px solid #f87171"),
            (a.textContent =
              "Please select at least one service (Google Ads or Meta Ads)."));
        return;
      }
      const s = {
        name:
          ((f = (m.querySelector('input[name="name"]') || {}).value) == null
            ? void 0
            : f.trim()) || "",
        phone: `${(m.querySelector('select[name="country_code"]') || {}).value || "+91"
          } ${((u = (m.querySelector('input[name="phone_number"]') || {}).value) ==
            null
            ? void 0
            : u.trim()) || ""
          }`,
        email:
          ((l = (m.querySelector('input[name="email"]') || {}).value) == null
            ? void 0
            : l.trim()) || "",
        services: o,
        city:
          ((c = (m.querySelector('input[name="city"]') || {}).value) == null
            ? void 0
            : c.trim()) || "",
        marketing_budget:
          (m.querySelector('select[name="marketing_budget"]') || {}).value ||
          "",
        source: window.location.href,
        timestamp: new Date().toLocaleString("en-IN", {
          timeZone: "Asia/Kolkata",
        }),
      };
      g && g.innerHTML,
        g &&
        ((g.disabled = !0),
          (g.innerHTML =
            '<span style="display:inline-block; width:14px; height:14px; border:2px solid #fff; border-top-color:transparent; border-radius:50%; animation:spin 0.7s linear infinite; vertical-align:middle; margin-right:8px;"></span> Submitting...')),
        a && (a.style.display = "none");
      try {
        const i = JSON.parse(localStorage.getItem("goadslive_leads") || "[]");
        i.unshift(s),
          localStorage.setItem(
            "goadslive_leads",
            JSON.stringify(i.slice(0, 100))
          ),
          localStorage.setItem("goadslive_latest_lead", JSON.stringify(s));
      } catch (i) {
        console.warn("LocalStorage save failed:", i);
      }
      if (I.startsWith("http"))
        try {
          const i = fetch(I, {
            method: "POST",
            mode: "no-cors",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(s),
          }),
            S = new Promise((q) => setTimeout(q, 1500));
          await Promise.race([i, S]);
        } catch (i) {
          console.error("Submission error to Google Sheet Web App:", i);
        }
      else
        console.info(
          "Google Sheet Web App URL is not set yet in main.js. Lead safely saved to localStorage:",
          s
        );
      try {
        (window.dataLayer = window.dataLayer || []),
          window.dataLayer.push({
            event: "lead_form_submitted",
            lead_services: s.services,
            lead_city: s.city,
            lead_budget: s.marketing_budget,
          });
      } catch { }
      const r = `/thank-you.html?name=${encodeURIComponent(
        s.name
      )}&service=${encodeURIComponent(s.services)}&phone=${encodeURIComponent(
        s.phone
      )}`;
      a &&
        ((a.style.display = "block"),
          (a.style.background = "#dcfce7"),
          (a.style.color = "#15803d"),
          (a.style.border = "1px solid #86efac"),
          (a.innerHTML = `✓ Thank you, <strong>${s.name}</strong>! Redirecting to confirmation page... <a href="${r}" style="color:#15803d; text-decoration:underline; font-weight:bold;">Click here if not redirected</a>.`)),
        g &&
        ((g.innerHTML = "✓ Confirmed! Redirecting..."),
          (g.style.background = "#15803d"),
          (g.style.borderColor = "#15803d")),
        setTimeout(() => {
          window.location.href = r;
        }, 750);
    }),
    document.addEventListener(
      "click",
      function (t) {
        const e = t.target.closest(
          'a[href*="wa.me"], a[href*="whatsapp.com"], .float-btn.whatsapp'
        );
        e &&
          ((window.dataLayer = window.dataLayer || []),
            window.dataLayer.push({
              event: "whatsapp_click",
              click_text: "WhatsApp",
              click_url: e.href,
              button_id: e.id || "floatWaBtn",
              button_location: e.classList.contains("float-btn")
                ? "floating_corner"
                : "page_element",
            }));
      },
      !0
    );
});
