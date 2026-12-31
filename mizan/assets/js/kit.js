/* حَبَّة — site behaviour. No dependencies. */
(function () {
  "use strict";

  var WA = (window.SITE && window.SITE.wa) || "201022679250"; // per-site, injected by build.mjs
  var CART_KEY = "habba-cart-v1";

  /* ---------- helpers ---------- */
  function $(s, c) { return (c || document).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }
  var AR_DIGITS = "٠١٢٣٤٥٦٧٨٩";
  function ar(x) { return String(x).replace(/[0-9]/g, function (d) { return AR_DIGITS[+d]; }); }
  function money(n) { return ar(n.toLocaleString("en-US").replace(/,/g, "٬")) + " ج.م"; }
  function waLink(text) { return "https://wa.me/" + WA + "?text=" + encodeURIComponent(text); }

  /* ---------- header state ---------- */
  var head = $("#siteHead");
  if (head) {
    var onScroll = function () {
      head.classList.toggle("is-stuck", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------- mobile nav ---------- */
  var burger = $("#burger"), nav = $("#nav");
  if (burger && nav) {
    burger.addEventListener("click", function () {
      var open = burger.getAttribute("aria-expanded") === "true";
      burger.setAttribute("aria-expanded", String(!open));
      nav.classList.toggle("is-open", !open);
      document.body.style.overflow = !open ? "hidden" : "";
    });
    $$("a", nav).forEach(function (a) {
      a.addEventListener("click", function () {
        burger.setAttribute("aria-expanded", "false");
        nav.classList.remove("is-open");
        document.body.style.overflow = "";
      });
    });
  }

  /* ---------- reveal on scroll ---------- */
  var reveals = $$(".reveal");
  if (reveals.length) {
    if (!("IntersectionObserver" in window)) {
      reveals.forEach(function (el) { el.classList.add("in"); });
    } else {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
        });
      }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
      reveals.forEach(function (el) { io.observe(el); });
    }
  }

  /* ---------- menu filters ---------- */
  var chips = $$(".chip[data-filter]");
  if (chips.length) {
    chips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        var f = chip.getAttribute("data-filter");
        chips.forEach(function (c) { c.setAttribute("aria-pressed", String(c === chip)); });
        $$(".menu-block[data-cat]").forEach(function (block) {
          block.hidden = !(f === "all" || block.getAttribute("data-cat") === f);
        });
      });
    });
  }

  /* ---------- cart ---------- */
  function readCart() {
    try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; } catch (e) { return []; }
  }
  function writeCart(items) {
    try { localStorage.setItem(CART_KEY, JSON.stringify(items)); } catch (e) {}
    paintCart();
  }

  var drawer = $("#cartDrawer"), scrim = $("#scrim"), cartBody = $("#cartBody"),
      cartTotal = $("#cartTotal"), cartCount = $("#cartCount"), cartWa = $("#cartWa");

  function paintCart() {
    var items = readCart();
    var count = items.reduce(function (n, i) { return n + i.qty; }, 0);
    if (cartCount) {
      cartCount.textContent = ar(count);
      cartCount.hidden = count === 0;
    }
    if (!cartBody) return;
    if (!items.length) {
      cartBody.innerHTML = '<p class="empty">السلة فاضية. اختار بن من القائمة وابدأ طلبك.</p>';
      if (cartTotal) cartTotal.textContent = money(0);
      if (cartWa) cartWa.setAttribute("href", waLink("مرحبًا حَبَّة، عايز أستشير في اختيار البن."));
      return;
    }
    cartBody.innerHTML = items.map(function (it, idx) {
      return '<div class="cart-item">' +
        '<div><div class="ci-name">' + it.name + '</div>' +
        '<div class="ci-meta">' + it.weight + " · " + it.grind + '</div>' +
        '<div class="qty" data-idx="' + idx + '">' +
          '<button type="button" data-q="-1" aria-label="تقليل الكمية">−</button>' +
          "<span>" + ar(it.qty) + "</span>" +
          '<button type="button" data-q="1" aria-label="زيادة الكمية">+</button>' +
        "</div></div>" +
        '<div class="ci-price">' + money(it.price * it.qty) + "</div>" +
      "</div>";
    }).join("");

    var total = items.reduce(function (n, i) { return n + i.price * i.qty; }, 0);
    if (cartTotal) cartTotal.textContent = money(total);

    var lines = ["مرحبًا حَبَّة 👋", "عايز أطلب:", ""];
    items.forEach(function (it) {
      lines.push("• " + it.name + " — " + it.weight + " / " + it.grind + " × " + it.qty + " = " + money(it.price * it.qty));
    });
    lines.push("", "الإجمالي: " + money(total), "", "الاسم: ", "العنوان: ", "ميعاد التوصيل المناسب: ");
    if (cartWa) cartWa.setAttribute("href", waLink(lines.join("\n")));

    $$(".qty button", cartBody).forEach(function (btn) {
      btn.addEventListener("click", function () {
        var idx = Number(btn.parentNode.getAttribute("data-idx"));
        var delta = Number(btn.getAttribute("data-q"));
        var list = readCart();
        if (!list[idx]) return;
        list[idx].qty += delta;
        if (list[idx].qty < 1) list.splice(idx, 1);
        writeCart(list);
      });
    });
  }

  function openCart(open) {
    if (!drawer) return;
    drawer.classList.toggle("is-open", open);
    if (scrim) scrim.classList.toggle("is-open", open);
    drawer.setAttribute("aria-hidden", String(!open));
    document.body.style.overflow = open ? "hidden" : "";
  }

  if (drawer) {
    $$("[data-open-cart]").forEach(function (b) {
      b.addEventListener("click", function (e) { e.preventDefault(); paintCart(); openCart(true); });
    });
    $$("[data-close-cart]").forEach(function (b) {
      b.addEventListener("click", function () { openCart(false); });
    });
    if (scrim) scrim.addEventListener("click", function () { openCart(false); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") openCart(false);
    });
    paintCart();
  }

  /* ---------- add to cart ---------- */
  $$("[data-add]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var card = btn.closest(".prod");
      if (!card) return;
      var weightSel = $('[data-role="weight"]', card);
      var grindSel = $('[data-role="grind"]', card);
      var opt = weightSel ? weightSel.options[weightSel.selectedIndex] : null;
      var item = {
        id: card.getAttribute("data-id") + "-" + (opt ? opt.value : "250"),
        name: card.getAttribute("data-name"),
        weight: opt ? opt.value : "250 جم",
        grind: grindSel ? grindSel.value : "حبوب كاملة",
        price: opt ? Number(opt.getAttribute("data-price")) : 0,
        qty: 1
      };
      var list = readCart();
      var found = list.filter(function (i) { return i.id === item.id; })[0];
      if (found) { found.qty += 1; } else { list.push(item); }
      writeCart(list);
      btn.textContent = "اتضاف ✓";
      setTimeout(function () { btn.textContent = "أضف للطلب"; }, 1400);
    });
  });

  /* ---------- price updates on weight change ---------- */
  $$(".prod").forEach(function (card) {
    var sel = $('[data-role="weight"]', card);
    var out = $('[data-role="price"]', card);
    if (!sel || !out) return;
    sel.addEventListener("change", function () {
      var opt = sel.options[sel.selectedIndex];
      out.textContent = money(Number(opt.getAttribute("data-price")));
    });
  });

  /* ---------- forms -> WhatsApp ---------- */
  $$("form[data-wa]").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var lines = [form.getAttribute("data-wa")];
      $$("input,select,textarea", form).forEach(function (f) {
        if (!f.name) return;
        var v = (f.value || "").trim();
        if (!v) return;
        var label = f.getAttribute("data-label") || f.name;
        lines.push(label + ": " + v);
      });
      window.open(waLink(lines.join("\n")), "_blank", "noopener");
      var ok = $(".form-ok", form);
      if (ok) { ok.hidden = false; }
    });
  });

  /* ---------- year ---------- */
  $$("[data-year]").forEach(function (el) { el.textContent = String(new Date().getFullYear()); });
})();
