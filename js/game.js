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
      memo: "", fb: "", fbFix: "", fbOk: false, caseJa: false, accJa: false, accuse: { who: null, picks: [] }, result: null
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
  /* 館の見取り図(1階)。左の列:音楽室・書斎・図書室/まん中:廊下/右の列:台所・食堂・居間 */
  function floorPlan(L) {
    const t = (x, y, s, cls) => '<text x="' + x + '" y="' + y + '" class="' + cls + '">' + esc(s) + "</text>";
    // 廊下側の壁のドア(左の部屋へ開く/右の部屋へ開く)
    const doorW = a => '<path class="leaf" d="M166 ' + a + 'H136"/><path class="swing" d="M136 ' + a + "A30 30 0 0 0 166 " + (a + 30) + '"/>';
    const doorE = a => '<path class="leaf" d="M258 ' + a + 'H288"/><path class="swing" d="M288 ' + a + "A30 30 0 0 1 258 " + (a + 30) + '"/>';
    // 外の壁の窓(縦の壁 / 横の壁)
    const winV = (x, y) => '<rect class="win" x="' + (x - 3.5) + '" y="' + y + '" width="7" height="30"/><path class="win-l" d="M' + x + " " + y + "v30" + '"/>';
    const winH = (x, y) => '<rect class="win" x="' + x + '" y="' + (y - 3.5) + '" width="30" height="7"/><path class="win-l" d="M' + x + " " + y + "h30" + '"/>';
    let steps = "";
    for (let y = 22; y <= 94; y += 8) steps += "M166 " + y + "H258";
    let books = "";
    for (let y = 308; y <= 420; y += 10) books += "M18 " + y + "h12";
    for (let x = 44; x <= 116; x += 9) books += "M" + x + " 298v12";
    return '<svg class="plan" viewBox="0 0 424 476" role="img" aria-label="Willow Hall floor plan">' +
      "<defs>" +
      '<pattern id="pl-tile" width="14" height="14" patternUnits="userSpaceOnUse"><rect width="14" height="14" fill="#fbf6ef"/><path d="M0 0h7v7H0zM7 7h7v7H7z" fill="#efe5da"/></pattern>' +
      '<pattern id="pl-wood" width="40" height="12" patternUnits="userSpaceOnUse"><rect width="40" height="12" fill="#fffaf3"/><path d="M0 11.5h40M28 0v12" stroke="#f1e6da" stroke-width="1"/></pattern>' +
      '<pattern id="pl-wood2" width="40" height="12" patternUnits="userSpaceOnUse"><rect width="40" height="12" fill="#fde6ec"/><path d="M0 11.5h40M28 0v12" stroke="#f8d3dd" stroke-width="1"/></pattern>' +
      '<radialGradient id="pl-glow"><stop offset="0" stop-color="#ffd25e" stop-opacity=".85"/><stop offset="1" stop-color="#ffd25e" stop-opacity="0"/></radialGradient>' +
      "</defs>" +
      // 床
      '<rect x="14" y="14" width="152" height="140" fill="url(#pl-wood)"/>' +
      '<rect x="14" y="154" width="152" height="140" fill="url(#pl-wood2)"/>' +
      '<rect x="14" y="294" width="152" height="140" fill="url(#pl-wood)"/>' +
      '<rect x="258" y="14" width="152" height="140" fill="url(#pl-tile)"/>' +
      '<rect x="258" y="154" width="152" height="140" fill="url(#pl-wood)"/>' +
      '<rect x="258" y="294" width="152" height="140" fill="url(#pl-wood)"/>' +
      '<rect x="166" y="14" width="92" height="420" fill="#ece0d3"/>' +
      // 階段(2階の寝室へ)
      '<rect x="166" y="14" width="92" height="86" fill="#e0d0c1"/>' +
      '<path class="step" d="' + steps + '"/>' +
      '<path class="up" d="M212 92V30M204 38l8-10 8 10"/><circle cx="212" cy="92" r="3" class="dot"/>' +
      // 廊下のじゅうたん
      '<rect class="rug" x="190" y="170" width="44" height="236" rx="4"/>' +
      // 家具
      '<g class="f">' +
      // 音楽室:グランドピアノといす
      '<path d="M26 72V32c0-6 4-10 10-10c16 0 22 10 32 17c13 9 26 10 26 24v9z"/>' +
      '<rect x="26" y="66" width="68" height="8" fill="#fff"/>' +
      '<rect x="44" y="80" width="30" height="9" rx="2"/>' +
      // 書斎:机・紅茶・いす(事件現場)・本だな
      '<rect x="24" y="166" width="72" height="26" rx="2"/>' +
      '<rect x="128" y="160" width="34" height="12"/>' +
      "</g>" +
      '<circle cx="84" cy="179" r="8" fill="#fff" stroke="#ad998c" stroke-width="1.4"/><circle cx="84" cy="179" r="4" fill="#c98a5a"/>' +
      '<rect x="46" y="197" width="26" height="22" rx="6" class="chair-x"/>' +
      '<path class="x" d="M52 202l14 12M66 202l-14 12"/>' +
      '<g class="f">' +
      // 図書室:本だな・ひじかけいす(本)・ランプ
      '<rect x="16" y="300" width="16" height="128"/><rect x="40" y="296" width="80" height="16"/>' +
      "</g>" +
      '<path class="book-l" d="' + books + '"/>' +
      '<circle cx="104" cy="392" r="24" fill="url(#pl-glow)"/>' +
      '<g class="f">' +
      '<rect x="58" y="376" width="34" height="30" rx="7"/><rect x="58" y="400" width="34" height="8" rx="3"/>' +
      "</g>" +
      '<rect x="66" y="382" width="16" height="11" rx="1.5" fill="#7a2a44"/>' +
      '<circle cx="104" cy="392" r="5" fill="#ffd25e" stroke="#ad8a3a" stroke-width="1.2"/>' +
      '<g class="f">' +
      // 台所:調理台・コンロ
      '<rect x="262" y="18" width="94" height="22"/>' +
      '<rect x="294" y="18" width="32" height="22" fill="#e3d6c9"/>' +
      "</g>" +
      '<g fill="none" stroke="#8f7b6f" stroke-width="1.3"><circle cx="302" cy="25" r="3.4"/><circle cx="318" cy="25" r="3.4"/><circle cx="302" cy="34" r="3.4"/><circle cx="318" cy="34" r="3.4"/></g>' +
      // 地下室へおりる階段
      '<rect x="364" y="18" width="42" height="52" fill="#d7c7b8" stroke="#8f7b6f" stroke-width="1.4"/>' +
      '<path class="step" d="M364 28h42M364 38h42M364 48h42M364 58h42"/>' +
      '<path class="up" d="M385 24v38M378 55l7 9 7-9"/>' +
      '<g class="f">' +
      // 食堂:長いテーブルといす
      '<rect x="302" y="232" width="80" height="30" rx="4"/>' +
      '<rect x="310" y="221" width="13" height="8" rx="2"/><rect x="335" y="221" width="13" height="8" rx="2"/><rect x="360" y="221" width="13" height="8" rx="2"/>' +
      '<rect x="310" y="265" width="13" height="8" rx="2"/><rect x="335" y="265" width="13" height="8" rx="2"/><rect x="360" y="265" width="13" height="8" rx="2"/>' +
      '<rect x="290" y="241" width="8" height="13" rx="2"/><rect x="386" y="241" width="8" height="13" rx="2"/>' +
      // 居間:だんろ・じゅうたん・ソファ
      '<rect x="396" y="344" width="12" height="46"/>' +
      "</g>" +
      '<rect class="rug" x="350" y="342" width="40" height="52" rx="4"/>' +
      '<path d="M398 354h6v26h-6" fill="#e9a04a" opacity=".75"/>' +
      '<g class="f">' +
      '<rect x="310" y="336" width="32" height="64" rx="7"/><path d="M321 342v52M321 368h21"/>' +
      '<rect x="352" y="404" width="28" height="22" rx="6"/><path d="M352 411h28"/>' +
      "</g>" +
      // 壁
      '<path class="wall-o" d="M14 14H410V434H232M192 434H14V14"/>' +
      '<path class="wall" d="M166 14V118M166 148V200M166 230V300M166 330V434M258 14V118M258 148V258M258 288V398M258 428V434M14 154H166M258 154H410M14 294H166M258 294H410"/>' +
      // 窓
      winV(14, 92) + winV(14, 232) + winH(96, 14) + winH(40, 434) + winH(100, 434) +
      winV(410, 92) + winV(410, 196) + winV(410, 300) + winH(330, 434) +
      // ドア
      doorW(118) + doorW(200) + doorW(300) + doorE(118) + doorE(258) + doorE(398) +
      '<path class="leaf" d="M192 434V414M232 434V414"/><path class="swing" d="M192 414A20 20 0 0 1 212 434M232 414A20 20 0 0 0 212 434"/>' +
      '<rect x="186" y="440" width="52" height="7" rx="2" fill="#cdbcad"/>' +
      // 文字
      t(90, 112, L.music, "rm") + t(96, 250, L.study, "rm") + t(96, 268, L.crime, "sm crime") + t(98, 350, L.library, "rm") +
      t(330, 112, L.kitchen, "rm") + t(404, 88, L.cellar, "sm end") + t(334, 204, L.dining, "rm") + t(334, 322, L.living, "rm") +
      t(212, 124, L.stairs, "sm") + t(212, 142, L.bedrooms[0], "xs") + t(212, 158, L.bedrooms[1], "xs") +
      t(212, 292, L.hall, "rm hall") + t(212, 468, L.door, "sm") +
      "</svg>";
  }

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
    $("#map-title").textContent = m.title;
    $("#map").innerHTML = floorPlan(m.labels);
    const mw = $("#map-words");
    mw.innerHTML = m.words.map(w => '<li><b lang="en">' + esc(w[0]) + "</b>" + esc(w[1]) + "</li>").join("");
    mw.hidden = !ja;
    $("#people-ja").hidden = !ja;
    const card = (c, victim) => '<div class="paper person' + (victim ? " victim" : "") + '">' + portrait(c.look) +
      '<div lang="en"><b>' + esc(c.name) + "</b><small>" + esc(c.role) + "</small><small>" + esc(c.about) + "</small>" +
      (ja ? '<small class="pja" lang="ja">' + esc(c.roleJa) + "</small>" : "") + "</div></div>";
    $("#people").innerHTML = card(SC.victim, true) + SC.characters.map(c => card(c, false)).join("");
    const goLabel = S.started ? ["Back to the investigation", "聞き込みに戻る"] : ["Start the investigation", "聞き込みを始める"];
    $("#btn-go").innerHTML = '<span lang="en">' + goLabel[0] + "</span>" + (ja ? '<small lang="ja">' + goLabel[1] + "</small>" : "");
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
    document.querySelector(".meter-label").innerHTML = "questions left<small>Japanese used: " + S.jaUsed.length + "</small>";
  }

  function renderSuspects() {
    $("#suspects").innerHTML = SC.characters.map(c =>
      '<button class="sus" type="button" data-id="' + c.id + '" aria-pressed="' + (c.id === S.current) + '">' + portrait(c.look) +
      "<span><b>" + esc(c.short) + "</b><small>" + esc(c.roleShort) + "</small><small>Asked: " + askedCount(c.id) + "</small></span></button>"
    ).join("");
  }

  function renderTalk() {
    const c = CH[S.current];
    $("#talk-head").innerHTML = portrait(c.look) + "<div><b>" + esc(c.name) + "</b><small>" + esc(c.role) + "</small><small>" + esc(c.about) + "</small></div>";
    const log = S.log[c.id] || [];
    const el = $("#log");
    el.innerHTML = log.map(entryHTML).join("");
    el.scrollTop = el.scrollHeight;
  }

  function entryHTML(e, i) {
    let h = e.q ? '<li class="q">' + esc(e.q) + "</li>" : "";
    const tools = '<div class="tools">' +
      (canSpeak ? '<button class="tool" type="button" data-act="speak" data-i="' + i + '">' + ICON_SPEAK + "Listen</button>" : "") +
      '<button class="tool" type="button" data-act="ja" data-i="' + i + '" aria-pressed="' + !!e.showJa + '">Japanese</button></div>';
    h += '<li class="a' + (e.kind === "err" ? " err" : e.kind === "valid" ? " valid" : "") + '"><div class="en" lang="en">' + esc(e.en) + "</div>" +
      (e.showJa ? '<p class="ja" lang="ja">' + esc(e.ja) + "</p>" : "") +
      (e.repeat ? '<div class="note">You asked this before. It doesn\'t count.</div>' : "") +
      (e.kind === "err" ? '<div class="note">This doesn\'t count. Read the hint below and try again.</div>' : "") +
      (e.kind === "valid" ? '<div class="note">Good English! This doesn\'t count. Read the tip below.</div>' : "") +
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
    if (!t.length) el.innerHTML = '<span class="ph">Tap the cards to make a question. (e.g. Where were you at 8:30?)</span>';
    else {
      const parts = t.map((x, i) => '<button class="chip ' + (x.k === "w" ? "" : x.k) + '" type="button" lang="en" data-i="' + i + '" aria-label="Remove ' + esc(x.text) + '">' + esc(i === 0 ? cap(x.text) : x.text) + "</button>");
      if (S.cur !== null) parts.splice(S.cur, 0, '<span class="caret" title="The next card goes here"></span>');
      el.innerHTML = parts.join("") + '<span class="qmark">?</span>';
    }
    const off = S.left <= 0;
    $("#b-ask").disabled = !t.length || off;
    $("#b-undo").disabled = !t.length;
    $("#b-clear").disabled = !t.length;
    const fb = $("#feedback");
    fb.classList.toggle("ok", !off && !!S.fbOk);
    if (off) { fb.hidden = false; fb.textContent = "No questions left. Tap “Choose the killer”."; }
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
  function modal(title, body, buttons, lang) {
    $(".modal-box").lang = lang || "ja";
    $("#modal-title").textContent = title;
    $("#modal-body").innerHTML = body;
    const box = $("#modal-btns");
    box.innerHTML = "";
    buttons.forEach(b => {
      const el = document.createElement("button");
      el.type = "button";
      el.className = "btn " + (b.cls || "line") + (b.ja ? " stack" : "");
      el.innerHTML = '<span>' + esc(b.label) + "</span>" + (b.ja ? '<small lang="ja">' + esc(b.ja) + "</small>" : "");
      el.addEventListener("click", () => { closeModal(); if (b.fn) b.fn(); });
      box.appendChild(el);
    });
    $("#modal").hidden = false;
    const first = $("#modal-body textarea") || box.lastChild;
    if (first) first.focus();
  }
  function closeModal() { $("#modal").hidden = true; }

  function openHints() {
    const list = SC.hints.map(h => '<li><span lang="ja">' + esc(h.ja) + '</span> <code lang="en">' + esc(h.start) + "</code></li>").join("");
    modal("Hints", '<p class="hint-lead">You can ask these questions. Use them with the Time, People, Places and Things cards.</p><ul class="hint-list">' + list + "</ul>", [{ label: "Close", cls: "primary" }], "en");
  }

  function openMemo() {
    modal("Memo", '<textarea id="memo" aria-label="Memo" placeholder="Write your notes here. e.g. Tom 8:30 study / Emma 9:00 music room"></textarea>', [{ label: "Close", cls: "primary" }], "en");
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
    const a = S.accuse, ja = S.accJa;
    const tb = $("#acc-ja");
    tb.textContent = ja ? "日本語訳をかくす" : "日本語訳を見る";
    tb.setAttribute("aria-pressed", String(ja));
    document.querySelectorAll("#s-accuse .step .acc-ja, #s-accuse .step-note .acc-ja").forEach(el => { el.hidden = !ja; });
    const jaLine = (cls, text) => ja ? '<small class="' + cls + '" lang="ja">' + esc(text) + "</small>" : "";
    $("#acc-people").innerHTML = SC.characters.map(c =>
      '<button class="pick" type="button" data-id="' + c.id + '" aria-pressed="' + (a.who === c.id) + '">' + portrait(c.look) +
      "<b>" + esc(c.name) + "</b><small>" + esc(c.roleShort) + "</small>" + jaLine("pja", c.roleJa.split("。")[0]) + "</button>").join("");
    const H = heard();
    const total = Object.keys(H).reduce((n, k) => n + H[k].length, 0);
    // 証言の日本語訳は、聞き込みで「Japanese」を押したもの(和訳の回数に数えたもの)だけ出す
    const paid = e => S.jaUsed.indexOf(e.key.split(".")[0] + "|" + e.key) >= 0;
    if (!total) $("#acc-list").innerHTML = '<p class="empty">You haven\'t heard any answers yet. Go back and ask some questions.' +
      jaLine("acc-ja", "まだ証言を聞いていません。聞き込みに戻って質問してみよう。") + "</p>";
    else $("#acc-list").innerHTML = SC.characters.filter(c => H[c.id]).map(c =>
      '<div class="paper acc-group"><h4>' + esc(c.name) + "</h4>" + H[c.id].map(e => {
        const on = a.picks.indexOf(e.key) >= 0;
        const dim = !on && a.picks.length >= 2;
        return '<label class="stmt' + (dim ? " dim" : "") + '"><input type="checkbox" data-key="' + esc(e.key) + '"' + (on ? " checked" : "") + (dim ? " disabled" : "") +
          '><span><span class="qline">' + esc(e.q) + "</span>" + esc(e.en) + (paid(e) ? jaLine("sja", e.ja) : "") + "</span></label>";
      }).join("") + "</div>").join("");
    const need = Math.min(2, total);
    $("#acc-submit").disabled = !(a.who && a.picks.length === need);
    $("#acc-submit").innerHTML = "<span>Check my answer</span>" + jaLine("", "これで決定");
    $("#acc-status").innerHTML = esc((a.who ? "Killer: " + CH[a.who].name : "Killer: not chosen yet") + " · Answers: " + a.picks.length + " / 2") +
      jaLine("", (a.who ? "犯人:" + CH[a.who].name : "犯人をまだ選んでいません") + "/証言 " + a.picks.length + " / 2");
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
    // 犯人と決め手の証言2つが両方合っていたときだけ「解決」。そうでないときは、どちらがちがったかも出さない
    const solved = R.solved !== undefined ? R.solved : R.correct;
    const title = solved ? "正解! 犯人は " + culprit.name : "ざんねん… " + accused.name + " が犯人だと証明できませんでした";
    const rankText = { S: "名探偵!", A: "すばらしい推理", B: "いい推理", C: "もう一度挑戦しよう" }[R.rank];
    const evLabel = { pair: "うそを見破る組み合わせ", motive: "動機を示す組み合わせ", partial: "手がかりの証言", none: "決め手になっていない" }[solved ? R.evKind : "none"];
    // 解決しなかったときは、真犯人の顔も真相の要約も出さない
    const sub = solved ? sol.summary : "犯人がちがうか、選んだ2つの証言では犯人のうそを証明できません。答えはかくしてあるので、もう一度、聞き込みからやり直してみよう。";
    $("#verdict").innerHTML = portrait((solved ? culprit : accused).look) +
      "<div><h2>" + esc(title) + '</h2><p class="sub">' + esc(sub) + '</p><div class="score"><b>' + R.total + '</b><span>点</span><span class="rank">' + R.rank + " " + esc(rankText) + "</span></div></div>" +
      '<ul class="break">' +
      "<li><span>犯人の指名</span><b>" + (solved ? "+" + R.culpritPts : "0") + "</b></li>" +
      "<li><span>決め手の証言(" + esc(evLabel) + ")</span><b>+" + R.evPts + "</b></li>" +
      "<li><span>見つけた食いちがい(" + R.found.filter(Boolean).length + " / " + R.found.length + ")</span><b>+" + R.cluePts + "</b></li>" +
      "<li><span>和訳を使った回数(" + S.jaUsed.length + "回)</span><b>−" + R.penalty + "</b></li></ul>";

    // 解決しなかったときは、もう一度楽しめるように、真相・手がかり・ひっかけ・単語(動機がわかる言葉がある)を出さない
    document.querySelectorAll("#s-result [data-spoiler]").forEach(el => { el.hidden = !solved; });
    ["#r-truth", "#r-clues", "#r-traps", "#r-vocab"].forEach(s => { $(s).innerHTML = ""; });
    if (solved) renderSolution(R);

    const asked = Object.keys(S.asked).length;
    const M = S.mistakes;
    $("#r-mistakes").innerHTML = "<p>質問した数:" + asked + "回/通じなかった質問:" + M.length + "回</p>" +
      (M.length ? M.map(m => '<div class="mist"><div class="bad" lang="en">' + esc(m.q) + "</div>" + (m.fix ? '<div class="good" lang="en">→ ' + esc(m.fix) + "</div>" : "") + '<div class="ja">' + esc(m.hint) + "</div></div>").join("")
        : "<p>通じなかった質問はありませんでした。すばらしい!</p>");
  }

  /* 事件を解決したときだけ出す答え(真相・手がかり・ひっかけ・単語) */
  function renderSolution(R) {
    const sol = SC.solution;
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
      '<div class="clue"><h4>' + esc(c.title) + (R.found[i] ? '<span class="tag found">見つけた</span>' : '<span class="tag no">見つけていない</span>') + "</h4><p>" + esc(c.text) + '</p><ul class="says">' + c.lie.concat((c.alsoLie || []).filter(k => got.has(k))).map(k => say(k, true)).join("") + c.proof.map(k => say(k, false)).join("") + "</ul></div>").join("") + "</div>";
    $("#r-traps").innerHTML = '<div class="stack-list">' + sol.traps.map(t =>
      '<div class="clue"><h4>' + esc(t.who) + "</h4><p>" + esc(t.text) + '</p><ul class="says">' + t.keys.map(k => say(k, false)).join("") + "</ul></div>").join("") + "</div>";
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
  $("#acc-ja").addEventListener("click", () => { S.accJa = !S.accJa; renderAccuse(); save(); });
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
    const ja = S.accJa;
    modal("Are you sure?",
      "<p>Killer: <b>" + esc(CH[a.who].name) + "</b></p><p>Next, you will see if you are right. You can't go back and ask more questions.</p>" +
      (ja ? '<p class="ja" lang="ja">決定すると答え合わせになり、聞き込みには戻れません。</p>' : ""),
      [{ label: "Not yet", ja: ja ? "もう少し考える" : "" }, { label: "Yes, check it", ja: ja ? "決定する" : "", cls: "primary", fn: finish }], "en");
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
