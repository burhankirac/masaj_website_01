(function () {
  "use strict";
  var SITE = window.SITE || {};
  var lang = (document.documentElement.lang || "en").slice(0, 2) === "de" ? "de" : "en";
  if (document.querySelector(".lang")) { try { localStorage.setItem("siteLang", lang); localStorage.setItem("sitePage", document.getElementById("event-request") ? "events" : "home"); } catch (err) {} }
  var T = {
    en: {
      sending: "Sending…", notReady: "The request form isn't connected yet. Please write to hallo@slowspace-neukoelln.de for now.",
      failed: "Sorry, something went wrong. Please try again or write to hallo@slowspace-neukoelln.de.",
      badPhone: "Please enter your full phone number, e.g. 0151 2345 6789.",
      subject: "New session request", studio: "Studio", home: "At the client's place",
      atHome: "at your place", inStudio: "studio", request: "request →", picked: "selected ✓",
      nextFree: "Next free: ", noTimes: "Message me for a time",
      kiezYes: " — yes, I come here.", kiezYesNote: "Same price, no travel fee. For now I need a massage table at your place.",
      kiezAsk: " — not my usual area, but just ask.", kiezAskNote: "Send me a request and I'll let you know if I can come.",
      kiezOther: "Not sure where you are?", kiezOtherNote: "No problem: just send your request with your address and I'll let you know.",
      dontKnow: "I don't know my Kiez",
      chooseKiez: "Choose your Kiez", otherKiez: "Other Kiez / not sure", exactTime: "Exactly ", otherLength: "Other length (tell me in your message)", more: "Show {n} more", moreOne: "Show 1 more", fewer: "Show fewer"
    },
    de: {
      sending: "Wird gesendet …", notReady: "Das Anfrageformular ist noch nicht verbunden. Bitte schreib vorerst an hallo@slowspace-neukoelln.de.",
      failed: "Leider hat etwas nicht geklappt. Bitte versuch es erneut oder schreib an hallo@slowspace-neukoelln.de.",
      badPhone: "Bitte gib deine vollständige Telefonnummer ein, z. B. 0151 2345 6789.",
      subject: "Neue Session-Anfrage", studio: "Studio", home: "Hausbesuch",
      atHome: "bei dir", inStudio: "Studio", request: "anfragen →", picked: "ausgewählt ✓",
      nextFree: "Nächster freier Termin: ", noTimes: "Schreib mir für einen Termin",
      kiezYes: " – ja, hier komme ich hin.", kiezYesNote: "Gleicher Preis, keine Anfahrtskosten. Derzeit brauche ich eine Massageliege bei dir.",
      kiezAsk: " – nicht mein übliches Gebiet, aber frag gern.", kiezAskNote: "Schick mir eine Anfrage, dann sage ich dir, ob ich kommen kann.",
      kiezOther: "Nicht sicher, wo du bist?", kiezOtherNote: "Kein Problem: Schick einfach deine Anfrage mit Adresse, dann sage ich dir Bescheid.",
      dontKnow: "Ich kenne meinen Kiez nicht",
      chooseKiez: "Deinen Kiez auswählen", otherKiez: "Anderer Kiez / nicht sicher", exactTime: "Genau ", otherLength: "Andere Dauer (bitte in die Nachricht schreiben)", more: "{n} weitere anzeigen", moreOne: "1 weiteren anzeigen", fewer: "Weniger zeigen"
    }
  }[lang];
  var TZ = "Europe/Berlin";
  var locale = lang === "de" ? "de-DE" : "en-GB";
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function hm(ms) { return new Date(ms).toLocaleTimeString("de-DE", { timeZone: TZ, hour: "2-digit", minute: "2-digit" }); }
  function clockText() { return hm(Date.now()) + " · " + dayLabel(berlinNow().slice(0, 10)); }
  function berlinNow() {
    var p = {};
    new Intl.DateTimeFormat("en-CA", { timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hour12: false })
      .formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; });
    return p.year + "-" + p.month + "-" + p.day + " " + (p.hour === "24" ? "00" : p.hour) + ":" + p.minute;
  }


  /* ---- Sticky header ---- */
  var header = $(".site-header"), navLock = false;
  /* where a section should land: its first label just below the header, with the previous section out of view */
  function landingY(sec) {
    var first = $(".eyebrow, .board, h2", sec) || sec;
    /* a label inside a box (the request forms): land on the box's top edge so the whole box shows */
    var box = first.closest && first.closest(".request-card"); if (box && sec.contains(box)) first = box;
    var hh = header ? header.offsetHeight : 0;
    return Math.max(0, first.getBoundingClientRect().top + window.scrollY - hh - 24);
  }
  if (header) {
    var lastY = window.scrollY, phone = window.matchMedia("(max-width: 700px)");
    var onScroll = function () {
      var y = window.scrollY;
      if (y > 40) header.classList.add("scrolled"); else if (y < 5) header.classList.remove("scrolled");
      if (navLock) { lastY = y; return; }
      if (phone.matches && Math.abs(y - lastY) > 6) { header.classList.toggle("away", y > lastY && y > 200); lastY = y; }
    };
    var logo = $('.logo[href="#"]', header);
    if (logo) logo.addEventListener("click", function (e) {
      e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" });
      if (window.location.hash) history.replaceState(null, "", window.location.pathname + window.location.search);
    });
    window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
  }

  /* ---- In-page links (menu, buttons): land on the section's title, header kept visible ---- */
  $$('a[href^="#"]').forEach(function (a) {
    var id = a.getAttribute("href").slice(1);
    var sec = id && document.getElementById(id);
    if (!sec || a.closest(".lang")) return;
    a.addEventListener("click", function (e) {
      e.preventDefault();
      navLock = true;
      if (header) header.classList.remove("away");
      window.scrollTo({ top: sec.classList.contains("hero") ? 0 : landingY(sec), behavior: "smooth" });
      history.replaceState(null, "", window.location.pathname + window.location.search + "#" + id);
      var unlock = function () { clearTimeout(a._t); a._t = setTimeout(function () { navLock = false; }, 300); };
      clearTimeout(a._t); a._t = setTimeout(function () { navLock = false; }, 2500);
      window.addEventListener("scroll", unlock, { passive: true });
      setTimeout(function () { window.removeEventListener("scroll", unlock); }, 3000);
    });
  });

  /* ---- Language switch: stay in the same section ---- */
  $$(".nav-links a").forEach(function (a) { a.addEventListener("click", function () { setTimeout(function () { if (header) header.classList.remove("away"); }, 700); }); });
  $$(".lang a").forEach(function (a) {
    if (a.getAttribute("aria-current") === "true") return;
    a.addEventListener("click", function (e) {
      var sections = $$("main section[id]");
      if (!sections.length || window.scrollY < 80) return;
      var current = null;
      sections.forEach(function (sec) { if (sec.getBoundingClientRect().top <= window.innerHeight * 0.35) current = sec; });
      if (!current) return;
      e.preventDefault();
      /* remember the section; the other page jumps there at once instead of scrolling down from the top */
      try { sessionStorage.setItem("langJump", current.id); } catch (err) {}
      window.location.href = a.getAttribute("href").split("#")[0];
    });
  });

  /* ---- Sessions and prices ---- */
  var sessions = SITE.sessions || [];
  function L(o) { return o ? (o[lang] || o.en || o) : ""; }
  $$("[data-sessions]").forEach(function (el) {
    el.innerHTML = sessions.map(function (x) {
      return '<div class="session"><div class="session-row"><span class="t">' + esc(L(x.duration)) + '</span><span class="p">' + esc(x.price) + '</span></div>' +
        (x.priceNote ? '<p class="small">' + esc(L(x.priceNote)) + '</p>' : '') + '</div>';
    }).join("");
  });
  var sessSel = $("#f-session");
  if (sessSel) {
    var priceFor = function (x, date) { return x.laterPrice && x.priceUntil && date && date > x.priceUntil ? x.laterPrice : x.price; };
    var fillSessions = function () {
      var date = ($("#f-date") || {}).value, keep = sessSel.value;
      sessSel.innerHTML = sessions.map(function (x) { return '<option value="' + esc(x.id) + '">' + esc(L(x.short || x.duration)) + '</option>'; }).join("") + '<option value="other">' + esc(T.otherLength) + '</option>';
      if (keep) sessSel.value = keep;
    };
    fillSessions();
    var dIn = $("#f-date");
    if (dIn) { dIn.addEventListener("change", fillSessions); dIn.addEventListener("input", fillSessions); }
    var sp = new URLSearchParams(window.location.search).get("session");
    if (sp && $('option[value="' + sp + '"]', sessSel)) sessSel.value = sp;
  }
  $$("[data-techniques]").forEach(function (el) {
    el.innerHTML = (SITE.techniques || []).map(function (t) { return "<li>" + esc(t[lang] || t.en) + "</li>"; }).join("");
  });

  /* ---- Request form elements (used by the board and the Kiez picker) ---- */
  var form = $("#request-form");
  var kiezSel = $("#f-kiez"), dateIn = $("#f-date"), timeSel = $("#f-time");
  function setWhere(v) {
    if (!form) return;
    var r = $('input[name=where][value="' + v + '"]', form);
    if (r) { r.checked = true; r.dispatchEvent(new Event("change")); }
  }
  /* hero links like <a data-where="studio"> also pick the place in the form */
  $$("[data-where]").forEach(function (a) { a.addEventListener("click", function () { setWhere(a.getAttribute("data-where")); }); });

  /* ---- Departure board ---- */
  var boardRows = $("[data-board]"), nextEl = $("[data-next]"), clockEl = $("[data-clock]");
  var SLOT = { morning: { order: "09:00", until: "12:00" }, afternoon: { order: "13:00", until: "17:00" }, evening: { order: "18:00", until: "21:00" } };
  var SLOTNAME = lang === "de" ? { morning: "Vormittag", afternoon: "Nachmittag", evening: "Abend" } : { morning: "Morning", afternoon: "Afternoon", evening: "Evening" };
  /* the form's "preferred time" options keep their own wording (de: vormittags/nachmittags/abends) */
  var SLOTFORM = lang === "de" ? { morning: "Vormittags", afternoon: "Nachmittags", evening: "Abends" } : SLOTNAME;
  function sortKey(t) { return t.date + " " + (t.slot && SLOT[t.slot] ? SLOT[t.slot].order : (t.time || "")); }
  /* a time is shown until 20:00 the evening before, so there's time to reply and confirm */
  function endKey(t) { var d = new Date(t.date + "T12:00:00Z"); d.setUTCDate(d.getUTCDate() - 1); return d.toISOString().slice(0, 10) + " 20:00"; }
  function timeLabel(t) { return t.slot ? SLOTNAME[t.slot] : t.time; }
  var times = (SITE.times || []).filter(function (t) { return t.date; })
    .sort(function (a, b) { return sortKey(a).localeCompare(sortKey(b)); });
  var SHOW = 8, showAll = false;
  function dayLabel(date) {
    var d = new Date(date + "T12:00:00Z");
    return d.toLocaleDateString(locale, { weekday: "short", timeZone: "UTC" }).replace(".", "") + (lang === "de" ? ". " : " ") + date.slice(8, 10) + "." + date.slice(5, 7) + (lang === "de" ? "." : "");
  }
  function whereLabel(t) { return t.where === "studio" ? T.inStudio : t.where === "home" ? T.atHome : ""; }
  function renderBoard() {
    if (clockEl) clockEl.textContent = clockText();
    if (!boardRows) return;
    var now = berlinNow();
    var open = times.filter(function (t) { return endKey(t) > now; });
    open = open.filter(function (t, i) { return open.findIndex(function (x) { return x.date === t.date; }) === i; });
    if (nextEl) nextEl.textContent = open.length ? T.nextFree + dayLabel(open[0].date) : T.noTimes;
    var note = $(".board-note");
    if (note) {
      if (!note.dataset.noteEmpty) note.dataset.noteEmpty = note.textContent;
      note.textContent = open.length ? note.dataset.noteTimes : note.dataset.noteEmpty;
    }
    var shown = showAll ? open : open.slice(0, SHOW);
    boardRows.innerHTML = shown.map(function (t, i) {
      return '<a class="board-row" href="#request" data-i="' + i + '"><span class="when">' + esc(dayLabel(t.date)) + '</span><span class="where">' + whereLabel(t) + '</span><span class="cta">' + T.request + '</span></a>';
    }).join("") + (open.length > SHOW ? '<button type="button" class="board-more">' + (showAll ? T.fewer : (open.length - SHOW === 1 ? T.moreOne : T.more.replace("{n}", open.length - SHOW))) + '</button>' : "");
    var more = $(".board-more", boardRows);
    if (more) more.addEventListener("click", function () { showAll = !showAll; renderBoard(); });
    $$(".board-row", boardRows).forEach(function (row) {
      row.addEventListener("click", function () {
        var t = shown[+row.getAttribute("data-i")];
        $$(".board-row", boardRows).forEach(function (r) { r.classList.remove("on"); $(".cta", r).textContent = T.request; });
        row.classList.add("on"); $(".cta", row).textContent = T.picked;
        if (t.where) setWhere(t.where === "studio" ? "studio" : "home");
        if (dateIn) { dateIn.value = dayLabel(t.date); dateIn.dispatchEvent(new Event("change")); }
      });
    });
  }
  renderBoard();
  /* sample text in "Preferred date": the first free day on the list (a week from now if the list is empty) */
  if (dateIn) {
    var nowKey = berlinNow(), firstFree = times.filter(function (t) { return endKey(t) > nowKey; })[0];
    dateIn.placeholder = (lang === "de" ? "z. B. " : "E.g. ") + dayLabel(firstFree ? firstFree.date : new Date(Date.now() + 7 * 864e5).toISOString().slice(0, 10));
  }
  setInterval(function () { if (clockEl) clockEl.textContent = clockText(); }, 30000);

  /* ---- Districts and Kiez picker ---- */
  var COL = { pink: ["#F6D3DF", "#6E1F42"], blue: ["#D3E6F3", "#16466B"], lavender: ["#E3DBEF", "#3A2C60"], peach: ["#F9DCC0", "#6B3A0E"], sage: ["#DCE6D0", "#2F4428"], olive: ["#E8E1C6", "#4A3F16"], teal: ["#D2E4E2", "#1E4744"], coral: ["#F6D1CA", "#7A2A20"] };
  var districts = SITE.districts || [];
  var dWrap = $("[data-districts]"), picker = $("[data-kieze]"), kmsg = $("[data-kiez-msg]");
  if (kiezSel) {
    kiezSel.innerHTML = '<option value="">' + T.chooseKiez + '</option>' + districts.map(function (d) {
      return '<optgroup label="' + esc(L(d.name)) + '">' + d.kieze.map(function (k) { return '<option>' + esc(k.name) + '</option>'; }).join("") + '</optgroup>';
    }).join("") + '<option value="other">' + T.otherKiez + '</option>';
  }
  function isCovered(d, k) { return k.covered !== undefined ? !!k.covered : !!d.covered; }
  function anyCovered(d) { return d.kieze.some(function (k) { return isCovered(d, k); }); }
  function showMsg(title, note) { if (!kmsg) return; $("strong", kmsg).textContent = title; $("span", kmsg).textContent = note; kmsg.hidden = false; }
  function renderKieze(di) {
    var d = districts[di];
    picker.innerHTML = d.kieze.map(function (k, i) {
      var c = COL[k.colour] || COL.lavender;
      return '<button type="button" class="kiez" aria-pressed="false" data-k="' + i + '" style="background:' + c[0] + ';color:' + c[1] + '">' + esc(k.name) + (isCovered(d, k) ? ' <span class="dot" aria-hidden="true"></span>' : '') + '</button>';
    }).join("") + '<button type="button" class="kiez kiez-other" aria-pressed="false" data-k="other">' + T.dontKnow + '</button>';
    $$(".kiez", picker).forEach(function (b) {
      b.addEventListener("click", function () {
        $$(".kiez", picker).forEach(function (x) { x.setAttribute("aria-pressed", "false"); });
        b.setAttribute("aria-pressed", "true");
        var other = b.getAttribute("data-k") === "other";
        var name = other ? "" : d.kieze[+b.getAttribute("data-k")].name;
        if (other) showMsg(T.kiezOther, T.kiezOtherNote);
        else if (isCovered(d, d.kieze[+b.getAttribute("data-k")])) showMsg(name + T.kiezYes, T.kiezYesNote);
        else showMsg(name + T.kiezAsk, T.kiezAskNote);
        if (kiezSel) kiezSel.value = other ? "other" : name;
        try { sessionStorage.setItem("kiezPick", JSON.stringify({ d: di, k: b.getAttribute("data-k") })); } catch (err) {}
      });
    });
  }
  if (dWrap && picker && districts.length) {
    dWrap.innerHTML = districts.map(function (d, i) {
      return '<button type="button" class="district" role="tab" aria-selected="' + (i === 0) + '" data-d="' + i + '">' + esc(L(d.name)) + (anyCovered(d) ? ' <span class="dot" aria-hidden="true"></span>' : '') + '</button>';
    }).join("");
    $$(".district", dWrap).forEach(function (b) {
      b.addEventListener("click", function () {
        $$(".district", dWrap).forEach(function (x) { x.setAttribute("aria-selected", "false"); });
        b.setAttribute("aria-selected", "true");
        if (kmsg) kmsg.hidden = true;
        renderKieze(+b.getAttribute("data-d"));
        try { sessionStorage.setItem("kiezPick", JSON.stringify({ d: +b.getAttribute("data-d"), k: null })); } catch (err) {}
      });
    });
    renderKieze(0);
    /* keep the chosen district and Kiez when switching EN/DE (same browser tab) */
    try {
      var pick = JSON.parse(sessionStorage.getItem("kiezPick") || "null");
      if (pick && districts[pick.d]) {
        var db = $('.district[data-d="' + pick.d + '"]', dWrap); if (db) db.click();
        if (pick.k !== null) { var kb = $('.kiez[data-k="' + pick.k + '"]', picker); if (kb) kb.click(); }
      }
    } catch (err) {}
  }

  /* ---- Request form ---- */
  if (form) {
    var params = new URLSearchParams(window.location.search);
    var wParam = params.get("where");
    if (wParam === "home" || wParam === "studio") setWhere(wParam);
    function syncWhere() {
      var w = $("input[name=where]:checked", form) || $("input[name=where]", form);
      var home = w.value === "home";
      var msg = $("#f-message");
      if (msg && msg.dataset.phHome) msg.placeholder = home ? msg.dataset.phHome : msg.dataset.phStudio;
      $$("[data-home-only]", form).forEach(function (el) { el.hidden = !home; });
      var addr = $("input[name=address]", form); if (addr) addr.required = home;
      var tbl = $("input[name=has_table]", form); if (tbl) tbl.required = home;
    }
    $$("input[name=where]", form).forEach(function (r) { r.addEventListener("change", syncWhere); });
    syncWhere();

    var status = $("#form-status"), btn = $("button[type=submit]", form);
    /* phone: at least 7 digits, only digits, spaces and + - / ( ) */
    var phoneIn = $("input[name=phone]", form);
    function checkPhone() {
      if (!phoneIn) return;
      var v = phoneIn.value.trim(), digits = v.replace(/\D/g, "").length;
      phoneIn.setCustomValidity(v && (digits < 7 || digits > 15 || /[^\d\s+\-\/().]/.test(v)) ? T.badPhone : "");
    }
    if (phoneIn) phoneIn.addEventListener("input", checkPhone);
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      checkPhone();
      if (!form.reportValidity()) return;
      if (!SITE.formAccessKey || SITE.formAccessKey.indexOf("YOUR-") === 0) { status.textContent = T.notReady; status.className = "form-status error"; return; }
      var fd = new FormData(form);
      if (fd.get("botcheck")) return;
      var home = fd.get("where") === "home";
      var payload = {
        access_key: SITE.formAccessKey,
        subject: T.subject + " · " + String(fd.get("name") || "").trim() + (fd.get("date") ? " · " + fd.get("date") : ""),
        from_name: "Slow Space website",
        "Name": fd.get("name"), "Phone": fd.get("phone") || "–",
        "Session": sessSel ? sessSel.options[sessSel.selectedIndex].text : "–",
        "Where": home ? T.home : T.studio,
        "Address": home ? fd.get("address") : "–",
        "Massage table": home ? (fd.get("has_table") ? "yes" : "no") : "–",
        "Preferred date": fd.get("date") || "–", "Preferred time": fd.get("time") || "–",
        "Message": fd.get("message") || "–", "Language": lang.toUpperCase()
      };
      btn.disabled = true; var label = btn.textContent; btn.textContent = T.sending;
      status.textContent = ""; status.className = "form-status";
      fetch("https://api.web3forms.com/submit", {
        method: "POST", headers: { "Content-Type": "application/json", "Accept": "application/json" }, body: JSON.stringify(payload)
      }).then(function (r) { return r.json(); }).then(function (res) {
        if (!res.success) throw new Error(res.message || "error");
        form.hidden = true;
        var ok = $("#form-success"); ok.hidden = false; ok.focus();
      }).catch(function () {
        status.textContent = T.failed; status.className = "form-status error";
        btn.disabled = false; btn.textContent = label;
      });
    });
  }

  /* ---- Event request form (Quiet Room page) ---- */
  var ev = $("#event-form");
  if (ev) {
    var evStatus = $("#event-status"), evBtn = $("button[type=submit]", ev);
    ev.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!ev.reportValidity()) return;
      if (!SITE.formAccessKey || SITE.formAccessKey.indexOf("YOUR-") === 0) { evStatus.textContent = T.notReady; evStatus.className = "form-status error"; return; }
      var fd = new FormData(ev);
      if (fd.get("botcheck")) return;
      var payload = {
        access_key: SITE.formAccessKey,
        subject: "Quiet Room · " + (lang === "de" ? "Event-Anfrage" : "Event request") + " · " + fd.get("name"),
        from_name: "Slow Space website",
        replyto: (String(fd.get("contact") || "").match(/[^\s,;]+@[^\s,;]+/) || [undefined])[0],
        "Name": fd.get("name"), "Contact": fd.get("contact"),
        "Dates": fd.get("dates") || "–", "Place": fd.get("place") || "–",
        "Message": fd.get("message") || "–", "Language": lang.toUpperCase()
      };
      evBtn.disabled = true; var label = evBtn.textContent; evBtn.textContent = T.sending;
      evStatus.textContent = ""; evStatus.className = "form-status";
      fetch("https://api.web3forms.com/submit", {
        method: "POST", headers: { "Content-Type": "application/json", "Accept": "application/json" }, body: JSON.stringify(payload)
      }).then(function (r) { return r.json(); }).then(function (res) {
        if (!res.success) throw new Error(res.message || "error");
        ev.hidden = true;
        var ok = $("#event-success"); ok.hidden = false; ok.focus();
      }).catch(function () {
        evStatus.textContent = T.failed; evStatus.className = "form-status error";
        evBtn.disabled = false; evBtn.textContent = label;
      });
    });
  }

  /* ---- Phone bottom bar: hide while the same button is on screen or you are in the form ---- */
  var mbar = $(".mbar");
  if (mbar && "IntersectionObserver" in window) {
    var watch = $$(".hero-ctas, #request, #event-request"), seen = new Set();
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) seen.add(en.target); else seen.delete(en.target); });
      mbar.classList.toggle("hide", seen.size > 0);
    }, { threshold: 0 });
    watch.forEach(function (el) { io.observe(el); });
  }

  var y = $("#year"); if (y) y.textContent = new Date().getFullYear();

  /* ---- Arriving from the language switch: jump straight to the same section ---- */
  var jumpId = null;
  try { jumpId = sessionStorage.getItem("langJump"); sessionStorage.removeItem("langJump"); } catch (err) {}
  /* ...or from a link on another page (e.g. "About me" on the events page): land the same way as in-page links */
  if (!jumpId && window.location.hash.length > 1) { try { jumpId = decodeURIComponent(window.location.hash.slice(1)); } catch (err) {} }
  var jumpEl = jumpId && document.getElementById(jumpId);
  if (jumpEl && !jumpEl.closest("main")) jumpEl = null;
  if (jumpEl) {
    var root = document.documentElement;
    navLock = true; if (header) header.classList.remove("away");
    var jump = function () {
      root.style.scrollBehavior = "auto";
      window.scrollTo(0, landingY(jumpEl));
      root.style.scrollBehavior = "";
      clearTimeout(jump._t); jump._t = setTimeout(function () { navLock = false; }, 800);
    };
    jump();
    history.replaceState(null, "", window.location.pathname + window.location.search + "#" + jumpId);
    /* fonts and images can shift the page a little while loading; jump again once they're in */
    window.addEventListener("load", jump, { once: true });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(jump);
  }
})();
