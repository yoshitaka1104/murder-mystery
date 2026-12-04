/* 画面の動き。事件の中身は scenario-*.js、判定は engine.js にあります。 */
{
  "use strict";
  const SC = window.SCENARIO;
  const E = window.Engine;
  const PATS = E.compile(SC);
  const CH = {};
  SC.characters.forEach(c => { CH[c.id] = c; });
  const SAVE_KEY = "murder-" + SC.id + "-v" + SC.version;
  const $ = s => document.querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  const canSpeak = "speechSynthesis" in window && typeof SpeechSynthesisUtterance !== "undefined";
  const ICON_SPEAK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 8.5a4.5 4.5 0 0 1 0 7M18.5 6a8 8 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';

  /* ---------- 人物の肖像(SVG) ---------- */
  function portrait(L) {
    const ex = (L.extra || "").split(" ");
    const sk = L.skin, hr = L.hair;
    let s = '<svg viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" fill="' + L.bg + '"/>';
    s += '<circle cx="80" cy="18" r="34" fill="#fff" opacity=".22"/>';
    if (L.hairStyle === "long") s += '<path d="M29 44 Q25 78 33 96 L67 96 Q75 78 71 44 Q70 24 50 23 Q30 24 29 44Z" fill="' + hr + '"/>';
    s += '<path d="M12 100 Q14 76 36 71 L64 71 Q86 76 88 100Z" fill="' + L.coat + '"/>';
    s += '<path d="M50 71 L64 71 Q86 76 88 100 L60 100Z" fill="#000" opacity=".13"/>';
    s += '<path d="M41 71 L50 88 L59 71Z" fill="' + L.shirt + '"/>';
    s += '<rect x="44" y="57" width="12" height="16" rx="5" fill="' + sk + '"/><rect x="44" y="61" width="12" height="5" fill="#000" opacity=".1"/>';
    s += '<circle cx="34" cy="46" r="4" fill="' + sk + '"/><circle cx="66" cy="46" r="4" fill="' + sk + '"/>';
    s += '<ellipse cx="50" cy="44" rx="16" ry="19" fill="' + sk + '"/>';
    s += '<path d="M52 25 Q66 27 66 44 Q66 61 52 63 Q60 46 52 25Z" fill="#000" opacity=".07"/>';
    const H = {
      long: '<path d="M33 44 Q32 24 50 23 Q68 24 67 44 Q63 33 54 31 Q46 36 33 44Z" fill="' + hr + '"/>',
      messy: '<path d="M33 42 L33 30 L39 32 L41 22 L48 28 L53 19 L57 28 L64 24 L65 33 L68 42 Q60 32 50 32 Q40 32 33 42Z" fill="' + hr + '"/>',
      bob: '<path d="M31 54 Q27 24 50 23 Q73 24 69 54 L65 54 Q66 38 60 33 Q48 38 36 36 Q34 42 35 54Z" fill="' + hr + '"/>',
      side: '<path d="M33 38 Q31 48 34 53 L37 52 L37 38Z" fill="' + hr + '"/><path d="M67 38 Q69 48 66 53 L63 52 L63 38Z" fill="' + hr + '"/>',
      bald: '<path d="M33 40 Q31 50 34 54 L37 53 L37 40Z" fill="' + hr + '"/><path d="M67 40 Q69 50 66 54 L63 53 L63 40Z" fill="' + hr + '"/>',
      cap: '<path d="M34 42 Q35 31 50 31 Q65 31 66 42 Q58 36 50 36 Q42 36 34 42Z" fill="' + hr + '"/><path d="M33 34 Q28 17 39 17 Q43 8 52 11 Q61 7 64 17 Q73 18 67 34Z" fill="#fff" stroke="#d6cec5" stroke-width="1.2"/><rect x="33" y="30" width="34" height="6" rx="2" fill="#fff" stroke="#d6cec5" stroke-width="1.2"/>'
    };
    s += H[L.hairStyle] || "";
    s += '<path d="M40 40 Q44 38 47 40 M53 40 Q56 38 60 40" stroke="#4a3330" stroke-width="1.6" fill="none" stroke-linecap="round"/>';
    s += '<circle cx="44" cy="45" r="2" fill="#2a1d21"/><circle cx="56" cy="45" r="2" fill="#2a1d21"/>';
    s += '<path d="M50 47 Q48 52 51 52" stroke="#b07a62" stroke-width="1.4" fill="none" stroke-linecap="round"/>';
    s += '<path d="M45 56 Q50 59 55 56" stroke="#9a4c3e" stroke-width="1.8" fill="none" stroke-linecap="round"/>';
    s += '<circle cx="40" cy="51" r="3" fill="#ff8a8a" opacity=".25"/><circle cx="60" cy="51" r="3" fill="#ff8a8a" opacity=".25"/>';
    if (ex.includes("mustache")) s += '<path d="M42 54 Q46 51 50 53 Q54 51 58 54 Q54 56 50 55 Q46 56 42 54Z" fill="#e6e6e6"/>';
    if (ex.includes("glasses")) s += '<g fill="none" stroke="#3a2a2e" stroke-width="1.6"><circle cx="44" cy="45" r="5"/><circle cx="56" cy="45" r="5"/><path d="M49 45 H51"/></g>';
    if (ex.includes("bowtie")) s += '<path d="M42 70 L50 74 L42 78Z M58 70 L50 74 L58 78Z" fill="#111"/><circle cx="50" cy="74" r="2" fill="#111"/>';
    if (ex.includes("pearls")) s += [40, 44, 48, 52, 56, 60].map((x, i) => '<circle cx="' + x + '" cy="' + (73 + [0, 2, 3, 3, 2, 0][i]) + '" r="1.9" fill="#fff"/>').join("");
    if (ex.includes("stetho")) s += '<path d="M42 72 Q40 88 50 90 Q60 88 58 72" fill="none" stroke="#9aa6ad" stroke-width="2"/><circle cx="50" cy="91" r="3" fill="#c9d2d7"/>';
    if (ex.includes("open")) s += '<path d="M41 71 L46 82 M59 71 L54 82" stroke="#d8cfc0" stroke-width="2"/>';
    if (ex.includes("apron")) s += '<g fill="#c9bfb4"><circle cx="45" cy="84" r="1.6"/><circle cx="55" cy="84" r="1.6"/><circle cx="45" cy="92" r="1.6"/><circle cx="55" cy="92" r="1.6"/></g>';
    return s + "</svg>";
  }

  /* ---------- 状態と保存 ---------- */
  function fresh() {
    return {
      v: SC.version, screen: "title", started: false, done: false, current: SC.characters[0].id,
      tokens: [], cur: null, left: SC.maxQuestions, asked: {}, log: {}, jaUsed: [], mistakes: [],
      memo: "", fb: "", fbFix: "", fbOk: false, caseJa: false, accuse: { who: null, picks: [] }, result: null
    };
  }
  let S = fresh();
  let saveTimer = 0;
  function save() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => { try { localStorage.setItem(SAVE_KEY, JSON.stringify(S)); } catch (e) { /* 保存できない環境でも遊べる */ } }, 150);
  }
  function readSaved() {
    try { const raw = localStorage.getItem(SAVE_KEY); return raw ? JSON.parse(raw) : null; } catch (e) { return null; }
  }

  /* ---------- 画面の切りかえ ---------- */
  const SCREENS = ["title", "case", "play", "accuse", "result"];
  function show(name) {
    SCREENS.forEach(n => { $("#s-" + n).hidden = n !== name; });
    S.screen = name;
    if (name === "title") renderTitle();
    if (name === "case") renderCase();
    if (name === "play") { greet(S.current); renderPlay(); }
    if (name === "accuse") renderAccuse();
    if (name === "result") renderResult();
    window.scrollTo(0, 0);
    if (name !== "title") save();
  }

  function renderTitle() {
    const saved = readSaved();
    const btn = $("#btn-resume");
    if (saved && saved.started) {
      btn.hidden = false;
      btn.textContent = saved.done ? "前回の結果を見る" : "つづきから";
    } else btn.hidden = true;
  }

  /* ---------- 事件ファイル ---------- */
  function renderCase() {
    const cf = SC.caseFile, ja = S.caseJa;
    let h = cf.en.map((p, i) => "<p>" + esc(p) + "</p>" + (ja ? '<p class="ja">' + esc(cf.ja[i]) + "</p>" : "")).join("");
    h += "<p><b>What we know</b></p><ul class=\"facts\">" + cf.facts.map(f => "<li>" + esc(f[0]) + (ja ? '<div class="ja">' + esc(f[1]) + "</div>" : "") + "</li>").join("") + "</ul>";
    h += '<p class="closing">' + esc(cf.closing[0]) + "</p>" + (ja ? '<p class="ja">' + esc(cf.closing[1]) + "</p>" : "");
    $("#case-text").innerHTML = h;
    const tb = $("#case-ja");
    tb.textContent = ja ? "日本語訳をかくす" : "日本語訳を見る";
    tb.setAttribute("aria-pressed", String(ja));
    const m = SC.map;
    const room = r => '<div class="room' + (r[0] === "study" ? " crime" : "") + '"><b>' + esc(r[1]) + "</b><span>" + esc(r[2]) + (r[0] === "study" ? "(事件現場)" : "") + "</span></div>";
    $("#map").innerHTML = m.north.map(room).join("") + '<div class="hall">' + esc(m.hall[0]) + " " + esc(m.hall[1]) + "</div>" + m.south.map(room).join("");
    $("#map-notes").innerHTML = m.notes.map(n => "<li>" + esc(n) + "</li>").join("");
    const card = (c, victim) => '<div class="paper person' + (victim ? " victim" : "") + '">' + portrait(c.look) + "<div><b>" + esc(c.name) + "</b><small>" + esc(c.role) + "</small><small>" + esc(c.roleJa) + "</small></div></div>";
    $("#people").innerHTML = card(SC.victim, true) + SC.characters.map(c => card(c, false)).join("");
    $("#btn-go").textContent = S.started ? "聞き込みに戻る" : "聞き込みを始める";
  }

  /* ---------- 聞き込み ---------- */
  function greet(id) {
    if (!S.log[id]) S.log[id] = [{ kind: "greet", en: CH[id].greet[0], ja: CH[id].greet[1] }];
  }
  function askedCount(id) { return Object.keys(S.asked).filter(k => k.indexOf(id + "|") === 0).length; }

  function renderPlay() { renderMeter(); renderSuspects(); renderTalk(); renderCards(); renderSentence(); }

  function renderMeter() {
    $("#q-left").textContent = S.left;
    $("#q-max").textContent = SC.maxQuestions;
    $("#q-bar").style.width = (S.left / SC.maxQuestions * 100) + "%";
    document.querySelector(".meter-label").textContent = "残りの質問(和訳 " + S.jaUsed.length + "回)";
  }

  function renderSuspects() {
    $("#suspects").innerHTML = SC.characters.map(c =>
      '<button class="sus" type="button" data-id="' + c.id + '" aria-pressed="' + (c.id === S.current) + '">' + portrait(c.look) +
      "<span><b>" + esc(c.short) + "</b><small>" + esc(c.roleJa.split("。")[0]) + "</small><small>質問 " + askedCount(c.id) + "回</small></span></button>"
    ).join("");
  }

  function renderTalk() {
    const c = CH[S.current];
    $("#talk-head").innerHTML = portrait(c.look) + "<div><b>" + esc(c.name) + "</b><small>" + esc(c.role) + "</small><small>" + esc(c.roleJa) + "</small></div>";
    const log = S.log[c.id] || [];
    const el = $("#log");
    el.innerHTML = log.map(entryHTML).join("");
    el.scrollTop = el.scrollHeight;
  }

  function entryHTML(e, i) {
    let h = e.q ? '<li class="q">' + esc(e.q) + "</li>" : "";
    const tools = '<div class="tools">' +
      (canSpeak ? '<button class="tool" type="button" data-act="speak" data-i="' + i + '">' + ICON_SPEAK + "音声</button>" : "") +
      '<button class="tool" type="button" data-act="ja" data-i="' + i + '" aria-pressed="' + !!e.showJa + '">和訳</button></div>';
    h += '<li class="a' + (e.kind === "err" ? " err" : e.kind === "valid" ? " valid" : "") + '"><div class="en" lang="en">' + esc(e.en) + "</div>" +
      (e.showJa ? '<p class="ja">' + esc(e.ja) + "</p>" : "") +
      (e.repeat ? '<div class="note">同じ答えになる質問なので、回数は減りません。</div>' : "") +
      (e.kind === "err" ? '<div class="note">通じなかった質問は回数に数えません。下のヒントを見て直そう。</div>' : "") +
      (e.kind === "valid" ? '<div class="note">英語は正しいです! 回数には数えません。下の案内を見てね。</div>' : "") +
      tools + "</li>";
    return h;
  }

  function renderCards() {
    const off = S.left <= 0 ? " disabled" : "";
    let h = SC.words.map(g =>
      '<div class="group"><span class="group-name">' + esc(g.group) + '</span><div class="group-cards">' +
      g.list.map(w => '<button class="card" type="button" lang="en" data-k="w" data-v="' + esc(w) + '"' + off + ">" + esc(w) + "</button>").join("") +
      "</div></div>").join("");
    h += Object.keys(SC.slots).map(k =>
      '<div class="group"><span class="group-name">' + esc(SC.slotNames[k]) + '</span><div class="group-cards">' +
      SC.slots[k].map(s => '<button class="card ' + k + '" type="button" lang="en" data-k="' + k + '" data-v="' + esc(s.id) + '"' + off + ">" + esc(s.text) + "</button>").join("") +
      "</div></div>").join("");
    $("#cards").innerHTML = h;
  }

  function renderSentence() {
    const t = S.tokens;
    const el = $("#sentence");
    if (!t.length) el.innerHTML = '<span class="ph">カードをタップして質問を作ろう(例:Where were you at 8:30?)</span>';
    else {
      const parts = t.map((x, i) => '<button class="chip ' + (x.k === "w" ? "" : x.k) + '" type="button" lang="en" data-i="' + i + '" aria-label="' + esc(x.text) + ' をけす">' + esc(i === 0 ? cap(x.text) : x.text) + "</button>");
      if (S.cur !== null) parts.splice(S.cur, 0, '<span class="caret" title="次のカードはここに入ります"></span>');
      el.innerHTML = parts.join("") + '<span class="qmark">?</span>';
    }
    const off = S.left <= 0;
    $("#b-ask").disabled = !t.length || off;
    $("#b-undo").disabled = !t.length;
    $("#b-clear").disabled = !t.length;
    const fb = $("#feedback");
    fb.classList.toggle("ok", !off && !!S.fbOk);
    if (off) { fb.hidden = false; fb.textContent = "質問を使い切りました。「犯人を指名する」へ進もう。"; }
    else if (S.fb) {
      fb.hidden = false;
      fb.innerHTML = esc(S.fb) + (S.fbFix ? '<b class="fix" lang="en">→ ' + esc(S.fbFix) + "</b>" : "");
    }
    else fb.hidden = true;
  }
  function clearFeedback() { S.fb = ""; S.fbFix = ""; S.fbOk = false; }

  function ask() {
    if (!S.tokens.length || S.left <= 0) return;
    const id = S.current;
    const q = E.sentence(S.tokens.map(t => t.text));
    const r = E.analyze(SC, PATS, S.tokens);
    if (r.kind === "ok") {
      const ans = E.answer(SC, id, r.frame, r.slot, r.pattern);
      const k = id + "|" + r.frame + "|" + r.slot;
      const repeat = !!S.asked[k];
      if (!repeat) { S.asked[k] = 1; S.left -= 1; }
      S.log[id].push({ kind: "a", q: q, en: ans.en, ja: ans.ja, key: ans.key, repeat: repeat });
      S.tokens = [];
      S.cur = null;
      clearFeedback();
    } else if (r.kind === "valid") {
      // 英語は正しい。答えられる聞き方を案内する(回数にもまちがいにも数えない)
      const say = r.reason === "partial" ? SC.defaults.which[r.need] : SC.defaults.redirect;
      S.log[id].push({ kind: "valid", q: q, en: say[0], ja: say[1] });
      S.fb = r.hint;
      S.fbFix = r.fix || "";
      S.fbOk = true;
    } else {
      S.log[id].push({ kind: "err", q: q, en: SC.defaults.notUnderstood[0], ja: SC.defaults.notUnderstood[1] });
      S.mistakes.push({ who: id, q: q, hint: r.hint, fix: r.fix || null });
      S.fb = r.hint;
      S.fbFix = "";
      S.fbOk = false;
    }
    renderPlay();
    save();
    if (r.kind === "ok") showAnswer();
  }

  /* スマホなど1列の画面では、答えが画面の外に出るので、質問と答えが見える所まで動かす */
  function showAnswer() {
    if (!window.matchMedia("(max-width: 760px)").matches) return;
    const log = $("#log");
    const qs = log.querySelectorAll("li.q");
    const last = qs[qs.length - 1];
    if (!last) return;
    // 会話欄の中で、最後の質問をいちばん上にそろえる
    log.scrollTop += last.getBoundingClientRect().top - log.getBoundingClientRect().top - 12;
    // ページ全体を、会話欄が見える位置まで動かす
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const top = document.querySelector(".talk").getBoundingClientRect().top + window.scrollY - 8;
    window.scrollTo({ top: top, behavior: reduce ? "auto" : "smooth" });
  }

  function speak(text) {
    try {
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "en-GB";
      u.rate = 0.9;
      const vs = window.speechSynthesis.getVoices();
      const v = vs.find(x => /^en[-_]GB/i.test(x.lang)) || vs.find(x => /^en/i.test(x.lang));
      if (v) u.voice = v;
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(u);
    } catch (e) { /* 読み上げに対応していない環境 */ }
  }

  /* ---------- モーダル ---------- */
  function modal(title, body, buttons) {
    $("#modal-title").textContent = title;
    $("#modal-body").innerHTML = body;
    const box = $("#modal-btns");
    box.innerHTML = "";
    buttons.forEach(b => {
      const el = document.createElement("button");
      el.type = "button";
      el.className = "btn " + (b.cls || "line");
      el.textContent = b.label;
      el.addEventListener("click", () => { closeModal(); if (b.fn) b.fn(); });
      box.appendChild(el);
    });
    $("#modal").hidden = false;
    const first = $("#modal-body textarea") || box.lastChild;
    if (first) first.focus();
  }
  function closeModal() { $("#modal").hidden = true; }

  function openHints() {
    const list = SC.hints.map(h => "<li>" + esc(h.ja) + ' <code lang="en">' + esc(h.start) + "</code></li>").join("");
    modal("質問のヒント", '<p class="hint-lead">こんな質問ができます。時刻・人・場所・もののカードと組み合わせよう。</p><ul class="hint-list">' + list + "</ul>", [{ label: "とじる", cls: "primary" }]);
  }

  function openMemo() {
    modal("メモ", '<textarea id="memo" aria-label="メモ" placeholder="気づいたことを自由に書こう。例:Tom 8:30 study / Emma 9:00 music room"></textarea>', [{ label: "とじる", cls: "primary" }]);
    const ta = $("#memo");
    ta.value = S.memo;
    ta.addEventListener("input", () => { S.memo = ta.value; save(); });
  }

  /* ---------- 犯人の指名 ---------- */
  function heard() {
    const out = {}, seen = {};
    SC.characters.forEach(c => {
      (S.log[c.id] || []).forEach(e => {
        if (e.kind === "a" && e.key && !seen[e.key]) { seen[e.key] = 1; (out[c.id] = out[c.id] || []).push(e); }
      });
    });
    return out;
  }

  function renderAccuse() {
    const a = S.accuse;
    $("#acc-people").innerHTML = SC.characters.map(c =>
      '<button class="pick" type="button" data-id="' + c.id + '" aria-pressed="' + (a.who === c.id) + '">' + portrait(c.look) +
      "<b>" + esc(c.name) + "</b><small>" + esc(c.roleJa.split("。")[0]) + "</small></button>").join("");
    const H = heard();
    const total = Object.keys(H).reduce((n, k) => n + H[k].length, 0);
    if (!total) $("#acc-list").innerHTML = '<p class="empty">まだ証言を聞いていません。聞き込みに戻って質問してみよう。</p>';
    else $("#acc-list").innerHTML = SC.characters.filter(c => H[c.id]).map(c =>
      '<div class="paper acc-group"><h4>' + esc(c.name) + "</h4>" + H[c.id].map(e => {
        const on = a.picks.indexOf(e.key) >= 0;
        const dim = !on && a.picks.length >= 2;
        return '<label class="stmt' + (dim ? " dim" : "") + '"><input type="checkbox" data-key="' + esc(e.key) + '"' + (on ? " checked" : "") + (dim ? " disabled" : "") +
          '><span lang="en"><span class="qline">' + esc(e.q) + "</span>" + esc(e.en) + "</span></label>";
      }).join("") + "</div>").join("");
    const need = Math.min(2, total);
    $("#acc-submit").disabled = !(a.who && a.picks.length === need);
    $("#acc-status").textContent = (a.who ? "犯人:" + CH[a.who].name : "犯人をまだ選んでいません") + "/証言 " + a.picks.length + " / 2";
  }

  function heardKeys() {
    const got = new Set();
    Object.keys(S.log).forEach(id => S.log[id].forEach(e => { if (e.kind === "a" && e.key) got.add(e.key); }));
    return got;
  }

  function finish() {
    S.result = E.evaluate(SC, S.accuse.who, S.accuse.picks, [...heardKeys()], S.jaUsed.length);
    S.done = true;
    show("result");
  }

  /* ---------- 結果 ---------- */
  function renderResult() {
    const R = S.result;
    if (!R || !R.found) { S = fresh(); show("title"); return; }
    const sol = SC.solution;
    const culprit = CH[SC.culprit];
    const accused = CH[R.accused];
    const title = R.correct ? "正解! 犯人は " + culprit.name : "ざんねん… " + accused.name + " は犯人ではありません";
    const rankText = { S: "名探偵!", A: "すばらしい推理", B: "いい推理", C: "もう一度挑戦しよう" }[R.rank];
    const evLabel = { pair: "うそを見破る組み合わせ", motive: "動機を示す組み合わせ", partial: "手がかりの証言", none: "決め手になっていない" }[R.correct ? R.evKind : "none"];
    $("#verdict").innerHTML = portrait(culprit.look) +
      "<div><h2>" + esc(title) + '</h2><p class="sub">' + esc(sol.summary) + '</p><div class="score"><b>' + R.total + '</b><span>点</span><span class="rank">' + R.rank + " " + esc(rankText) + "</span></div></div>" +
      '<ul class="break">' +
      "<li><span>犯人の指名</span><b>" + (R.correct ? "+" + R.culpritPts : "0") + "</b></li>" +
      "<li><span>決め手の証言(" + esc(evLabel) + ")</span><b>+" + R.evPts + "</b></li>" +
      "<li><span>見つけた食いちがい(" + R.found.filter(Boolean).length + " / " + R.found.length + ")</span><b>+" + R.cluePts + "</b></li>" +
      "<li><span>和訳を使った回数(" + S.jaUsed.length + "回)</span><b>−" + R.penalty + "</b></li></ul>";

    $("#r-truth").innerHTML = "<p><b>" + esc(sol.summary) + "</b></p><p>" + esc(sol.motive) + "</p><p>" + esc(sol.how) + '</p><ol class="timeline">' +
      sol.timeline.map(t => "<li><b>" + esc(t[0]) + "</b><span>" + esc(t[1]) + "</span></li>").join("") + "</ol>";

    const got = heardKeys();
    const picked = new Set(R.picks);
    const say = (k, lie) => {
      const s = E.statement(SC, k);
      if (!s) return "";
      return '<li class="' + (lie ? "lie" : "") + '"><span class="who">' + esc(CH[s.who].short) + ":</span> <span lang=\"en\">" + esc(s.en) + "</span> " +
        (got.has(k) ? '<span class="tag yes">聞けた</span>' : '<span class="tag no">聞いていない</span>') +
        (picked.has(k) ? '<span class="tag mine">あなたが選んだ</span>' : "") + '<div class="ja">' + esc(s.ja) + "</div></li>";
    };
    const mine = R.picks.length ? '<p>あなたが選んだ証言</p><ul class="says">' + R.picks.map(k => say(k, false)).join("") + "</ul>" : "";
    $("#r-clues").innerHTML = mine + '<p class="ja">ピンクの欄が犯人のうそ、そのほかの欄がうそを見破る証言です。うそと見破る証言の両方を聞けていたら「見つけた」になります(1つ' + E.POINTS.clue + '点)。</p><div class="clues">' + sol.clues.map((c, i) =>
      '<div class="clue"><h4>' + esc(c.title) + (R.found[i] ? '<span class="tag found">見つけた</span>' : '<span class="tag no">見つけていない</span>') + "</h4><p>" + esc(c.text) + '</p><ul class="says">' + c.lie.map(k => say(k, true)).join("") + c.proof.map(k => say(k, false)).join("") + "</ul></div>").join("") + "</div>";
    $("#r-traps").innerHTML = '<div class="stack-list">' + sol.traps.map(t =>
      '<div class="clue"><h4>' + esc(t.who) + "</h4><p>" + esc(t.text) + '</p><ul class="says">' + t.keys.map(k => say(k, false)).join("") + "</ul></div>").join("") + "</div>";

    const asked = Object.keys(S.asked).length;
    const M = S.mistakes;
    $("#r-mistakes").innerHTML = "<p>質問した数:" + asked + "回/通じなかった質問:" + M.length + "回</p>" +
      (M.length ? M.map(m => '<div class="mist"><div class="bad" lang="en">' + esc(m.q) + "</div>" + (m.fix ? '<div class="good" lang="en">→ ' + esc(m.fix) + "</div>" : "") + '<div class="ja">' + esc(m.hint) + "</div></div>").join("")
        : "<p>通じなかった質問はありませんでした。すばらしい!</p>");
    $("#r-vocab").innerHTML = sol.vocab.map(v => '<div><b lang="en">' + esc(v[0]) + "</b><span>" + esc(v[1]) + "</span></div>").join("");
  }

  /* ---------- イベント ---------- */
  $("#b-hint").addEventListener("click", openHints);

  $("#btn-start").addEventListener("click", () => {
    const saved = readSaved();
    const go = () => { S = fresh(); try { localStorage.removeItem(SAVE_KEY); } catch (e) { /* なし */ } show("case"); };
    if (saved && saved.started && !saved.done) {
      modal("最初から始めますか?", "<p>前回の進み具合は消えます。続きから遊ぶときは「つづきから」を選んでください。</p>", [{ label: "やめる" }, { label: "最初から始める", cls: "primary", fn: go }]);
    } else go();
  });
  $("#btn-resume").addEventListener("click", () => {
    const saved = readSaved();
    if (!saved) return;
    S = Object.assign(fresh(), saved);
    show(S.done ? "result" : (S.screen === "title" ? "play" : S.screen));
  });
  $("#case-ja").addEventListener("click", () => { S.caseJa = !S.caseJa; renderCase(); save(); });
  $("#btn-go").addEventListener("click", () => { S.started = true; show("play"); });

  $("#nav-case").addEventListener("click", () => show("case"));
  $("#nav-memo").addEventListener("click", openMemo);
  $("#nav-accuse").addEventListener("click", () => show("accuse"));

  $("#suspects").addEventListener("click", ev => {
    const b = ev.target.closest(".sus");
    if (!b) return;
    S.current = b.dataset.id;
    clearFeedback();
    greet(S.current);
    renderPlay();
    save();
  });
  $("#cards").addEventListener("click", ev => {
    const b = ev.target.closest(".card");
    if (!b || b.disabled || S.tokens.length >= 9) return;
    const k = b.dataset.k, v = b.dataset.v;
    const text = k === "w" ? v : SC.slots[k].filter(s => s.id === v)[0].text;
    const tok = { k: k, v: v, text: text };
    if (S.cur !== null && S.cur < S.tokens.length) {
      // けしたカードの場所に入れる
      S.tokens.splice(S.cur, 0, tok);
      S.cur = null;
    } else {
      S.tokens.push(tok);
      S.cur = null;
    }
    renderSentence();
    save();
  });
  $("#sentence").addEventListener("click", ev => {
    const b = ev.target.closest(".chip");
    if (!b) return;
    const i = Number(b.dataset.i);
    S.tokens.splice(i, 1);
    S.cur = i < S.tokens.length ? i : null;
    renderSentence();
    save();
  });
  $("#b-undo").addEventListener("click", () => { S.tokens.pop(); S.cur = null; renderSentence(); save(); });
  $("#b-clear").addEventListener("click", () => { S.tokens = []; S.cur = null; clearFeedback(); renderSentence(); save(); });
  $("#b-ask").addEventListener("click", ask);
  $("#log").addEventListener("click", ev => {
    const b = ev.target.closest(".tool");
    if (!b) return;
    const e = S.log[S.current][Number(b.dataset.i)];
    if (!e) return;
    if (b.dataset.act === "speak") { speak(e.en); return; }
    e.showJa = !e.showJa;
    if (e.showJa && e.kind === "a") {
      const id = S.current + "|" + (e.key || e.en);
      if (S.jaUsed.indexOf(id) < 0) S.jaUsed.push(id);
    }
    const top = $("#log").scrollTop;
    renderTalk();
    renderMeter();
    $("#log").scrollTop = top;
    save();
  });

  $("#acc-back").addEventListener("click", () => show("play"));
  $("#acc-people").addEventListener("click", ev => {
    const b = ev.target.closest(".pick");
    if (!b) return;
    S.accuse.who = S.accuse.who === b.dataset.id ? null : b.dataset.id;
    renderAccuse();
    save();
  });
  $("#acc-list").addEventListener("change", ev => {
    const box = ev.target;
    if (!box.dataset || !box.dataset.key) return;
    const p = S.accuse.picks, k = box.dataset.key;
    const at = p.indexOf(k);
    if (box.checked && at < 0 && p.length < 2) p.push(k);
    if (!box.checked && at >= 0) p.splice(at, 1);
    renderAccuse();
    save();
  });
  $("#acc-submit").addEventListener("click", () => {
    const a = S.accuse;
    modal("これで決定しますか?", "<p>犯人:<b>" + esc(CH[a.who].name) + "</b></p><p>決定すると答え合わせになり、聞き込みには戻れません。</p>",
      [{ label: "もう少し考える" }, { label: "決定する", cls: "primary", fn: finish }]);
  });
  $("#r-again").addEventListener("click", () => {
    S = fresh();
    try { localStorage.removeItem(SAVE_KEY); } catch (e) { /* なし */ }
    show("title");
  });

  $("#modal").addEventListener("click", ev => { if (ev.target.id === "modal") closeModal(); });
  document.addEventListener("keydown", ev => { if (ev.key === "Escape" && !$("#modal").hidden) closeModal(); });

  /* ---------- 起動 ---------- */
  function start(data) {
    if (data && data.state && data.state.v === SC.version) { S = Object.assign(fresh(), data.state); show(S.screen); return; }
    show("title");
  }
  const hot = window.claude && window.claude.hot;
  if (hot && hot.snapshot) hot.snapshot(() => ({ state: S }));
  if (hot && hot.ready) hot.ready(start); else start(hot && hot.data ? hot.data : {});
}
