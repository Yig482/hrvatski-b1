/* Hrvatski do B1 — lessons, read-aloud, quizzes, spaced repetition */
(() => {
  const KEY = "hrb1-v1";
  // Review gaps in days, growing like the forgetting curve (Ebbinghaus):
  // each successful recall makes the memory last longer, so the next review comes later.
  const INTERVALS = [1, 2, 4, 7, 15, 30, 60];
  const CONFIRMS = 2; // after a mistake or a guess: answer right on 2 separate days before it moves on
  const PASS = 0.8;
  const REVIEW_CAP = 40;
  const $ = (s) => document.querySelector(s);
  const app = $("#app");

  // ---------- dates ----------
  const today = () => { const d = new Date(); return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 86400000); };
  const dayLabel = (n) => {
    const t = today();
    if (n <= t) return "today";
    if (n === t + 1) return "tomorrow";
    if (n - t < 7) return `in ${n - t} days`;
    const d = new Date(n * 86400000);
    return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });
  };

  // ---------- state ----------
  function load() {
    try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.items) return s; } catch (e) {}
    const t = today();
    // Mistakes carried over from our chat lessons, due today
    const seed = {};
    ["5-0", "5-1", "5-2"].forEach((id) => (seed[id] = { step: 0, due: t, confirm: CONFIRMS, lapses: 1, guesses: 0, last: null }));
    return { items: seed, done: {}, xp: 0, streak: 0, lastClassDay: null, rate: 0.85, showEn: false, history: [] };
  }
  let S = load();
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };

  // ---------- content helpers ----------
  const L = window.LESSONS;
  const lessonById = (id) => L.find((l) => l.id === id);
  const qById = (qid) => { const [l, i] = qid.split("-").map(Number); const les = lessonById(l); return les ? les.quiz[i] : null; };
  const qidsOf = (les) => les.quiz.map((_, i) => `${les.id}-${i}`);
  const isPassed = (id) => (S.done[id] || 0) >= PASS;
  const isUnlocked = (id) => id <= 6 || isPassed(id) || isPassed(id - 1);
  const nextLesson = () => L.find((l) => isUnlocked(l.id) && !isPassed(l.id));
  const dueIds = () => Object.entries(S.items)
    .filter(([id, it]) => it.due <= today() && qById(id))
    .sort((a, b) => a[1].due - b[1].due || b[1].lapses - a[1].lapses)
    .map(([id]) => id);

  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  // ---------- spaced repetition ----------
  function schedule(qid, correct, guessed) {
    const t = today();
    const it = S.items[qid];
    if (it && it.last === t && correct) return; // already scheduled today; a second right answer today doesn't count
    const n = it || { step: 0, due: t, confirm: 0, lapses: 0, guesses: 0, last: null, isNew: true };
    if (!correct) {
      n.step = 0; n.confirm = CONFIRMS; n.lapses++; n.due = t + 1;
    } else if (guessed) {
      n.step = 0; n.confirm = CONFIRMS; n.guesses++; n.due = t + 1;
    } else if (n.isNew) {
      n.step = 1; n.confirm = 0; n.due = t + INTERVALS[1];
    } else if (n.confirm > 0) {
      n.confirm--; n.step = n.confirm > 0 ? 0 : 1; n.due = t + INTERVALS[n.step];
    } else {
      n.step = Math.min(n.step + 1, INTERVALS.length - 1); n.due = t + INTERVALS[n.step];
    }
    delete n.isNew; n.last = t;
    S.items[qid] = n;
  }
  const status = (it) => it.confirm > 0 ? "checking" : it.step >= 5 ? "mastered" : "learning";

  // ---------- answer checking ----------
  const norm = (s) => String(s).toLowerCase().replace(/[.,!?¿¡»«"„“”'’:;()…–—-]/g, " ").replace(/\s+/g, " ").trim();
  const noDia = (s) => s.replace(/dž/g, "dz").replace(/[čć]/g, "c").replace(/š/g, "s").replace(/ž/g, "z").replace(/đ/g, "dj");
  function match(q, input) {
    const a = norm(input); if (!a) return "no";
    const acc = q.accept.map(norm);
    if (acc.includes(a)) return "exact";
    if (q.pattern && new RegExp(q.pattern).test(a)) return "exact";
    if (acc.map(noDia).includes(noDia(a))) return "dia";
    return "no";
  }

  // ---------- speech ----------
  let hrVoice = null, voicesLoaded = false;
  function loadVoices() {
    if (!("speechSynthesis" in window)) return;
    const v = speechSynthesis.getVoices();
    if (v.length) voicesLoaded = true;
    hrVoice = v.find((x) => /^hr/i.test(x.lang)) || v.find((x) => /^(bs|sr)/i.test(x.lang)) || null;
  }
  if ("speechSynthesis" in window) { loadVoices(); speechSynthesis.onvoiceschanged = () => { loadVoices(); const n = $("#voiceNote"); if (n) n.hidden = !!hrVoice; }; }
  function speak(text, onend) {
    if (!("speechSynthesis" in window)) { alert("Read-aloud isn't supported in this browser."); return; }
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text.replace(/\([^)]*\)/g, "").replace(/_{2,}/g, "…"));
    u.lang = "hr-HR"; if (hrVoice) u.voice = hrVoice; u.rate = S.rate || 0.85;
    if (onend) { u.onend = onend; u.onerror = onend; }
    speechSynthesis.speak(u);
  }
  const stopSpeech = () => { if ("speechSynthesis" in window) speechSynthesis.cancel(); };

  // ---------- views ----------
  function header(back) {
    return `<header class="top">${back ? `<button class="ghost" data-go="home">← Home</button>` : `<div class="brand">🇭🇷 Hrvatski <span>do B1</span></div>`}
      <div class="stats"><span title="Streak">🔥 ${S.streak}</span><span title="XP">⭐ ${S.xp}</span></div></header>`;
  }

  function home() {
    stopSpeech();
    const due = dueIds().length;
    const nl = nextLesson();
    const total = L.length + window.ROADMAP.length;
    const passed = L.filter((l) => isPassed(l.id)).length;
    const pct = Math.round((passed / total) * 100);
    const shaky = Object.values(S.items).filter((i) => i.confirm > 0).length;
    const tile = (id, title, en, level, written) => {
      const state = !written ? "soon" : isPassed(id) ? "done" : isUnlocked(id) ? "open" : "locked";
      const icon = { done: "✓", open: id, locked: "🔒", soon: "🔒" }[state];
      return `<button class="tile ${state}" ${state === "open" || state === "done" ? `data-lesson="${id}"` : "disabled"}>
        <span class="num">${icon}</span><span class="tt"><b>${esc(title)}</b><small>${esc(en)}${state === "soon" ? " · coming soon" : state === "done" ? ` · ${Math.round(S.done[id] * 100)}%` : ""}</small></span></button>`;
    };
    const section = (lv) => `<h3 class="lv">${lv}</h3><div class="tiles">
      ${L.filter((l) => l.level === lv).map((l) => tile(l.id, l.title, l.en, lv, true)).join("")}
      ${window.ROADMAP.filter((r) => r.level === lv).map((r) => tile(r.id, r.title, r.en, lv, false)).join("")}</div>`;
    app.innerHTML = `${header(false)}
      <section class="card hero">
        <div class="bar"><div style="width:${Math.max(pct, 2)}%"></div></div>
        <p class="muted">${passed} of ${total} levels to B1</p>
        ${nl ? `<h2>Today's class</h2><p class="big">Level ${nl.id}: ${esc(nl.title)}</p><p class="muted">${esc(nl.en)} · then a quiz with ${nl.quiz.length} new + ${Math.min(due, REVIEW_CAP)} review questions</p>
          <button class="primary" data-lesson="${nl.id}">Start class</button>`
          : `<h2>All written levels done 🎉</h2><p class="muted">Ask Claude to add the next levels.</p>`}
        ${due ? `<button class="secondary" data-go="review">🔁 Review only (${due} due)</button>` : `<p class="muted small">No reviews due today.</p>`}
      </section>
      ${section("A1")}${section("A2")}${section("B1")}
      <a class="secondary" style="display:block;text-align:center;padding:12px;border-radius:12px;text-decoration:none;margin-top:16px" href="/exam.html?e=a1-1-7">📝 Exam: A1 units 1–7</a>
      <a class="secondary" style="display:block;text-align:center;padding:12px;border-radius:12px;text-decoration:none;margin-top:8px" href="/exam.html?e=future">📝 Exam: future tense (ću)</a>
      <nav class="foot"><button class="ghost" data-go="mistakes">📒 Mistakes & guesses (${shaky})</button><button class="ghost" data-go="backup">💾 Backup</button></nav>`;
  }

  function lessonView(id) {
    const les = lessonById(id);
    app.innerHTML = `${header(true)}
      <section class="card">
        <p class="kicker">Level ${les.id} · ${les.level}</p><h2>${esc(les.title)}</h2><p class="muted">${esc(les.goal)}</p>
        <div class="readbar">
          <button class="primary small" id="readAll">▶ Read all</button>
          <label>Speed <select id="rate">${[0.6, 0.75, 0.85, 1].map((r) => `<option ${S.rate === r ? "selected" : ""} value="${r}">${r}×</option>`).join("")}</select></label>
          <label class="chk"><input type="checkbox" id="showEn" ${S.showEn ? "checked" : ""}> English</label>
        </div>
        <p id="voiceNote" class="note" ${hrVoice || !voicesLoaded ? "hidden" : ""}>No Croatian voice found on this device. iPhone: Settings → Accessibility → Spoken Content → Voices → Croatian. Android: Settings → Text-to-speech → install Croatian.</p>
        <div class="reading">${les.text.map((p, i) => `<p class="para" data-i="${i}"><button class="spk" data-say="${esc(p.hr)}" aria-label="Read">🔊</button><span class="hr">${esc(p.hr)}</span><span class="en" ${S.showEn ? "" : "hidden"}>${esc(p.en)}</span></p>`).join("")}</div>
      </section>
      <section class="card"><h3>Words</h3><ul class="vocab">${les.vocab.map(([h, e]) => `<li><button class="spk" data-say="${esc(h)}">🔊</button><b>${esc(h)}</b><span>${esc(e)}</span></li>`).join("")}</ul></section>
      <section class="card grammar"><h3>Grammar</h3>${les.grammar}</section>
      <button class="primary wide" id="startQuiz">Start the quiz →</button>`;
    $("#rate").onchange = (e) => { S.rate = +e.target.value; save(); };
    $("#showEn").onchange = (e) => { S.showEn = e.target.checked; save(); document.querySelectorAll(".en").forEach((x) => (x.hidden = !S.showEn)); };
    const paras = [...document.querySelectorAll(".para")];
    let reading = false;
    $("#readAll").onclick = () => {
      if (reading) { reading = false; stopSpeech(); paras.forEach((p) => p.classList.remove("on")); $("#readAll").textContent = "▶ Read all"; return; }
      reading = true; $("#readAll").textContent = "■ Stop";
      const step = (i) => {
        paras.forEach((p) => p.classList.remove("on"));
        if (!reading || i >= paras.length) { reading = false; $("#readAll").textContent = "▶ Read all"; return; }
        paras[i].classList.add("on"); paras[i].scrollIntoView({ behavior: "smooth", block: "center" });
        speak(les.text[i].hr, () => setTimeout(() => step(i + 1), 350));
      };
      step(0);
    };
    $("#startQuiz").onclick = () => startQuiz(id);
  }

  // ---------- quiz ----------
  let Q = null;
  function startQuiz(lessonId) {
    stopSpeech();
    const own = lessonId ? qidsOf(lessonById(lessonId)) : [];
    const review = dueIds().filter((id) => !own.includes(id)).slice(0, REVIEW_CAP);
    const queue = [...review.map((id) => ({ id, review: true })), ...shuffle(own).map((id) => ({ id, review: false }))];
    if (!queue.length) { home(); return; }
    Q = { lessonId, queue, i: 0, results: [], xp: 0 };
    question();
  }
  const typeLabel = { mc: "Choose the right answer", gap: "Fill the gap", write: "Write it in Croatian", text: "Write a short text" };
  const answerText = (q) => q.type === "mc" ? q.options[q.a] : q.type === "text" ? q.model : q.accept[0];
  const sayable = (q) => q.type === "gap" ? q.q.replace(/_{2,}/, q.accept[0]).replace(/\([^)]*\)/g, "").replace(/\s+/g, " ") : answerText(q);
  const pretty = (s) => s.charAt(0).toUpperCase() + s.slice(1);

  function question() {
    const cur = Q.queue[Q.i]; const q = qById(cur.id); const lesNum = cur.id.split("-")[0];
    const it = S.items[cur.id];
    const opts = q.type === "mc" ? shuffle(q.options.map((o, k) => ({ o, k }))) : null;
    app.innerHTML = `${header(true)}
      <div class="qprog"><div class="bar"><div style="width:${(Q.i / Q.queue.length) * 100}%"></div></div><span>${Q.i + 1}/${Q.queue.length}</span></div>
      <section class="card quiz">
        <p class="chips">${cur.review ? `<span class="chip rev">🔁 Review · level ${lesNum}${it && it.confirm > 0 ? ` · ${it.lapses ? "past mistake" : "past guess"}` : ""}</span>` : `<span class="chip new">New · level ${lesNum}</span>`}<span class="chip">${typeLabel[q.type]}</span></p>
        <h2 class="prompt">${esc(q.q)}</h2>
        <div id="ans">${
          q.type === "mc" ? `<div class="opts">${opts.map(({ o, k }) => `<button class="opt" data-k="${k}">${esc(o)}</button>`).join("")}</div>`
          : q.type === "text" ? `<textarea id="inp" rows="5" placeholder="Piši na hrvatskom…" autocapitalize="sentences"></textarea>`
          : `<input id="inp" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${q.type === "gap" ? "missing word" : "your sentence"}">`}
          ${q.type !== "mc" ? `<div class="keys">${["č", "ć", "š", "ž", "đ"].map((c) => `<button class="key" data-c="${c}">${c}</button>`).join("")}</div>` : ""}
        </div>
        <label class="guess"><input type="checkbox" id="guess"> 🎲 I'm guessing <small>(it comes back tomorrow and twice more)</small></label>
        <div id="fb"></div>
        <button class="primary wide" id="check">Check</button>
      </section>`;
    let sel = null;
    document.querySelectorAll(".opt").forEach((b) => (b.onclick = () => { document.querySelectorAll(".opt").forEach((x) => x.classList.remove("sel")); b.classList.add("sel"); sel = +b.dataset.k; }));
    const inp = $("#inp");
    document.querySelectorAll(".key").forEach((b) => (b.onclick = () => {
      const s = inp.selectionStart ?? inp.value.length, e = inp.selectionEnd ?? s;
      inp.value = inp.value.slice(0, s) + b.dataset.c + inp.value.slice(e); inp.focus(); inp.setSelectionRange(s + 1, s + 1);
    }));
    if (inp && q.type !== "text") inp.addEventListener("keydown", (e) => { if (e.key === "Enter") $("#check").click(); });
    $("#check").onclick = () => {
      const guessed = $("#guess").checked;
      if (q.type === "mc") { if (sel === null) return; finish(sel === q.a, guessed, sel === q.a ? "" : `Correct: <b>${esc(q.options[q.a])}</b>`); markOpts(sel); return; }
      const val = inp.value.trim(); if (!val) { inp.focus(); return; }
      inp.disabled = true;
      const textFallback = () => selfGrade(guessed, `<p class="muted">Example answer:</p><p class="model">${esc(q.model)}</p><p class="muted">Check yours for:</p><ul>${q.check.map((c) => `<li>${esc(c)}</li>`).join("")}</ul>`, "Did yours cover all of this correctly?");
      if (q.type === "text") return aiCheck(val, guessed, textFallback);
      const m = match(q, val);
      if (m === "exact") return finish(true, guessed, "");
      if (m === "dia") return finish(true, guessed, `Almost perfect, watch the letters: <b>${esc(pretty(q.accept[0]))}</b>`);
      if (q.type === "write") return aiCheck(val, guessed, () => selfGrade(guessed, `<p class="muted">Expected:</p><p class="model">${esc(pretty(q.accept[0]))}</p>${q.accept.length > 1 ? `<p class="muted small">Also fine: ${q.accept.slice(1).map((a) => esc(pretty(a))).join(" · ")}</p>` : ""}`, "Was yours the same in meaning and grammar?"));
      finish(false, guessed, `Correct: <b>${esc(q.accept[0])}</b>`);
    };
    async function aiCheck(val, guessed, fallback) {
      $("#check").hidden = true;
      $("#fb").innerHTML = `<div class="fb neutral"><p class="verdict">🤖 Checking your answer…</p></div>`;
      const les = lessonById(+lesNum);
      try {
        const ctrl = new AbortController(); const timer = setTimeout(() => ctrl.abort(), 25000);
        const r = await fetch("/api/check", { method: "POST", headers: { "Content-Type": "application/json" }, signal: ctrl.signal,
          body: JSON.stringify({ answer: val, task: q.q, level: les.level, lesson: `${les.title} (${les.en})`,
            examples: q.type === "text" ? q.model : q.accept.map(pretty).join(" | "), check: (q.check || []).join("; ") }) });
        clearTimeout(timer);
        if (!r.ok) throw new Error("check failed " + r.status);
        const a = await r.json();
        if (!a.verdict) throw new Error("bad reply");
        const ok = a.verdict !== "wrong";
        const fixes = (a.fixes || []).map((f) => `<li><s>${esc(f.wrong)}</s> → <b>${esc(f.right)}</b><br><span class="muted small">${esc(f.why)}</span></li>`).join("");
        const html = `${a.verdict === "minor" ? "<b>Almost perfect.</b>" : ""}
          ${a.corrected && a.verdict !== "correct" ? `<p class="muted small">Corrected:</p><p class="model">${esc(a.corrected)}</p>` : ""}
          ${fixes ? `<ul class="fixes">${fixes}</ul>` : ""}${a.tip ? `<p class="muted small">💡 ${esc(a.tip)}</p>` : ""}`;
        finish(ok, guessed, html, true, a.corrected || val);
      } catch (e) {
        $("#check").hidden = true; fallback();
        $("#fb").insertAdjacentHTML("afterbegin", `<p class="muted small">AI check isn't available right now, so check it yourself:</p>`);
      }
    }
    function markOpts(k) { document.querySelectorAll(".opt").forEach((b) => { b.disabled = true; if (+b.dataset.k === q.a) b.classList.add("ok"); else if (+b.dataset.k === k) b.classList.add("bad"); }); }
    function selfGrade(guessed, html, ask) {
      $("#check").hidden = true;
      $("#fb").innerHTML = `<div class="fb neutral">${html}<p><b>${ask}</b></p><div class="row"><button class="primary" id="sgY">Yes, correct</button><button class="secondary" id="sgN">No, I made a mistake</button></div></div>`;
      $("#sgY").onclick = () => finish(true, guessed, "", true);
      $("#sgN").onclick = () => finish(false, guessed, "", true);
    }
    function finish(ok, guessed, msg, self, sayText) {
      schedule(cur.id, ok, guessed);
      Q.results.push({ id: cur.id, ok, guessed, review: cur.review });
      const gain = ok ? (guessed ? 5 : 10) : 2; Q.xp += gain;
      $("#check").hidden = true;
      const say = sayText || sayable(q);
      // English answers (meaning questions) aren't read aloud
      const canSay = !(q.type === "mc" && (/^\d+$/.test(say) || /^I\b/.test(say) || /\b(the|you|my|is|of|and|thank|please|hi|bye|what|how|where|cheap|sorry|like|it|with)\b/i.test(say)));
      const note = !ok ? "It comes back tomorrow. Get it right on 2 different days to clear it." : guessed ? "Right, but you guessed: it comes back tomorrow to double-check." : "";
      $("#fb").innerHTML = `<div class="fb ${ok ? "good" : "bad"}"><p class="verdict">${ok ? (guessed ? "✅ Right (guessed)" : "✅ Correct") : "❌ Not quite"}</p>
        ${msg ? `<p>${msg}</p>` : ""}${!self && q.type === "write" && ok ? `<p class="model small">${esc(pretty(q.accept[0]))}</p>` : ""}
        ${q.why ? `<p class="muted small">${esc(q.why)}</p>` : ""}${note ? `<p class="muted small">${note}</p>` : ""}
        <div class="row">${canSay ? `<button class="secondary" id="hear">🔊 Hear it</button>` : ""}<button class="primary" id="next">${Q.i + 1 < Q.queue.length ? "Next →" : "See results"}</button></div></div>`;
      if (canSay) $("#hear").onclick = () => speak(say);
      $("#next").onclick = () => { Q.i++; Q.i < Q.queue.length ? question() : results(); };
      save();
    }
  }

  function results() {
    stopSpeech();
    const t = today();
    const own = Q.results.filter((r) => !r.review), rev = Q.results.filter((r) => r.review);
    const ownOk = own.filter((r) => r.ok).length, revOk = rev.filter((r) => r.ok).length;
    let passedNow = false;
    if (Q.lessonId && own.length) {
      const score = ownOk / own.length;
      if (score > (S.done[Q.lessonId] || 0)) S.done[Q.lessonId] = score;
      passedNow = score >= PASS;
    }
    if (S.lastClassDay !== t) { S.streak = S.lastClassDay === t - 1 ? S.streak + 1 : 1; S.lastClassDay = t; }
    S.xp += Q.xp;
    S.history.push({ day: t, lesson: Q.lessonId || null, own: [ownOk, own.length], rev: [revOk, rev.length] });
    save();
    const back = Q.results.filter((r) => !r.ok || r.guessed);
    const tomorrow = Object.values(S.items).filter((i) => i.due === t + 1).length;
    app.innerHTML = `${header(true)}
      <section class="card hero">
        <h2>${Q.lessonId ? (passedNow ? "Level passed! 🎉" : "Good work") : "Review done"}</h2>
        ${own.length ? `<p class="big">New: ${ownOk}/${own.length} (${Math.round((ownOk / own.length) * 100)}%)</p>` : ""}
        ${rev.length ? `<p class="big">Review: ${revOk}/${rev.length}</p>` : ""}
        ${Q.lessonId && !passedNow ? `<p class="muted">You need ${PASS * 100}% on the new questions to unlock the next level. Your mistakes come back tomorrow, and you can retake this level anytime.</p>` : ""}
        <p>⭐ +${Q.xp} XP · 🔥 ${S.streak}-day streak</p>
        <p class="muted">${tomorrow} question${tomorrow === 1 ? "" : "s"} scheduled for tomorrow.</p>
      </section>
      ${back.length ? `<section class="card"><h3>Coming back tomorrow</h3><ul class="mlist">${back.map((r) => { const q = qById(r.id); return `<li><span class="tag ${r.ok ? "g" : "w"}">${r.ok ? "guessed" : "mistake"}</span><div><p>${esc(q.q)}</p><p class="model small">${esc(pretty(answerText(q)))}</p></div></li>`; }).join("")}</ul></section>` : ""}
      <button class="primary wide" data-go="home">Back to levels</button>`;
    Q = null;
  }

  function mistakes() {
    const list = Object.entries(S.items).filter(([id, it]) => qById(id) && it.confirm > 0).sort((a, b) => a[1].due - b[1].due);
    const all = Object.values(S.items);
    const c = { learning: 0, checking: 0, mastered: 0 }; all.forEach((i) => c[status(i)]++);
    app.innerHTML = `${header(true)}
      <section class="card"><h2>Mistakes & guesses</h2>
        <p class="muted">Each one needs a correct answer on 2 different days. After that it follows the forgetting curve: back in 2, 4, 7, 15, 30 and 60 days.</p>
        <p class="counts"><span>🟠 Checking ${c.checking}</span><span>🔵 Learning ${c.learning}</span><span>🟢 Mastered ${c.mastered}</span></p>
        ${list.length ? `<ul class="mlist">${list.map(([id, it]) => { const q = qById(id); return `<li><span class="tag ${it.lapses ? "w" : "g"}">${dayLabel(it.due)}</span><div><p>${esc(q.q)}</p><p class="model small">${esc(pretty(answerText(q)))}</p><p class="muted small">${it.confirm} check${it.confirm === 1 ? "" : "s"} left · level ${id.split("-")[0]}</p></div></li>`; }).join("")}</ul>` : `<p>Nothing open. Clean slate ✨</p>`}
      </section>`;
  }

  function backup() {
    app.innerHTML = `${header(true)}
      <section class="card"><h2>Backup</h2>
        <p class="muted">Your progress lives in this browser. Copy this code into a note now and then, or paste it on a new phone to continue.</p>
        <textarea id="bk" rows="6">${esc(JSON.stringify(S))}</textarea>
        <div class="row"><button class="primary" id="copy">Copy</button><button class="secondary" id="restore">Restore from pasted code</button></div>
        <p id="bkmsg" class="muted small"></p>
        <hr><button class="ghost danger" id="reset">Reset all progress</button>
      </section>`;
    $("#copy").onclick = async () => { try { await navigator.clipboard.writeText($("#bk").value); $("#bkmsg").textContent = "Copied."; } catch (e) { $("#bk").select(); $("#bkmsg").textContent = "Select all and copy."; } };
    $("#restore").onclick = () => { try { const s = JSON.parse($("#bk").value); if (!s.items) throw 0; S = s; save(); $("#bkmsg").textContent = "Restored ✓"; } catch (e) { $("#bkmsg").textContent = "That code didn't work. Paste the full code."; } };
    $("#reset").onclick = () => { if (confirm("Delete all progress?")) { localStorage.removeItem(KEY); S = load(); home(); } };
  }

  // ---------- routing ----------
  app.addEventListener("click", (e) => {
    const say = e.target.closest("[data-say]"); if (say) { speak(say.dataset.say); return; }
    const les = e.target.closest("[data-lesson]"); if (les) { lessonView(+les.dataset.lesson); window.scrollTo(0, 0); return; }
    const go = e.target.closest("[data-go]"); if (!go) return;
    const v = go.dataset.go;
    if (v === "home") home(); else if (v === "review") startQuiz(null); else if (v === "mistakes") mistakes(); else if (v === "backup") backup();
    window.scrollTo(0, 0);
  });
  home();
})();
