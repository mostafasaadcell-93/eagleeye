/* Eagle Eye Real Estate: the listing engine from the Concept Properties site (tab routing, media registry
   with blur-up, shortlist, WhatsApp forms, lightbox, Arabic ↔ English) with the luxury layer from the
   Serop Kizirian site (looping header, hero slides, reveal on scroll), rebuilt around three markets:
   Georgia, Dubai and Lebanon. Market cards are drawn as gold line art, like their Instagram highlights.
   Everything that shows text is drawn by a render function so a language switch can redraw it. */
{
  const MEDIA = window.EE_MEDIA || {};
  const LISTINGS = window.EE_LISTINGS || [];
  const MARKETS = window.EE_MARKETS || [];
  const C = window.EE_CONTACT || {};
  const I18N = window.EE_I18N;
  const tr = (s) => I18N.tr(s);
  const ar = () => I18N.lang === "ar";
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const reduced = () => window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  const wa = (text) => "https://wa.me/" + C.phone.wa + "?text=" + encodeURIComponent(text);
  const bySlug = (s) => LISTINGS.find((l) => l.slug === s) || null;
  const img = (id) => (id && MEDIA[id]) || null;
  const num = (n) => n.toLocaleString("en-US");
  const TYPES = [...new Set(LISTINGS.map((l) => l.type))];
  const HELLO = "Hello, I'd like to know more about investing with Eagle Eye.";

  /* ---------- Formatting ---------- */
  const money = (n) => "$" + num(Math.round(n));
  const unit = () => (ar() ? "م²" : "sqm");
  const sqm = (n) => num(n) + " " + unit();
  const price = (l) => money(l.price);
  const perSqm = (l) => Math.round(l.price / l.area);
  const area = (l) => sqm(l.area);
  const beds = (l) => (l.beds ? l.beds + " " + tr(l.beds === 1 ? "bedroom" : "bedrooms") : tr("Studio"));

  /* ---------- Saved shortlist (this browser only) ---------- */
  let saved = new Set();
  try { saved = new Set(JSON.parse(localStorage.getItem("ee-saved") || "[]")); } catch (e) {}
  const persist = () => { try { localStorage.setItem("ee-saved", JSON.stringify([...saved])); } catch (e) {} };
  function syncSaved() {
    $$("[data-saved-count]").forEach((n) => (n.textContent = String(saved.size)));
    $$(".saved-link").forEach((a) => a.classList.toggle("has", saved.size > 0));
    $$("[data-heart]").forEach((b) => {
      const on = saved.has(b.dataset.heart);
      b.classList.toggle("on", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
      b.setAttribute("aria-label", tr(on ? "Remove from saved" : "Save") + ": " + tr((bySlug(b.dataset.heart) || {}).title || ""));
    });
    const chip = $(".chip-saved"); if (chip) chip.textContent = tr("Saved") + " (" + saved.size + ")";
  }
  function heart(slug) {
    const b = el("button", "heart"); b.type = "button"; b.dataset.heart = slug;
    b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5s-7.5-4.6-7.5-10.1A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.8c0 5.5-7.5 10.1-7.5 10.1Z"/></svg>';
    return b;
  }
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-heart]"); if (!b) return;
    e.preventDefault(); e.stopPropagation();
    const s = b.dataset.heart;
    saved.has(s) ? saved.delete(s) : saved.add(s);
    persist(); syncSaved();
    b.classList.remove("pop"); void b.offsetWidth; b.classList.add("pop");
    if (!$("#view-properties").hidden && filter.saved) renderResults();
  });

  /* ---------- Images: tiny blurred preview first, sharp WebP fades in ---------- */
  const warmed = new Set();
  function warm(src) { if (!src || warmed.has(src)) return; warmed.add(src); const i = new Image(); i.decoding = "async"; i.src = src; }
  function blurUp(host, im, m) {
    if (m.lqip) host.style.backgroundImage = 'url("' + m.lqip + '")';
    host.classList.add("blur-up");
    const done = () => host.classList.add("is-loaded");
    if (im.complete && im.naturalWidth) done(); else { im.addEventListener("load", done); im.addEventListener("error", done); }
  }
  function fill(host, id, opts) {
    opts = opts || {};
    const m = img(id); if (!m) return host;
    const im = document.createElement("img");
    im.src = opts.full ? m.src : m.thumb; im.alt = opts.decorative ? "" : tr(m.alt);
    im.width = m.width; im.height = m.height; im.decoding = "async";
    im.loading = opts.eager ? "eager" : "lazy";
    if (opts.eager) im.setAttribute("fetchpriority", "high");
    if (!opts.full && m.thumb) { im.srcset = m.thumb + " 1100w, " + m.src + " " + m.width + "w"; im.sizes = opts.sizes || "(max-width: 600px) 180vw, (max-width: 1000px) 90vw, 760px"; }
    blurUp(host, im, m);
    host.prepend(im);
    return host;
  }
  const frame = (id, opts) => fill(el("div", "frame"), id, opts);
  $$("[data-img]").forEach((f) => fill(f, f.dataset.img, { eager: f.hasAttribute("data-eager"), full: true, decorative: true }));

  /* ---------- Reveal on scroll ---------- */
  const rvIO = "IntersectionObserver" in window && !reduced()
    ? new IntersectionObserver((en) => en.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); rvIO.unobserve(e.target); } }), { threshold: 0.12, rootMargin: "0px 0px -6% 0px" })
    : null;
  function reveal(root) { $$(".rv:not(.in)", root || document).forEach((n) => (rvIO ? rvIO.observe(n) : n.classList.add("in"))); }

  /* ---------- The info bar: Price | Location | Size ---------- */
  function infobar(l) {
    const bar = el("div", "infobar");
    bar.innerHTML =
      '<div class="price-cell"><b>' + esc(tr("Price")) + '</b><span dir="ltr">' + esc(price(l)) + "</span></div>" +
      "<div><b>" + esc(tr("Location")) + "</b><span>" + esc(tr(l.location)) + "</span></div>" +
      "<div><b>" + esc(tr("Size")) + "</b><span>" + esc(area(l)) + "</span></div>";
    return bar;
  }

  /* ---------- Cards ---------- */
  function card(l) {
    const c = el("article", "card rv");
    const a = el("a", "card-link"); a.href = "#" + l.slug; a.dataset.go = l.slug;
    const f = frame(l.coverId);
    f.appendChild(infobar(l));
    a.appendChild(f);
    const body = el("div", "card-body");
    body.appendChild(el("h3", "card-title", tr(l.title)));
    body.appendChild(el("p", "card-meta", [tr(l.type), beds(l), area(l)].filter((x, i, arr) => arr.indexOf(x) === i).join(" · ")));
    a.appendChild(body);
    c.appendChild(a);
    c.appendChild(el("span", "deal-tag", tr(l.market)));
    if (l.sample) c.appendChild(el("span", "sample-tag", tr("Sample")));
    c.appendChild(heart(l.slug));
    return c;
  }

  /* ---------- Markets: gold line art on emerald, like their highlight covers ---------- */
  const ART = {
    Dubai:
      '<path d="M0 262H400"/><path d="M36 262V196h28v66M44 196v-18h12v18"/><path d="M84 262V152l15-16 15 16v110"/><path d="M134 262V126h30v136M142 126v-20h14v20"/>' +
      '<path d="M200 262V124h14V92h7V58h7V18M228 58h7v34h7v32h14v138M214 262V124M242 262V124M228 262V58"/>' +
      '<path d="M290 262V128q52 22 62 134M290 172q32 12 44 90M282 262h78"/><path d="M366 262v-58h26v58"/>' +
      '<path d="M20 281h96M150 281h110M292 281h88" opacity=".5"/>',
    Georgia:
      '<path d="M0 200L60 120l40 45 60-95 55 80 40-40 75 80 70-50" opacity=".55"/><path d="M146 92l14-22 16 24M246 122l9-12 11 14" opacity=".55"/><path d="M0 262H400"/>' +
      '<path d="M150 262v-62h80v62M170 200v-30h40v30M150 200l20-16M230 200l-20-16"/><path d="M178 170v-24h24v24M172 146l18-38 18 38zM190 108V94M185 99h10"/><path d="M182 262v-26q8-12 16 0v26"/>' +
      '<path d="M40 262v-48l22-16 22 16v48M50 232h24v14H50z"/><path d="M270 262v-56h60v56M270 206l30-18 30 18M280 224h40v12h-40zM293 224v12M307 224v12"/><path d="M346 262v-82h24v82M342 180h32M346 180l12-16 12 16"/>' +
      '<path d="M20 282q50-8 100 0t100 0 100 0 80 0" opacity=".5"/>',
    Lebanon:
      '<path d="M0 190l70-60 60 40 70-60 70 55 60-30 70 45" opacity=".55"/><circle cx="330" cy="92" r="18" opacity=".8"/>' +
      '<path d="M110 100v162M92 122q18-14 36 0M78 150q32-18 64 0M64 180q46-22 92 0M52 212q58-26 116 0"/><path d="M92 122l18-22 18 22M78 150l18-26M142 150l-18-26M64 180l18-28M156 180l-18-28M52 212l18-30M168 212l-18-30"/>' +
      '<path d="M0 262h200"/><path d="M250 262v-62q12-24 34-20 22-4 34 20v62M272 262v-36q12-14 24 0v36"/><path d="M336 262v-40q10-16 22 0v40"/>' +
      '<path d="M200 262h200M214 281h70M306 281h80M20 281h150" opacity=".5"/>'
  };
  const countText = (n) => (ar() ? (n === 1 ? "فرصة واحدة" : n === 2 ? "فرصتان" : n + " فرص") : n + " " + (n === 1 ? "opportunity" : "opportunities"));
  function renderMarkets() {
    $("[data-markets]").replaceChildren(...MARKETS.map((m, i) => {
      const a = el("a", "market rv"); a.href = "#properties"; a.dataset.go = "m-" + m.key; a.style.transitionDelay = i * 0.08 + "s";
      a.innerHTML = '<svg class="market-art" viewBox="0 0 400 300" aria-hidden="true">' + (ART[m.key] || "") + "</svg>" +
        '<span class="market-n">0' + (i + 1) + "</span><h3>" + esc(tr(m.name)) + "</h3><p>" + esc(tr(m.line)) + "</p>" +
        '<span class="market-foot"><span>' + esc(countText(LISTINGS.filter((l) => l.market === m.key).length)) + '</span><span class="more">' + esc(tr("View opportunities")) + "</span></span>";
      return a;
    }));
    reveal($("[data-markets]"));
  }

  /* ---------- Home ---------- */
  function renderHome() { $("[data-latest]").replaceChildren(...LISTINGS.slice(0, 6).map(card)); reveal($("[data-latest]")); }

  /* ---------- Filters (shared by the hero search and the Opportunities page) ---------- */
  const filter = { market: "all", type: "all", budget: "any", sort: "new", saved: false };
  const BUDGETS = [["any", "Any budget"], ["100000", "Up to $100,000"], ["250000", "Up to $250,000"], ["500000", "Up to $500,000"], ["1000000", "Up to $1,000,000"]];
  const options = (pairs, keep) => pairs.map(([v, t]) => '<option value="' + v + '"' + (v === keep ? " selected" : "") + ">" + esc(tr(t)) + "</option>").join("");
  const typePairs = () => [["all", "All types"]].concat(TYPES.map((t) => [t, t]));
  const marketPairs = () => [["all", "All markets"]].concat(MARKETS.map((m) => [m.key, m.name]));

  function matches(l) {
    if (filter.saved) return saved.has(l.slug);
    if (filter.market !== "all" && l.market !== filter.market) return false;
    if (filter.type !== "all" && l.type !== filter.type) return false;
    if (filter.budget !== "any" && l.price > +filter.budget) return false;
    return true;
  }
  function renderFilters() {
    const f = $("[data-filters]");
    f.innerHTML =
      '<div class="seg" role="group" aria-label="' + esc(tr("Market")) + '">' +
        [["all", "All"]].concat(MARKETS.map((m) => [m.key, m.name])).map(([v, t]) => '<button type="button" data-fmarket="' + v + '" aria-pressed="' + (filter.market === v && !filter.saved) + '">' + esc(tr(t)) + "</button>").join("") +
      "</div>" +
      '<select class="fsel" id="f-type" aria-label="' + esc(tr("Property type")) + '">' + options(typePairs(), filter.type) + "</select>" +
      '<select class="fsel" id="f-budget" aria-label="' + esc(tr("Max budget")) + '">' + options(BUDGETS, filter.budget) + "</select>" +
      '<span class="spacer"></span>' +
      '<select class="fsel" id="f-sort" aria-label="' + esc(tr("Sort")) + '">' + options([["new", "Newest first"], ["low", "Price: low to high"], ["high", "Price: high to low"], ["sqm", "Price per sqm: low to high"]], filter.sort) + "</select>" +
      '<button type="button" class="chip-saved" aria-pressed="' + filter.saved + '"></button>';
    $$("[data-fmarket]", f).forEach((b) => b.addEventListener("click", () => { filter.market = b.dataset.fmarket; filter.saved = false; renderResults(); }));
    $("#f-type").addEventListener("change", (e) => { filter.type = e.target.value; filter.saved = false; renderResults(); });
    $("#f-budget").addEventListener("change", (e) => { filter.budget = e.target.value; filter.saved = false; renderResults(); });
    $("#f-sort").addEventListener("change", (e) => { filter.sort = e.target.value; renderResults(); });
    $(".chip-saved", f).addEventListener("click", () => { filter.saved = !filter.saved; renderResults(); });
  }
  function renderResults() {
    renderFilters();
    let list = LISTINGS.filter(matches);
    if (filter.sort === "low") list = list.slice().sort((a, b) => a.price - b.price);
    if (filter.sort === "high") list = list.slice().sort((a, b) => b.price - a.price);
    if (filter.sort === "sqm") list = list.slice().sort((a, b) => perSqm(a) - perSqm(b));
    $("[data-count]").textContent = countText(list.length);
    const box = $("[data-results]");
    box.replaceChildren(...list.map(card));
    if (!list.length) {
      const e = el("div", "empty");
      e.appendChild(el("h2", "title m", tr(filter.saved ? "Nothing saved yet" : "No matches right now")));
      e.appendChild(el("p", "muted", tr(filter.saved ? "Tap the heart on any opportunity to keep it here." : "New opportunities come in every week. Tell us what you're after and we'll call you first.")));
      const b = el("button", "btn gold", tr(filter.saved ? "Browse opportunities" : "Ask us on WhatsApp")); b.type = "button";
      b.addEventListener("click", () => { if (filter.saved) { filter.saved = false; renderResults(); } else window.open(wa(tr(HELLO)), "_blank", "noopener"); });
      e.appendChild(b); box.appendChild(e);
    }
    reveal(box);
    syncSaved();
  }

  /* ---------- Hero search ---------- */
  const search = $("[data-search]");
  function renderSearch() {
    const keep = (sel) => $(sel).value || undefined;
    $("[data-market-options]").innerHTML = options(marketPairs(), keep("[data-market-options]") || "all");
    $("[data-type-options]").innerHTML = options(typePairs(), keep("[data-type-options]") || "all");
    $("[data-budget-options]").innerHTML = options(BUDGETS, keep("[data-budget-options]") || "any");
  }
  search.addEventListener("submit", (e) => {
    e.preventDefault();
    Object.assign(filter, { market: search.elements.market.value, type: search.elements.type.value, budget: search.elements.budget.value, saved: false });
    go("properties");
  });

  /* ---------- Investment calculator: plain arithmetic on the visitor's own numbers ---------- */
  const calc = { budget: 250000, rate: 7 };
  function renderCalc() {
    const box = $("[data-calc]");
    box.innerHTML =
      '<div class="calc-row"><label for="c-budget">' + esc(tr("Budget")) + '</label><output data-c-budget dir="ltr"></output></div>' +
      '<input id="c-budget" type="range" min="40000" max="2000000" step="10000" value="' + calc.budget + '">' +
      '<div class="calc-row"><label for="c-rate">' + esc(tr("Rental yield per year")) + '</label><output data-c-rate dir="ltr"></output></div>' +
      '<input id="c-rate" type="range" min="3" max="12" step="0.5" value="' + calc.rate + '">' +
      '<div class="calc-out">' +
        '<div><b data-c-year dir="ltr"></b><span>' + esc(tr("Rental income per year")) + "</span></div>" +
        '<div><b data-c-month dir="ltr"></b><span>' + esc(tr("Per month")) + "</span></div>" +
        "<div><b data-c-back></b><span>" + esc(tr("Years to earn it back")) + "</span></div>" +
      "</div>" +
      '<p class="calc-note">' + esc(tr("An illustration only. Real returns depend on the property, the market and the costs.")) + "</p>" +
      '<button class="btn gold" type="button" data-calc-ask>' + esc(tr("Ask for real figures")) + "</button>";
    const draw = () => {
      calc.budget = +$("#c-budget").value; calc.rate = +$("#c-rate").value;
      const year = calc.budget * calc.rate / 100;
      $("[data-c-budget]", box).textContent = money(calc.budget);
      $("[data-c-rate]", box).textContent = calc.rate + "%";
      $("[data-c-year]", box).textContent = money(year);
      $("[data-c-month]", box).textContent = money(year / 12);
      $("[data-c-back]", box).textContent = (100 / calc.rate).toFixed(1);
      $$("input[type=range]", box).forEach((r) => r.style.setProperty("--fill", ((r.value - r.min) / (r.max - r.min)) * 100 + "%"));
    };
    $$("input", box).forEach((r) => r.addEventListener("input", draw));
    $("[data-calc-ask]", box).addEventListener("click", () => window.open(wa(
      ar() ? "مرحبًا، ميزانيتي حوالي " + money(calc.budget) + " وأبحث عن فرصة استثمارية. ما الذي تنصحون به؟"
           : "Hello, my budget is around " + money(calc.budget) + " and I'm looking for an investment. What would you recommend?"), "_blank", "noopener"));
    draw();
  }

  /* ---------- Forms ---------- */
  const line = (k, v) => tr(k) + ": " + v;
  function pills(name, list, key, checked) {
    return '<div class="pills">' + list.map((t, i) => '<label><input type="radio" name="' + name + '" id="' + key + "-" + name + "-" + i + '" value="' + t + '"' + (i === (checked || 0) ? " checked" : "") + "><span>" + esc(tr(t)) + "</span></label>").join("") + "</div>";
  }
  function guard(f, send, msg, extra, okText) {
    send.addEventListener("click", (e) => {
      const F = f.elements, miss = [];
      if (!F.fullname.value.trim()) miss.push("your name");
      if (F.phone.value.replace(/\D/g, "").length < 7) miss.push("a phone number we can reach");
      (extra || []).forEach(([n, label]) => { if (!F[n].value.trim()) miss.push(label); });
      if (miss.length) {
        e.preventDefault();
        msg.textContent = ar() ? "أضف " + miss.map(tr).join(" و") + " لإرسال الطلب." : "Add " + miss.join(" and ") + " to send the request.";
        return;
      }
      msg.textContent = tr(okText);
    });
    f.addEventListener("submit", (e) => { e.preventDefault(); send.click(); });
  }
  function consultForm(key) {
    const f = el("form", "form"); f.noValidate = true;
    f.innerHTML =
      '<div class="two">' +
        '<div class="field"><label for="' + key + '-name">' + esc(tr("Full name")) + '</label><input id="' + key + '-name" name="fullname" autocomplete="name"></div>' +
        '<div class="field"><label for="' + key + '-phone">' + esc(tr("Phone number")) + '</label><input id="' + key + '-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="+961" dir="ltr"></div>' +
      "</div>" +
      '<div class="field"><label for="' + key + '-topic">' + esc(tr("I'm interested in")) + '</label><select id="' + key + '-topic" name="topic"><option value="">' + esc(tr("General investment advice")) + "</option>" +
        MARKETS.map((m) => '<option value="m:' + m.key + '">' + esc(tr(m.name)) + "</option>").join("") +
        LISTINGS.map((l) => '<option value="' + l.slug + '">' + esc(tr(l.title)) + " · " + esc(price(l)) + "</option>").join("") + "</select></div>" +
      '<fieldset class="field"><legend>' + esc(tr("My goal")) + "</legend>" + pills("goal", ["Invest", "Buy a home", "Sell or rent out"], key) + "</fieldset>" +
      '<fieldset class="field"><legend>' + esc(tr("Best time to call")) + "</legend>" + pills("time", ["Morning", "Afternoon", "Evening"], key) + "</fieldset>" +
      '<p class="form-msg" role="status"></p>' +
      '<a class="btn gold" target="_blank" rel="noopener">' + esc(tr("Send on WhatsApp")) + "</a>";
    const F = f.elements, send = $("a.btn", f), msg = $(".form-msg", f);
    const topic = () => {
      const v = F.topic.value, l = bySlug(v);
      return l ? tr(l.title) + " (" + price(l) + ")" : v.startsWith("m:") ? tr(v.slice(2)) : tr("General investment advice");
    };
    const text = () => [tr("Hello, I'd like to book a consultation."), "",
      line("Name", F.fullname.value.trim()), line("Phone", F.phone.value.trim()),
      line("Interested in", topic()),
      line("My goal", tr(f.querySelector("input[name=goal]:checked").value)),
      line("Best time to call", tr(f.querySelector("input[name=time]:checked").value))].join("\n");
    const sync = () => (send.href = wa(text()));
    f.addEventListener("input", sync); f.addEventListener("change", sync); sync();
    guard(f, send, msg, [], "WhatsApp opens with your request filled in. Press send there to confirm.");
    f.preselect = (v) => { F.topic.value = v || ""; if (F.topic.selectedIndex < 0) F.topic.value = ""; msg.textContent = ""; sync(); };
    return f;
  }
  function listForm() {
    const f = el("form", "form"); f.noValidate = true;
    f.innerHTML =
      '<fieldset class="field"><legend>' + esc(tr("I want to")) + "</legend>" + pills("aim", ["Sell", "Rent it out"], "list") + "</fieldset>" +
      '<div class="two">' +
        '<div class="field"><label for="list-type">' + esc(tr("Property type")) + '</label><select id="list-type" name="ptype">' + options(["Apartment", "Villa", "Land", "Office", "Shop", "Other"].map((t) => [t, t]), "Apartment") + "</select></div>" +
        '<div class="field"><label for="list-where">' + esc(tr("Location")) + '</label><input id="list-where" name="where" placeholder="' + esc(tr("City and country")) + '"></div>' +
      "</div>" +
      '<div class="two">' +
        '<div class="field"><label for="list-size">' + esc(tr("Size")) + '</label><input id="list-size" name="size" inputmode="numeric" placeholder="' + esc(unit()) + '"></div>' +
        '<div class="field"><label for="list-price">' + esc(tr("Expected price")) + '</label><input id="list-price" name="expected" inputmode="numeric" placeholder="$" dir="ltr"></div>' +
      "</div>" +
      '<div class="two">' +
        '<div class="field"><label for="list-name">' + esc(tr("Full name")) + '</label><input id="list-name" name="fullname" autocomplete="name"></div>' +
        '<div class="field"><label for="list-phone">' + esc(tr("Phone number")) + '</label><input id="list-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="+961" dir="ltr"></div>' +
      "</div>" +
      '<p class="form-msg" role="status"></p>' +
      '<a class="btn gold" target="_blank" rel="noopener">' + esc(tr("Send details on WhatsApp")) + "</a>";
    const F = f.elements, send = $("a.btn", f), msg = $(".form-msg", f);
    const text = () => {
      const aim = f.querySelector("input[name=aim]:checked").value;
      const size = F.size.value.trim().replace(/\s*(m²?|sqm)\s*$/i, "");
      return [tr(aim === "Sell" ? "Hello, I'd like to sell my property with you." : "Hello, I'd like to rent out my property with you."), "",
        line("Name", F.fullname.value.trim()), line("Phone", F.phone.value.trim()),
        line("Property type", tr(F.ptype.value)), line("Location", F.where.value.trim()),
        line("Size", size ? size + " " + unit() : tr("Not given")),
        line("Expected price", F.expected.value.trim() ? "$" + F.expected.value.trim().replace(/\$/g, "") : tr("Not given"))].join("\n");
    };
    const sync = () => (send.href = wa(text()));
    f.addEventListener("input", sync); f.addEventListener("change", sync); sync();
    guard(f, send, msg, [["where", "the location"]], "WhatsApp opens with your property details filled in. Press send there and we'll call you.");
    return f;
  }
  const sheet = $("#consultSheet");
  let sheetForm = null;
  function renderForms() {
    $('[data-form-slot="contact"]').replaceChildren(consultForm("contact"));
    sheetForm = consultForm("sheet");
    $('[data-form-slot="sheet"]').replaceChildren(sheetForm);
    $("[data-list-slot]").replaceChildren(listForm());
  }
  function openConsult(v) {
    sheetForm.preselect(v);
    if (sheet.showModal) sheet.showModal(); else sheet.setAttribute("open", "");
    setTimeout(() => sheetForm.elements.fullname.focus(), 30);
  }
  const closeConsult = () => (sheet.close ? sheet.close() : sheet.removeAttribute("open"));
  $("[data-close]", sheet).addEventListener("click", closeConsult);
  sheet.addEventListener("click", (e) => { if (e.target === sheet) closeConsult(); });
  document.addEventListener("click", (e) => { const t = e.target.closest("[data-consult]"); if (t) openConsult(t.dataset.consult); });

  /* ---------- Contact + footer ---------- */
  async function copy(text, btn) {
    try { await navigator.clipboard.writeText(text); btn.textContent = tr("Copied"); }
    catch (e) { const t = $("[data-phone]"); const r = document.createRange(); r.selectNodeContents(t); const s = getSelection(); s.removeAllRanges(); s.addRange(r); btn.textContent = tr("Selected"); }
    setTimeout(() => (btn.textContent = tr("Copy number")), 1600);
  }
  function renderContact() {
    $$("[data-year]").forEach((n) => (n.textContent = new Date().getFullYear()));
    $$("[data-wa-general]").forEach((a) => (a.href = wa(tr(HELLO))));
    const p = $("[data-phone]"); p.textContent = C.phone.display; p.dir = "ltr";
    const acts = $("[data-phone-actions]"); acts.replaceChildren();
    const w = el("a", "btn gold small", tr("WhatsApp")); w.href = wa(tr(HELLO)); w.target = "_blank"; w.rel = "noopener";
    const c = el("button", "btn line small", tr("Copy number")); c.type = "button"; c.addEventListener("click", () => copy(C.phone.display, c));
    acts.append(w, c);
    const ext = (text, href) => { const a = el("a", "", text); a.href = href; a.target = "_blank"; a.rel = "noopener"; return a; };
    const so = $("[data-socials]"); so.replaceChildren();
    const li = el("li"); const ig = ext("@" + C.instagram.handle, C.instagram.url); ig.dir = "ltr"; li.append(ig, el("span", "", "Instagram")); so.appendChild(li);
    if (C.map) { const li2 = el("li"); li2.append(ext(tr("Our office on Google Maps"), C.map), el("span", "", tr("Directions"))); so.appendChild(li2); }
    const foot = $("[data-foot-contact]"); foot.replaceChildren();
    const fp = ext(C.phone.display, wa(tr(HELLO))); fp.dir = "ltr";
    const fi = ext("@" + C.instagram.handle, C.instagram.url); fi.dir = "ltr";
    foot.append(fp, fi);
    if (C.map) foot.appendChild(ext(tr("Our office on Google Maps"), C.map));
  }

  /* ---------- Listing page ---------- */
  let shots = [], lbTitle = "";
  const PIN = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-6.5-6.1-6.5-11a6.5 6.5 0 0 1 13 0c0 4.9-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.3"/></svg>';
  function renderListing(l) {
    shots = (l.galleryIds || []).map(img).filter(Boolean);
    lbTitle = tr(l.title);
    const mo = el("div", "mosaic" + (shots.length === 1 ? " one" : shots.length === 2 ? " two" : ""));
    shots.slice(0, 3).forEach((m, i) => {
      const b = el("button"); b.type = "button"; b.setAttribute("aria-label", tr("Open photo") + " " + (i + 1));
      fill(b, l.galleryIds[i], { eager: i === 0, full: i === 0, sizes: "(max-width: 700px) 100vw, 520px" });
      b.addEventListener("click", () => openLb(i));
      if (i === 0 && shots.length > 1) b.appendChild(el("span", "mosaic-count", ar() ? shots.length + " صور" : shots.length + " photos"));
      mo.appendChild(b);
    });
    $("[data-mosaic]").replaceChildren(mo);

    const box = $("[data-listing]"); box.replaceChildren();
    const main = el("div", "listing-main");
    const head = el("div", "listing-head");
    const where = el("p", "where"); where.innerHTML = PIN + "<span>" + esc(tr(l.location)) + (ar() ? "، " : ", ") + esc(tr(l.market)) + "</span>";
    head.appendChild(where);
    head.appendChild(el("h1", "title xl", tr(l.title)));
    main.appendChild(head);
    const facts = el("div", "facts");
    [[area(l), "Size"], [l.beds ? String(l.beds) : tr("Studio"), l.beds ? "Bedrooms" : "Layout"], [tr(l.type), "Type"], [money(perSqm(l)), "Per sqm"]]
      .forEach(([v, k]) => { const d = el("div"); d.append(el("b", "", v), el("span", "", tr(k))); facts.appendChild(d); });
    main.appendChild(facts);
    main.appendChild(el("p", "desc", tr(l.description)));
    main.appendChild(el("h2", "feat-title", tr("What it offers")));
    const ul = el("ul", "ticks"); l.features.forEach((t) => ul.appendChild(el("li", "", /^\d+ sqm$/.test(t) ? sqm(+t.split(" ")[0]) : tr(t)))); main.appendChild(ul);
    if (l.sample) main.appendChild(el("p", "note", tr("Sample listing for this demo. Eagle Eye's own projects, prices and photos replace it.")));
    box.appendChild(main);

    const side = el("aside", "side");
    side.appendChild(el("span", "eyebrow", tr(l.market)));
    const pr = el("p", "side-price", price(l)); pr.dir = "ltr"; side.appendChild(pr);
    side.appendChild(el("p", "side-sub", tr(l.location) + " · " + area(l)));
    const b = el("button", "btn gold", tr("Book a consultation")); b.type = "button"; b.dataset.consult = l.slug;
    const w = el("a", "btn line", tr("Ask on WhatsApp")); w.target = "_blank"; w.rel = "noopener";
    w.href = wa((ar() ? "مرحبًا، أود الاستفسار عن: " : "Hello, I'm interested in: ") + tr(l.title) + " (" + price(l) + ")");
    side.append(b, w, el("div", "rule"));
    const ag = el("div", "agent");
    ag.innerHTML = '<span class="agent-mark">EE</span><div><b>Eagle Eye Real Estate</b><span dir="ltr">' + esc(C.phone.display) + "</span></div>";
    side.appendChild(ag);
    box.appendChild(side);

    const near = (o) => (o.market === l.market ? 2 : 0) + (o.type === l.type ? 1 : 0);
    const others = LISTINGS.filter((o) => o.slug !== l.slug).sort((a, b2) => near(b2) - near(a)).slice(0, 3);
    $("[data-similar]").replaceChildren(...others.map(card));
    reveal($("#view-listing"));
    shots.forEach((m) => warm(m.src));
    syncSaved();
  }

  /* ---------- Lightbox ---------- */
  const lb = $(".lightbox"), lbImg = $("img", lb), lbCap = $("figcaption", lb);
  let lbI = 0, lastFocus = null;
  function show() {
    const m = shots[lbI];
    lbImg.src = m.thumb; lbImg.alt = tr(m.alt);
    const full = new Image(); full.onload = () => { if (shots[lbI] === m) lbImg.src = m.src; }; full.src = m.src;
    lbCap.textContent = lbTitle + "   " + (lbI + 1) + " / " + shots.length;
    [1, -1].forEach((d) => warm(shots[(lbI + d + shots.length) % shots.length].src));
  }
  function openLb(i) { if (!shots.length) return; lastFocus = document.activeElement; lbI = i; show(); lb.classList.add("is-open"); lb.setAttribute("aria-hidden", "false"); document.body.classList.add("lock"); $("[data-lb-close]", lb).focus(); }
  function closeLb() { lb.classList.remove("is-open"); lb.setAttribute("aria-hidden", "true"); document.body.classList.remove("lock"); if (lastFocus) lastFocus.focus(); }
  const step = (d) => { lbI = (lbI + d + shots.length) % shots.length; show(); };
  $("[data-lb-close]", lb).addEventListener("click", closeLb);
  $("[data-lb-prev]", lb).addEventListener("click", () => step(-1));
  $("[data-lb-next]", lb).addEventListener("click", () => step(1));
  lb.addEventListener("click", (e) => { if (e.target === lb) closeLb(); });
  document.addEventListener("keydown", (e) => {
    if (!lb.classList.contains("is-open")) return;
    if (e.key === "Escape") closeLb();
    if (e.key === "ArrowRight") step(ar() ? -1 : 1);
    if (e.key === "ArrowLeft") step(ar() ? 1 : -1);
  });
  let tx = null;
  lb.addEventListener("touchstart", (e) => (tx = e.touches[0].clientX), { passive: true });
  lb.addEventListener("touchend", (e) => { if (tx == null) return; const dx = e.changedTouches[0].clientX - tx; if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1); tx = null; });

  /* ---------- Routing: bare #tokens ---------- */
  const VIEWS = { home: "Home", properties: "Opportunities", about: "About us", contact: "Contact us" };
  const ANCHORS = { list: "#list", services: "#services", calculator: "#calculator" };
  let current = "home";
  function go(t) { if (location.hash.replace("#", "") === t) route(t); else location.hash = t; }
  function route(token, keepScroll) {
    token = decodeURIComponent((token || "").replace(/^#/, "")) || "home";
    current = token;
    const l = bySlug(token);
    if (token === "saved") filter.saved = true;
    if (token.startsWith("m-")) Object.assign(filter, { market: token.slice(2), type: "all", budget: "any", saved: false });
    const view = l ? "listing" : token === "saved" || token.startsWith("m-") ? "properties" : ANCHORS[token] ? "home" : (VIEWS[token] ? token : "home");
    $$(".view").forEach((v) => (v.hidden = v.id !== "view-" + view));
    const tab = l ? "properties" : view;
    $$("[data-tab]").forEach((a) => (a.dataset.tab === tab ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current")));
    document.body.classList.toggle("on-home", view === "home");
    if (l) renderListing(l);
    if (view === "properties") renderResults();
    const name = "Eagle Eye Real Estate";
    document.title = l ? tr(l.title) + " | " + name : view === "home" ? name : tr(VIEWS[view]) + " | " + name;
    if (!keepScroll) {
      if (ANCHORS[token]) requestAnimationFrame(() => $(ANCHORS[token]).scrollIntoView({ behavior: reduced() ? "auto" : "smooth" }));
      else window.scrollTo(0, 0);
    }
    reveal();
    syncHeader(); syncFab();
  }
  document.addEventListener("click", (e) => {
    const a = e.target.closest("[data-go]"); if (!a) return;
    e.preventDefault();
    const t = a.dataset.go;
    if (t === "properties") Object.assign(filter, { market: "all", saved: false });
    go(t);
  });
  window.addEventListener("hashchange", () => route(location.hash));

  /* ---------- Language ---------- */
  const toggle = $("[data-lang-toggle]");
  function renderAll() {
    renderContact(); renderHome(); renderMarkets(); renderSearch(); renderCalc(); renderForms();
    I18N.apply();
    toggle.textContent = ar() ? "English" : "عربي";
    toggle.lang = ar() ? "en" : "ar";
    toggle.setAttribute("aria-label", ar() ? "Switch to English" : "التبديل إلى العربية");
    syncSaved();
  }
  toggle.addEventListener("click", () => { I18N.set(ar() ? "en" : "ar"); renderAll(); route(current, true); });

  /* ---------- Home hero: looping slides ---------- */
  (function heroSlides() {
    const slides = $$(".hero-slide"), ticks = $$("[data-hero-ticks] i");
    if (slides.length < 2 || reduced()) return;
    let i = 0;
    setInterval(() => {
      if (document.hidden || $("#view-home").hidden) return;
      slides[i].classList.remove("is-on"); ticks[i].classList.remove("on");
      i = (i + 1) % slides.length;
      slides[i].classList.add("is-on"); ticks[i].classList.add("on");
    }, 6000);
  })();

  /* ---------- Header over the hero, floating WhatsApp ---------- */
  const header = $(".site-header"), hero = $(".hero");
  function syncHeader() {
    const onHome = !$("#view-home").hidden;
    const atHero = onHome && window.scrollY < hero.offsetHeight - 90;
    document.body.classList.toggle("at-hero", atHero);
    header.classList.toggle("is-scrolled", window.scrollY > 8 && !atHero);
  }
  window.addEventListener("scroll", syncHeader, { passive: true });
  window.addEventListener("resize", syncHeader);
  const fab = $(".fab"), blocking = new Set();
  function syncFab() { fab.classList.toggle("is-hidden", [...blocking].some((n) => n.offsetParent !== null)); }
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => (en.isIntersecting ? blocking.add(en.target) : blocking.delete(en.target)));
      syncFab();
    }, { threshold: 0.08 });
    $$(".hero, .calc, .list-card, .form-card, .side, .site-footer").forEach((n) => io.observe(n));
  }

  renderAll();
  route(location.hash);

  /* ---------- Opening intro: once per visit, tap to skip ---------- */
  (function intro() {
    const box = $("#intro"), root = document.documentElement;
    if (!root.classList.contains("show-intro")) { box.remove(); return; }
    try { sessionStorage.setItem("ee-intro", "1"); } catch (e) {}
    let gone = false;
    const end = () => { if (gone) return; gone = true; box.remove(); root.classList.remove("show-intro"); };
    box.addEventListener("animationend", (e) => { if (e.animationName === "introLift") end(); });
    box.addEventListener("click", () => {
      box.classList.add("is-leaving");
      $$(".hero-inner > *").forEach((n) => (n.style.animationDelay = "0.35s"));
    });
    setTimeout(end, 4500);
  })();

  window.addEventListener("load", () => {
    const run = () => Object.values(MEDIA).forEach((m) => warm(m.thumb));
    "requestIdleCallback" in window ? requestIdleCallback(run, { timeout: 2500 }) : setTimeout(run, 1200);
  });
}
