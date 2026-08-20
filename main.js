(function () {
  "use strict";

  var D = window.SDV_DATA || {};
  var LS_KEY = "ourValley:v1";
  var TOTAL = 9;
  var UNLOCK = 3;

  var state = loadState();

  function loadState() {
    try {
      var raw = localStorage.getItem(LS_KEY);
      if (raw) {
        var s = JSON.parse(raw);
        return { harvested: s.harvested || [], lettersRead: typeof s.lettersRead === "number" ? s.lettersRead : (s.letterRead ? 1 : 0), music: s.music !== false, easter: s.easter || 0, npcClicks: s.npcClicks || 0, fishCaught: s.fishCaught || 0, fishAttempts: s.fishAttempts || 0, mined: s.mined || [], gems: s.gems || [], wishDone: s.wishDone || [], guided: !!s.guided };
      }
    } catch (e) {}
    return { harvested: [], lettersRead: 0, music: true, easter: 0, npcClicks: 0, fishCaught: 0, fishAttempts: 0, mined: [], gems: [], wishDone: [], guided: false };
  }
  function saveState() {
    try { localStorage.setItem(LS_KEY, JSON.stringify(state)); } catch (e) {}
  }

  var titleScreen = document.getElementById("titleScreen");
  var farmScreen = document.getElementById("farmScreen");
  var enterBtn = document.getElementById("enterBtn");
  var logoTitle = document.getElementById("logoTitle");
  var starfield = document.getElementById("starfield");
  var skyCanvas = document.getElementById("sky");
  var fireCanvas = document.getElementById("fireCanvas");
  var bagCount = document.getElementById("bagCount");
  var musicBtn = document.getElementById("musicBtn");
  var mailbox = document.getElementById("mailbox");
  var mailDot = document.getElementById("mailDot");
  var farmGrid = document.getElementById("farmGrid");
  var npc = document.getElementById("npc");
  var nightControls = document.getElementById("nightControls");
  var lanternBtn = document.getElementById("lanternBtn");
  var cardModal = document.getElementById("cardModal");
  var letterModal = document.getElementById("letterModal");
  var calendarModal = document.getElementById("calendarModal");
  var fishModal = document.getElementById("fishModal");
  var pwModal = document.getElementById("pwModal");
  var galleryModal = document.getElementById("galleryModal");
  var mineModal = document.getElementById("mineModal");
  var mineGrid = document.getElementById("mineGrid");
  var mineGems = document.getElementById("mineGems");
  var bagModal = document.getElementById("bagModal");
  var bagList = document.getElementById("bagList");
  var toastEl = document.getElementById("toast");

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.remove("hidden");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(function () { toastEl.classList.add("hidden"); }, 2600);
  }

  function resizeCanvas(cv) {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    cv.width = cv.clientWidth * dpr;
    cv.height = cv.clientHeight * dpr;
  }
  function ctxOf(cv) { return cv.getContext("2d"); }
  function isMobile() { return window.matchMedia("(max-width: 767px)").matches; }

  var tStars = [];
  var tMeteor = null;
  function initTitle() {
    resizeCanvas(starfield);
    var w = starfield.width, h = starfield.height;
    tStars = [];
    var n = isMobile() ? 90 : 150;
    for (var i = 0; i < n; i++) {
      tStars.push({ x: Math.random() * w, y: Math.random() * h, r: Math.random() * 1.6 + 0.5, p: Math.random() * Math.PI * 2, s: Math.random() * 0.025 + 0.006 });
    }
    requestAnimationFrame(titleLoop);
  }
  function titleLoop() {
    if (!titleScreen.classList.contains("active")) return;
    var ctx = ctxOf(starfield);
    var w = starfield.width, h = starfield.height;
    ctx.clearRect(0, 0, w, h);
    var g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, "#0b0b2a");
    g.addColorStop(0.6, "#1a1040");
    g.addColorStop(1, "#3a1f5c");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    for (var i = 0; i < tStars.length; i++) {
      var st = tStars[i];
      st.p += st.s;
      ctx.globalAlpha = 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(st.p));
      ctx.fillStyle = "#fdf6e3";
      ctx.fillRect(st.x, st.y, st.r, st.r);
    }
    ctx.globalAlpha = 1;
    if (!tMeteor && Math.random() < 0.004) {
      tMeteor = { x: Math.random() * w * 0.6, y: -20, vx: 6 + Math.random() * 3, vy: 3.5 + Math.random() * 2, life: 1 };
    }
    if (tMeteor) {
      var m = tMeteor;
      m.x += m.vx; m.y += m.vy; m.life -= 0.012;
      ctx.strokeStyle = "rgba(255,240,210," + Math.max(0, m.life) + ")";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(m.x, m.y);
      ctx.lineTo(m.x - m.vx * 6, m.y - m.vy * 6);
      ctx.stroke();
      if (m.life <= 0 || m.y > h) tMeteor = null;
    }
    requestAnimationFrame(titleLoop);
  }

  var skyStars = [];
  var fireflies = [];
  var skyRunning = false;
  function startSky() {
    resizeCanvas(skyCanvas);
    resizeCanvas(fireCanvas);
    var w = skyCanvas.width, h = skyCanvas.height;
    skyStars = []; fireflies = [];
    var n = isMobile() ? 50 : 90;
    for (var i = 0; i < n; i++) {
      skyStars.push({ x: Math.random() * w, y: Math.random() * h * 0.7, r: Math.random() * 1.4 + 0.4, p: Math.random() * Math.PI * 2, s: Math.random() * 0.03 + 0.008 });
    }
    for (var j = 0; j < 8; j++) {
      fireflies.push({ x: Math.random() * w, y: h * 0.4 + Math.random() * h * 0.5, vx: (Math.random() - 0.5) * 0.6, vy: (Math.random() - 0.5) * 0.4, p: Math.random() * Math.PI * 2 });
    }
    if (!skyRunning) { skyRunning = true; requestAnimationFrame(skyLoop); }
  }
  function skyLoop() {
    if (!farmScreen.classList.contains("active")) { skyRunning = false; return; }
    var ctx = ctxOf(skyCanvas);
    var w = skyCanvas.width, h = skyCanvas.height;
    var night = farmScreen.classList.contains("night");
    ctx.clearRect(0, 0, w, h);
    var g = ctx.createLinearGradient(0, 0, 0, h);
    if (night) {
      g.addColorStop(0, "#07071f");
      g.addColorStop(1, "#1c1142");
    } else {
      g.addColorStop(0, "#2a1a5e");
      g.addColorStop(0.55, "#5a3a8a");
      g.addColorStop(1, "#c96f9e");
    }
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    if (!night) {
      ctx.fillStyle = "#ffe9b8";
      ctx.beginPath();
      ctx.arc(w * 0.82, h * 0.18, Math.min(w, h) * 0.05, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#5a3a8a";
      ctx.beginPath();
      ctx.arc(w * 0.82, h * 0.18, Math.min(w, h) * 0.045, 0, Math.PI * 2);
      ctx.fill();
    }
    for (var i = 0; i < skyStars.length; i++) {
      var st = skyStars[i];
      st.p += st.s;
      ctx.globalAlpha = (night ? 0.8 : 0.4) * (0.5 + 0.5 * Math.sin(st.p));
      ctx.fillStyle = "#fdf6e3";
      ctx.fillRect(st.x, st.y, st.r, st.r);
    }
    ctx.globalAlpha = 1;
    for (var j = 0; j < fireflies.length; j++) {
      var f = fireflies[j];
      f.x += f.vx; f.y += f.vy; f.p += 0.05;
      if (f.x < 0 || f.x > w) f.vx *= -1;
      if (f.y < 0 || f.y > h) f.vy *= -1;
      var a = 0.3 + 0.7 * Math.abs(Math.sin(f.p));
      ctx.fillStyle = "rgba(255,244,160," + a + ")";
      ctx.fillRect(f.x, f.y, 2.2, 2.2);
    }
    requestAnimationFrame(skyLoop);
  }

  var memories = (D.memories || []).slice(0, TOTAL);
  var crops = D.crops || [];
  var plots = [];

  function buildFarm() {
    farmGrid.innerHTML = "";
    plots = [];
    for (var i = 0; i < TOTAL; i++) {
      var div = document.createElement("div");
      div.className = "plot mature";
      div.setAttribute("data-idx", String(i));
      var span = document.createElement("span");
      span.className = "crop";
      var crop = crops[i] || "🥕";
      if (crop.indexOf("assets/") === 0) {
        var cimg = document.createElement("img");
        cimg.className = "crop-img";
        cimg.src = crop;
        cimg.alt = "作物";
        span.appendChild(cimg);
      } else {
        span.textContent = crop;
      }
      div.appendChild(span);
      if (state.harvested.indexOf(i) >= 0) {
        div.classList.remove("mature");
        div.classList.add("harvested");
        span.textContent = "";
      }
      div.addEventListener("click", function (e) {
        var idx = Number(this.getAttribute("data-idx"));
        harvest(idx);
      });
      farmGrid.appendChild(div);
      plots.push(div);
    }
    updateBag();
    renderHearts();
  }

  function harvest(idx) {
    if (state.harvested.indexOf(idx) >= 0) return;
    var plot = plots[idx];
    if (!plot || !plot.classList.contains("mature")) return;
    plot.classList.add("shake");
    setTimeout(function () {
      plot.classList.remove("mature", "shake");
      plot.classList.add("harvested");
      var span = plot.querySelector(".crop");
      if (span) span.textContent = "";
      state.harvested.push(idx);
      saveState();
      updateBag();
      openCard(memories[idx]);
      if (state.harvested.length === UNLOCK) {
        mailbox.classList.remove("hidden");
        mailbox.classList.add("shake");
        mailDot.classList.remove("hidden");
        showToast("信箱亮了，有一封信 📮");
        setTimeout(function () { mailbox.classList.remove("shake"); }, 600);
      }
    }, 420);
  }

  function letterUnlocked(idx) {
    var h = state.harvested.length;
    return idx === 0 ? h >= 3 : idx === 1 ? h >= 6 : h >= 9;
  }
  function nextLetterIdx() {
    var drafts = D.letterDrafts || [];
    for (var i = state.lettersRead; i < drafts.length; i++) {
      if (letterUnlocked(i)) return i;
    }
    return -1;
  }
  function updateBag() {
    bagCount.textContent = "收获 " + state.harvested.length + "/" + TOTAL;
    var wasHidden = mailbox.classList.contains("hidden");
    var hasUnread = nextLetterIdx() >= 0;
    if (state.harvested.length >= UNLOCK) {
      mailbox.classList.remove("hidden");
      if (hasUnread) mailDot.classList.remove("hidden");
      else mailDot.classList.add("hidden");
    }
    if (wasHidden && !mailbox.classList.contains("hidden") && hasUnread) {
      showToast("📮 信箱里来了一封信，点开看看");
    }
  }

  function openCard(mem) {
    if (!mem) return;
    document.getElementById("cardIcon").textContent = mem.icon || "✨";
    document.getElementById("cardYear").textContent = mem.phase || mem.year || "";
    document.getElementById("cardSeason").textContent = (mem.season ? "· " + mem.season : "");
    var dateEl = document.getElementById("cardDate");
    if (mem.date) { dateEl.textContent = mem.date; dateEl.style.display = ""; }
    else { dateEl.textContent = ""; dateEl.style.display = "none"; }
    document.getElementById("cardText").textContent = mem.text || "";
    cardModal.classList.remove("hidden");
  }
  document.getElementById("cardClose").addEventListener("click", function () {
    cardModal.classList.add("hidden");
  });

  var twTimer = null;
  var letterDone = false;
  var letterReadPending = false;
  var currentLetterIdx = 0;
  function openLetter() {
    var drafts = D.letterDrafts || [""];
    var idx = nextLetterIdx();
    if (idx < 0) {
      showToast("信都读完啦，想再看可以重新打开信箱～");
      idx = Math.max(0, Math.min(state.lettersRead - 1, drafts.length - 1));
    }
    letterReadPending = idx >= state.lettersRead;
    currentLetterIdx = idx;
    document.getElementById("letterTitle").textContent = D.letterTitle || "致我的农场合伙人";
    var sign = D.letterSign; if (Array.isArray(sign)) sign = sign[idx]; document.getElementById("letterSign").textContent = sign || "8.12 · 三周年";
    var body = document.getElementById("letterBody");
    letterDone = false;
    letterModal.classList.remove("hidden");
    typeLetter(drafts[idx], body);
  }
  function typeLetter(text, el) {
    var i = 0;
    el.textContent = "";
    clearTimeout(twTimer);
    function step() {
      if (i < text.length) {
        el.textContent += text.charAt(i);
        i++;
        twTimer = setTimeout(step, 26);
      } else {
        letterDone = true;
      }
    }
    step();
  }
  document.getElementById("letterBody").addEventListener("click", function () {
    if (!letterDone) {
      clearTimeout(twTimer);
      var el = this;
      var drafts = D.letterDrafts || [""];
      el.textContent = drafts[currentLetterIdx] || "";
      letterDone = true;
    }
  });
  document.getElementById("letterClose").addEventListener("click", function () {
    letterModal.classList.add("hidden");
    if (letterReadPending) {
      state.lettersRead = (state.lettersRead || 0) + 1;
      saveState();
      updateBag();
      if (state.lettersRead === 1) startNight();
    }
  });
  mailbox.addEventListener("click", function () {
    openLetter();
  });

  function startNight() {
    farmScreen.classList.add("night");
    nightControls.classList.remove("hidden");
    showToast("夜晚降临了，抬头看看天空 ✨");
  }

  var parts = [];
  var fireRunning = false;
  function spawnBurst(x, y) {
    var colors = ["#ff9ec7", "#c39bff", "#ffd98a", "#9ee0ff"];
    var c = colors[Math.floor(Math.random() * colors.length)];
    var n = isMobile() ? 36 : 56;
    for (var i = 0; i < n; i++) {
      var ang = Math.random() * Math.PI * 2;
      var sp = Math.random() * 4.2 + 1.4;
      parts.push({ x: x, y: y, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp - 1, life: 1, decay: 0.008 + Math.random() * 0.012, color: c, r: Math.random() * 2.4 + 1 });
    }
    if (!fireRunning) fireLoop();
  }
  function fireLoop() {
    fireRunning = true;
    var ctx = ctxOf(fireCanvas);
    ctx.clearRect(0, 0, fireCanvas.width, fireCanvas.height);
    for (var i = parts.length - 1; i >= 0; i--) {
      var p = parts[i];
      p.x += p.vx; p.y += p.vy; p.vy += 0.06; p.life -= p.decay;
      if (p.life <= 0) { parts.splice(i, 1); continue; }
      ctx.globalAlpha = Math.max(0, p.life);
      ctx.fillStyle = p.color;
      ctx.fillRect(p.x, p.y, p.r, p.r);
    }
    ctx.globalAlpha = 1;
    if (parts.length > 0) {
      requestAnimationFrame(fireLoop);
    } else {
      fireRunning = false;
      ctx.clearRect(0, 0, fireCanvas.width, fireCanvas.height);
    }
  }

  farmScreen.addEventListener("click", function (e) {
    if (!farmScreen.classList.contains("night")) return;
    var t = e.target;
    if (t.closest && t.closest(".plot,.pixel-btn,.icon-btn,.mailbox,.npc,.pond,.mine,.bag")) return;
    spawnBurst(e.clientX, e.clientY);
  });

  function spawnLantern(clientX, clientY) {
    var el = document.createElement("div");
    el.className = "lantern";
    var w = window.innerWidth, h = window.innerHeight;
    var cx = (typeof clientX === "number") ? clientX : (w * (0.1 + Math.random() * 0.8));
    var cy = (typeof clientY === "number") ? clientY : (h * (0.74 + Math.random() * 0.14));
    var gridEl = document.getElementById("farmGrid");
    var gRect = gridEl ? gridEl.getBoundingClientRect() : null;
    if (gRect && cx >= gRect.left - 10 && cx <= gRect.right + 10 && cy >= gRect.top - 10 && cy <= gRect.bottom + 10) {
      cx = (gRect.left - 24 > 16) ? (gRect.left - 24) : (gRect.right + 24);
    }
    el.style.left = Math.max(6, Math.min(94, cx / w * 100)) + "%";
    el.style.bottom = Math.max(8, Math.min(88, (h - cy) / h * 100)) + "%";
    el.style.animationDuration = (10 + Math.random() * 6) + "s";
    var span = document.createElement("span");
    span.textContent = D.lanternWish || "愿我们的秋天，年年都有好收成";
    el.appendChild(span);
    document.body.appendChild(el);
    el.addEventListener("animationend", function () { el.remove(); });
  }
  lanternBtn.addEventListener("click", function () {
    if (!farmScreen.classList.contains("night")) return;
    spawnLantern();
  });
  var lpTimer = null;
  farmScreen.addEventListener("pointerdown", function (e) {
    var t = e.target;
    if (t.closest && t.closest(".plot,.pixel-btn,.icon-btn,.mailbox,.npc,.pond,.mine,.bag")) return;
    lpTimer = setTimeout(function () {
      if (farmScreen.classList.contains("night")) spawnLantern(e.clientX, e.clientY);
    }, 650);
  });
  farmScreen.addEventListener("pointerup", function () { clearTimeout(lpTimer); });
  farmScreen.addEventListener("pointercancel", function () { clearTimeout(lpTimer); });

  var heartsEl = document.getElementById("hearts");
  function npcHearts() {
    var start = (D.npc && D.npc.startHearts) || 3;
    return Math.min(5, start + Math.floor((state.npcClicks || 0) / 3));
  }
  function renderHearts() {
    var n = npcHearts();
    if (heartsEl) heartsEl.textContent = new Array(n + 1).join("❤");
  }
  npc.addEventListener("click", function () {
    var before = npcHearts();
    state.npcClicks = (state.npcClicks || 0) + 1;
    var after = npcHearts();
    var milestones = (D.npc && D.npc.milestones) || {};
    if (after > before && milestones[after]) {
      showToast(milestones[after]);
    } else {
      var lines = (D.npc && D.npc.lines) || [];
      if (lines.length) showToast(lines[Math.floor(Math.random() * lines.length)]);
    }
    renderHearts();
    saveState();
  });

  // ---------- 山谷日历 ----------
  var calBtn = document.getElementById("calendarBtn");
  function buildCalendar() {
    var cal = D.calendar || {};
    var year = cal.year || new Date().getFullYear();
    var month = cal.month || new Date().getMonth() + 1;
    document.getElementById("calTitle").textContent = cal.title || (year + " · " + month + " 月");
    var weekEl = document.getElementById("calWeek");
    weekEl.innerHTML = "";
    var wk = cal.week || ["日", "一", "二", "三", "四", "五", "六"];
    for (var i = 0; i < wk.length; i++) {
      var wd = document.createElement("div");
      wd.textContent = wk[i];
      weekEl.appendChild(wd);
    }
    var grid = document.getElementById("calGrid");
    grid.innerHTML = "";
    var first = new Date(year, month - 1, 1).getDay();
    var days = new Date(year, month, 0).getDate();
    var events = cal.events || [];
    var now = new Date();
    var today = (now.getFullYear() === year && now.getMonth() === month - 1) ? now.getDate() : -1;
    var detail = document.getElementById("calDetail");
    detail.textContent = "点一点有标记的日子 ✨";
    for (var e = 0; e < first; e++) {
      var empty = document.createElement("div");
      empty.className = "cal-day empty";
      grid.appendChild(empty);
    }
    for (var d = 1; d <= days; d++) {
      var cell = document.createElement("div");
      cell.className = "cal-day";
      cell.textContent = String(d);
      if (d === today) cell.classList.add("today");
      var evt = null;
      for (var k = 0; k < events.length; k++) {
        if (events[k].day === d) { evt = events[k]; break; }
      }
      if (evt) {
        cell.classList.add("has-event");
        var flag = document.createElement("span");
        flag.className = "evt-flag";
        flag.textContent = evt.icon || "●";
        cell.appendChild(flag);
        cell.addEventListener("click", (function (ev) {
          return function () {
            detail.textContent = ev.label + " · " + month + " 月 " + ev.day + " 日\n" + (ev.text || "");
          };
        })(evt));
      }
      grid.appendChild(cell);
    }
  }
  calBtn.addEventListener("click", function () {
    buildCalendar();
    calendarModal.classList.remove("hidden");
  });
  document.getElementById("calClose").addEventListener("click", function () {
    calendarModal.classList.add("hidden");
  });

  // ---------- 池塘钓鱼 ----------
  var pond = document.getElementById("pond");
  var fishIconEl = document.getElementById("fishIcon");
  var fishPondEl = document.getElementById("fishPond");
  var fishCountEl = document.getElementById("fishCount");
  var fishAnim = null;
  var fishT = 0;
  var fishY = 0;
  var fishH = 0;
  var fishing = false;
  function randomLine(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }
  function updateFishCount() {
    fishCountEl.textContent = "已钓 " + (state.fishCaught || 0) + " 条 · 第 " + ((state.fishAttempts || 0) + 1) + " 竿";
  }
  function openFish() {
    fishing = true;
    fishT = 0;
    fishIconEl.classList.remove("caught", "in-zone", "scared");
    fishIconEl.textContent = "🐟";
    fishPondEl.classList.remove("active");
    var hintEl = document.getElementById("fishHint");
    if (hintEl) hintEl.textContent = "等星星鱼游进发光区，点一下水面收竿";
    clearTimeout(fishSuccessT);
    fishModal.classList.remove("hidden");
    fishH = fishPondEl.clientHeight || 220;
    updateFishCount();
    if (!fishAnim) fishLoop();
  }
  function fishLoop() {
    if (!fishing) { fishAnim = null; return; }
    fishT += 0.045;
    fishY = fishH * 0.5 + Math.sin(fishT) * fishH * 0.3;
    var top = Math.max(4, Math.min(fishH - 40, fishY - 17));
    fishIconEl.style.top = top + "px";
    var zoneTop = fishH * 0.35, zoneH = fishH * 0.3;
    var inZone = Math.abs(fishY - (zoneTop + zoneH / 2)) < zoneH / 2;
    fishIconEl.classList.toggle("in-zone", inZone);
    fishPondEl.classList.toggle("active", inZone);
    fishAnim = requestAnimationFrame(fishLoop);
  }
  var fishSuccessT = null;
  function rippleAt(e) {
    var rect = fishPondEl.getBoundingClientRect();
    var r = document.createElement("span");
    r.className = "ripple";
    r.style.left = (e.clientX - rect.left) + "px";
    r.style.top = (e.clientY - rect.top) + "px";
    fishPondEl.appendChild(r);
    setTimeout(function () { r.remove(); }, 700);
  }
  fishPondEl.addEventListener("click", function (e) {
    if (!fishing) return;
    rippleAt(e);
    var zoneTop = fishH * 0.35, zoneH = fishH * 0.3;
    var inZone = Math.abs(fishY - (zoneTop + zoneH / 2)) < zoneH / 2;
    state.fishAttempts = (state.fishAttempts || 0) + 1;
    var guarantee = (D.fish && D.fish.guaranteeAfter) || 7;
    var forced = state.fishAttempts >= guarantee;
    var hintEl = document.getElementById("fishHint");
    var fails = (D.fish && D.fish.failLines) || [];
    if (inZone || forced) {
      state.fishCaught = (state.fishCaught || 0) + 1;
      state.fishAttempts = 0;
      saveState();
      fishing = false;
      cancelAnimationFrame(fishAnim);
      fishAnim = null;
      fishIconEl.classList.remove("in-zone");
      fishIconEl.classList.add("caught");
      fishIconEl.textContent = "🐟";
      fishPondEl.classList.remove("active");
      if (hintEl) hintEl.textContent = "钓到了！七夕星星鱼 ✨";
      var lines = (state.fishCaught === 1 && D.fish && D.fish.catchLines) ? D.fish.catchLines : ((D.fish && D.fish.againLines) || []);
      clearTimeout(fishSuccessT);
      fishSuccessT = setTimeout(function () {
        fishModal.classList.add("hidden");
        fishIconEl.classList.remove("caught");
        fishIconEl.textContent = "🐟";
        showToast(randomLine(lines));
      }, 1100);
    } else {
      saveState();
      updateFishCount();
      fishIconEl.classList.remove("in-zone");
      fishIconEl.classList.add("scared");
      setTimeout(function () { fishIconEl.classList.remove("scared"); }, 550);
      if (hintEl) hintEl.textContent = randomLine(fails);
      showToast(randomLine(fails));
    }
  });
  document.getElementById("fishClose").addEventListener("click", function () {
    fishing = false;
    cancelAnimationFrame(fishAnim);
    fishAnim = null;
    clearTimeout(fishSuccessT);
    fishModal.classList.add("hidden");
  });
  pond.addEventListener("click", function () {
    openFish();
  });

  // ---------- 小屋相册（密码门 + AES-GCM 解密） ----------
  var house = document.querySelector(".house");
  var pwInput = document.getElementById("pwInput");
  var unlockedPkg = null;
  function b64ToBuf(b64) {
    var bin = atob(b64);
    var arr = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
    return arr;
  }
  async function hashPw(pw) {
    var buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(pw));
    return btoa(String.fromCharCode.apply(null, new Uint8Array(buf)));
  }
  async function loadPhotoPkg() {
    if (window._photoPkg) return window._photoPkg;
    if (!(D.photoWall && D.photoWall.file)) return null;
    try {
      var res = await fetch(D.photoWall.file);
      if (!res.ok) return null;
      window._photoPkg = await res.json();
      return window._photoPkg;
    } catch (e) { return null; }
  }
  async function tryUnlock(pw) {
    var pkg = await loadPhotoPkg();
    if (!pkg) { showToast("相册包不存在：请先运行 node scripts/make-photos.mjs"); return null; }
    var h = await hashPw(pw);
    if (h !== pkg.check) return null;
    var enc = new TextEncoder();
    var salt = b64ToBuf(pkg.kdf.salt);
    var iv = b64ToBuf(pkg.iv);
    var tag = b64ToBuf(pkg.tag);
    var data = b64ToBuf(pkg.data);
    var material = await crypto.subtle.importKey("raw", enc.encode(pw), "PBKDF2", false, ["deriveKey"]);
    var key = await crypto.subtle.deriveKey({ name: "PBKDF2", salt: salt, iterations: pkg.kdf.iterations, hash: "SHA-256" }, material, { name: "AES-GCM", length: 256 }, false, ["decrypt"]);
    var combined = new Uint8Array(data.length + tag.length);
    combined.set(data);
    combined.set(tag, data.length);
    var pt = await crypto.subtle.decrypt({ name: "AES-GCM", iv: iv }, key, combined);
    return JSON.parse(new TextDecoder().decode(pt));
  }
  function showGallery(pkg) {
    var grid = document.getElementById("galleryGrid");
    grid.innerHTML = "";
    var photos = (pkg.photos || []);
    for (var i = 0; i < photos.length; i++) {
      var p = photos[i];
      var card = document.createElement("div");
      card.className = "photo-card";
      var img = document.createElement("img");
      img.src = "data:" + (p.mime || "image/jpeg") + ";base64," + p.data;
      img.alt = p.caption || "回忆照片";
      img.loading = "lazy";
      card.appendChild(img);
      var cap = document.createElement("div");
      cap.className = "photo-cap";
      cap.textContent = p.caption || "";
      card.appendChild(cap);
      if (p.date) {
        var dt = document.createElement("div");
        dt.className = "photo-date";
        dt.textContent = p.date;
        card.appendChild(dt);
      }
      grid.appendChild(card);
    }
    galleryModal.classList.remove("hidden");
  }
  house.addEventListener("click", async function () {
    if (!(D.photoWall && D.photoWall.enabled)) { showToast("小屋相册还没准备好 🏡"); return; }
    if (unlockedPkg) { showGallery(unlockedPkg); return; }
    document.getElementById("pwHint").textContent = (D.photoWall && D.photoWall.hint) || "";
    pwInput.value = "";
    pwModal.classList.remove("hidden");
    setTimeout(function () { pwInput.focus(); }, 100);
  });
  document.getElementById("pwOk").addEventListener("click", async function () {
    var pw = pwInput.value.trim();
    if (!pw) { showToast("先输入口令哦"); return; }
    var pkg = await tryUnlock(pw);
    if (pkg) {
      unlockedPkg = pkg;
      pwModal.classList.add("hidden");
      showGallery(pkg);
    } else {
      showToast("口令不对，再想想？");
      var box = document.querySelector(".pw-box");
      box.classList.add("pw-shake");
      setTimeout(function () { box.classList.remove("pw-shake"); }, 500);
    }
  });
  document.getElementById("pwCancel").addEventListener("click", function () {
    pwModal.classList.add("hidden");
  });
  document.getElementById("galleryClose").addEventListener("click", function () {
    galleryModal.classList.add("hidden");
  });
  pwInput.addEventListener("keydown", function (e) {
    if (e.key === "Enter") document.getElementById("pwOk").click();
  });

  // ---------- 矿洞挖矿 ----------
  var mine = document.getElementById("mine");
  var mineClose = document.getElementById("mineClose");
  var MINE_GEMS = [2, 5, 8];
  function gemInfo(idx) {
    var gi = (D.mining && D.mining.gemYears) || {};
    var yearIdx = MINE_GEMS.indexOf(idx);
    return yearIdx >= 0 ? gi[yearIdx] : null;
  }
  function renderMineGems() {
    mineGems.innerHTML = "";
    var gi = (D.mining && D.mining.gemYears) || {};
    for (var k = 0; k < 3; k++) {
      var g = gi[k] || {};
      var got = state.gems.indexOf(k) >= 0;
      var slot = document.createElement("div");
      slot.className = "gem-slot" + (got ? " found" : "");
      var dot = document.createElement("span");
      dot.className = "gem-dot";
      dot.style.background = got ? (g.color || "#ffd98a") : "#2a2233";
      var yr = document.createElement("span");
      yr.className = "gem-year";
      yr.textContent = g.year || ("第" + (k + 1) + "年");
      var tx = document.createElement("span");
      tx.className = "gem-text";
      tx.textContent = got ? (g.text || "找到啦") : "？";
      slot.appendChild(dot);
      slot.appendChild(yr);
      slot.appendChild(tx);
      mineGems.appendChild(slot);
    }
    if (state.gems.length >= 3) {
      var done = document.createElement("div");
      done.className = "mine-done";
      done.textContent = (D.mining && D.mining.allDone) || "三颗宝石集齐了！";
      mineGems.appendChild(done);
    }
  }
  function buildMine() {
    mineGrid.innerHTML = "";
    var total = (D.mining && D.mining.rocks) || 9;
    for (var i = 0; i < total; i++) {
      var rock = document.createElement("div");
      rock.className = "rock";
      rock.setAttribute("data-rock", String(i));
      if (state.mined.indexOf(i) >= 0) {
        rock.classList.add("broken");
        var minedInfo = gemInfo(i);
        if (minedInfo && state.gems.indexOf(MINE_GEMS.indexOf(i)) >= 0) {
          rock.textContent = "💎";
          rock.classList.add("gem-got");
          rock.style.borderColor = minedInfo.color || "#ffd98a";
          rock.style.boxShadow = "0 0 14px " + (minedInfo.color || "#ffd98a");
        } else {
          rock.textContent = "";
        }
      } else {
        rock.textContent = "";
        rock.addEventListener("click", (function (idx) {
          return function () { mineRock(idx, this); };
        })(i));
      }
      mineGrid.appendChild(rock);
    }
  }
  function mineRock(idx, el) {
    if (state.mined.indexOf(idx) >= 0) return;
    state.mined.push(idx);
    var gi = gemInfo(idx);
    var yearIdx = MINE_GEMS.indexOf(idx);
    if (yearIdx >= 0 && state.gems.indexOf(yearIdx) < 0) state.gems.push(yearIdx);
    saveState();
    el.classList.add("shake");
    setTimeout(function () {
      el.classList.add("broken");
      el.classList.remove("shake");
      if (gi) {
        el.textContent = "💎";
        el.classList.add("gem-got");
        el.style.borderColor = gi.color || "#ffd98a";
        el.style.boxShadow = "0 0 14px " + (gi.color || "#ffd98a");
        showToast("挖到了" + (gi.year || "") + "的宝石：" + (gi.text || ""));
      } else {
        el.textContent = "";
        var empties = (D.mining && D.mining.emptyLines) || [];
        showToast(empties[Math.floor(Math.random() * empties.length)]);
      }
      renderMineGems();
      if (state.gems.length >= 3) {
        setTimeout(function () {
          showToast((D.mining && D.mining.allDone) || "三颗宝石凑成一句话：明年也一起种地。");
        }, 700);
      }
    }, 350);
  }
  function openMine() {
    buildMine();
    renderMineGems();
    mineModal.classList.remove("hidden");
  }
  mine.addEventListener("click", openMine);
  mineClose.addEventListener("click", function () { mineModal.classList.add("hidden"); });

  // ---------- 背包回看回忆卡 ----------
  var bagClose = document.getElementById("bagClose");
  bagCount.addEventListener("click", function () { openBag(); });
  function openBag() {
    bagList.innerHTML = "";
    var got = state.harvested.slice().sort(function (a, b) { return a - b; });
    if (!got.length) {
      var empty = document.createElement("p");
      empty.className = "bag-empty";
      empty.textContent = "还没有收获，去田里看看吧 🌱";
      bagList.appendChild(empty);
    } else {
      for (var i = 0; i < got.length; i++) {
        var mem = memories[got[i]];
        if (!mem) continue;
        var item = document.createElement("div");
        item.className = "bag-item";
        var ic = document.createElement("span");
        ic.className = "bag-item-icon";
        ic.textContent = mem.icon || "✨";
        var tx = document.createElement("span");
        tx.className = "bag-item-text";
        tx.textContent = (mem.phase || mem.year || "") + (mem.season ? "·" + mem.season : "") + " " + (mem.text || "").slice(0, 18);
        item.appendChild(ic);
        item.appendChild(tx);
        (function (m) {
          item.addEventListener("click", function () { openCard(m); });
        })(mem);
        bagList.appendChild(item);
      }
    }
    bagModal.classList.remove("hidden");
  }
  bagClose.addEventListener("click", function () { bagModal.classList.add("hidden"); });

  var audioCtx = null;
  var musicTimer = null;
  var step = 0;
  var MELODY = [0, 2, 4, 7, 9, 7, 4, 2, 4, 9, 7, 5, 4, 2, 0, -2];
  var BASE = 523.25;
  var STEP_MS = 230;
  function ensureAudio() {
    if (!audioCtx) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (AC) audioCtx = new AC();
    }
    if (audioCtx && audioCtx.state === "suspended") { audioCtx.resume(); }
  }
  function note(freq, t, dur) {
    if (!audioCtx) return;
    var o = audioCtx.createOscillator();
    var g = audioCtx.createGain();
    o.type = "triangle";
    o.frequency.value = freq;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.1, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(audioCtx.destination);
    o.start(t); o.stop(t + dur + 0.05);
  }
  function tick() {
    if (!audioCtx) return;
    var now = audioCtx.currentTime;
    var semis = MELODY[step % MELODY.length];
    note(BASE * Math.pow(2, semis / 12), now, 0.42);
    if (step % 4 === 0) note(BASE / 2, now, 0.6);
    step++;
  }
  function startMusic() {
    if (!audioCtx || musicTimer) return;
    musicTimer = setInterval(tick, STEP_MS);
  }
  function stopMusic() {
    if (musicTimer) { clearInterval(musicTimer); musicTimer = null; }
  }
  function syncMusicBtn() {
    if (state.music) { musicBtn.textContent = "♪"; musicBtn.classList.remove("off"); }
    else { musicBtn.textContent = "✕"; musicBtn.classList.add("off"); }
  }
  musicBtn.addEventListener("click", function () {
    ensureAudio();
    state.music = !state.music;
    saveState();
    if (state.music) startMusic(); else stopMusic();
    syncMusicBtn();
  });
  syncMusicBtn();

  enterBtn.addEventListener("click", function () {
    ensureAudio();
    titleScreen.classList.remove("active");
    farmScreen.classList.add("active");
    startSky();
    buildFarm();
    if (state.music) startMusic();
    if (state.lettersRead >= 1) {
      farmScreen.classList.add("night");
      nightControls.classList.remove("hidden");
    }
    if (!state.guided) {
      state.guided = true;
      saveState();
      var guide = [
        "🌾 点一株作物，收获一段回忆",
        "📮 每收满 3 株，信箱就来一封信（共三封）",
        "🏠 点小屋，输密码看相册（提示就在密码框上）",
        "🎣 池塘能钓星星鱼 · ⛏️ 矿洞藏着三颗宝石",
        "🌙 天黑后：点天空放烟花，长按空地放孔明灯"
      ];
      var gIdx = 0;
      var gT = setTimeout(function stepGuide() {
        if (gIdx < guide.length) {
          showToast(guide[gIdx]);
          gIdx++;
          gT = setTimeout(stepGuide, 2600);
        }
      }, 700);
    }
  });

  logoTitle.addEventListener("click", function () {
    state.easter = (state.easter || 0) + 1;
    saveState();
    if (state.easter === 7) {
      showToast("隐藏彩蛋：种地的人是你。🌾");
    }
  });
  var resetTimer = null;
  logoTitle.addEventListener("pointerdown", function () {
    resetTimer = setTimeout(function () {
      if (confirm("重置农场进度？")) {
        localStorage.removeItem(LS_KEY);
        location.reload();
      }
    }, 3000);
  });
  logoTitle.addEventListener("pointerup", function () { clearTimeout(resetTimer); });
  logoTitle.addEventListener("pointercancel", function () { clearTimeout(resetTimer); });

  var rz = null;
  window.addEventListener("resize", function () {
    clearTimeout(rz);
    rz = setTimeout(function () {
      if (titleScreen.classList.contains("active")) { resizeCanvas(starfield); initTitle(); }
      if (farmScreen.classList.contains("active")) startSky();
    }, 200);
  });

  // ---------- 七夕当天欢迎语 ----------
  (function () {
    var cal = D.calendar || {};
    var now = new Date();
    var events = cal.events || [];
    for (var i = 0; i < events.length; i++) {
      if (now.getFullYear() === cal.year && now.getMonth() === cal.month - 1 && now.getDate() === events[i].day) {
        setTimeout(function () {
          showToast("今天·" + events[i].label + "，山谷为你点灯 ✨");
        }, 900);
        break;
      }
    }
  })();

  // ---------- 在一起多少天 ----------
  function updateDaysCount() {
    var el = document.getElementById("daysCount");
    if (!el) return;
    var since = (D.meta && D.meta.since) || "";
    var t = since ? new Date(since) : null;
    if (!t || isNaN(t.getTime())) { el.style.display = "none"; return; }
    var now = new Date();
    var days = Math.floor((now - t) / 86400000);
    if (days < 0) days = 0;
    var years = Math.floor(days / 365);
    var text = (years >= 1 ? "在一起第 " + years + " 年 · " : "已在一起 ") + days + " 天";
    el.textContent = text;
  }

  // ---------- 心愿清单 ----------
  var wishBtn = document.getElementById("wishBtn");
  var wishModal = document.getElementById("wishModal");
  var wishListEl = document.getElementById("wishList");
  function renderWish() {
    var items = (D.wishlist || []);
    wishListEl.innerHTML = "";
    for (var i = 0; i < items.length; i++) {
      (function (it) {
        var li = document.createElement("li");
        li.className = "wish-item";
        var cb = document.createElement("input");
        cb.type = "checkbox";
        cb.checked = state.wishDone.indexOf(it.id) >= 0;
        var label = document.createElement("span");
        label.textContent = it.text;
        li.appendChild(cb);
        li.appendChild(label);
        if (cb.checked) li.classList.add("done");
        cb.addEventListener("change", function () {
          var arr = state.wishDone || [];
          if (cb.checked) { if (arr.indexOf(it.id) < 0) arr.push(it.id); }
          else { arr = arr.filter(function (x) { return x !== it.id; }); }
          state.wishDone = arr;
          saveState();
          li.classList.toggle("done", cb.checked);
        });
        wishListEl.appendChild(li);
      })(items[i]);
    }
  }
  if (wishBtn && wishModal) {
    wishBtn.addEventListener("click", function () { renderWish(); wishModal.classList.remove("hidden"); });
    document.getElementById("wishClose").addEventListener("click", function () { wishModal.classList.add("hidden"); });
  }

  initTitle();
  updateDaysCount();
})();