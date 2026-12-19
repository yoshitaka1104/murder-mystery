/* 質問カードの判定と採点(画面には関係しない部分)。
   ブラウザでは window.Engine、Node では require で使えます。 */
(function (root) {
  "use strict";

  var MSG = {
    order: "使う単語は合っています! 並べる順番を見直そう。",
    missing: "あと1語たりないみたい。",
    missingSlot: "話題カード(Time・People・Places・Things)を1枚入れよう。",
    extra: "よけいな単語が1つ入っているみたい。",
    manySlots: "話題カード(Time・People・Places・Things)の数や組み合わせを見直そう。",
    generic: "その質問はこの館では使えないみたい。「Hints」で質問の形を見てみよう。",
    redirect: "英語は正しいです! この館では、こう聞くと答えてもらえます。",
    redirectAsk: function (name) { return "英語は正しいです! " + name + " 本人に、こう聞くと答えてもらえます。"; },
    partial: function (name) { return "英語は正しいです! 「" + name + "」のカードを足すと答えてもらえます。"; }
  };

  /* 前置詞のあとに話題カードが来る形は、前置詞ごと省いても正しい英語になる(Where were you? など) */
  var PREPS = ["at", "to", "of", "about"];

  function slotKind(s) { return s.charAt(0) === "{" ? s.slice(1, -1) : null; }

  function compile(sc) {
    var pats = sc.patterns.map(function (p) {
      var sym = p.text.split(" ");
      var first = sym.map(slotKind).filter(Boolean)[0];
      return {
        frame: p.frame, text: p.text, sym: sym,
        use: p.use || first,
        wh: !!p.wh || p.text.indexOf("when ") === 0
      };
    });
    pats.redirects = (sc.redirects || []).map(function (r) {
      return { text: r.text, sym: r.text.split(" "), to: { sym: r.to.split(" ") }, askThem: !!r.askThem };
    });
    // 話題カードが1枚だけの形から「前置詞+話題」を省いた形(答えるには話題が足りない)
    var seen = {};
    pats.partials = [];
    pats.forEach(function (p) {
      var kinds = p.sym.map(slotKind).filter(Boolean);
      var n = p.sym.length;
      if (kinds.length !== 1 || !slotKind(p.sym[n - 1]) || PREPS.indexOf(p.sym[n - 2]) < 0) return;
      var sym = p.sym.slice(0, n - 2);
      var key = sym.join(" ");
      if (seen[key]) return;
      seen[key] = 1;
      pats.partials.push({ sym: sym, need: kinds[0], example: p });
    });
    return pats;
  }

  function symOf(t) { return t.k === "w" ? t.v : "{" + t.k + "}"; }

  function same(a, b) {
    if (a.length !== b.length) return false;
    for (var i = 0; i < a.length; i++) if (a[i] !== b[i]) return false;
    return true;
  }

  function find(pats, sym) {
    for (var i = 0; i < pats.length; i++) if (same(pats[i].sym, sym)) return pats[i];
    return null;
  }

  function sentence(words) {
    if (!words.length) return "";
    var s = words.join(" ");
    return s.charAt(0).toUpperCase() + s.slice(1) + "?";
  }

  /* パターンに、利用者が置いた話題カードを入れた正しい文。
     loose のときは、足りない話題を「…」にしたまま返す */
  function fill(p, tokens, loose, last) {
    var slots = tokens.filter(function (t) { return t.k !== "w"; });
    var ok = true;
    var words = p.sym.map(function (s) {
      if (s.charAt(0) !== "{") return s;
      var hits = slots.filter(function (t) { return "{" + t.k + "}" === s; });
      var hit = last ? hits[hits.length - 1] : hits[0];
      if (!hit) { ok = false; return "…"; }
      return hit.text;
    });
    return ok || loose ? sentence(words) : null;
  }

  function without(arr, j) { return arr.slice(0, j).concat(arr.slice(j + 1)); }

  /* 並べたカードを判定する。
     ok    : 答えられる質問(質問の型と話題を返す)
     valid : 英語は正しいが、この館では答えられない(言いかえを返す)
     bad   : 英語にまちがいがある(ヒントを返す) */
  function analyze(sc, pats, tokens) {
    if (!tokens.length) return { kind: "empty" };
    var sym = tokens.map(symOf);
    var slots = tokens.filter(function (t) { return t.k !== "w"; });
    var p = find(pats, sym);
    if (p) {
      var s = slots.filter(function (t) { return t.k === p.use; })[0];
      return { kind: "ok", frame: p.frame, slot: s.v, slotKind: s.k, pattern: p };
    }
    var rd = find(pats.redirects || [], sym);
    if (rd) {
      // askThem:前の人に、後ろの人のことを聞くように案内する(Did Tom see Mr. Willow? → Tom に Did you see Mr. Willow?)
      var them = rd.askThem && tokens.filter(function (t) { return t.k === "person"; })[0];
      return { kind: "valid", reason: "redirect", hint: them ? MSG.redirectAsk(them.text) : MSG.redirect, fix: fill(rd.to, tokens, true, rd.askThem) };
    }
    var pt = find(pats.partials || [], sym);
    if (pt) return { kind: "valid", reason: "partial", need: pt.need, hint: MSG.partial(sc.slotNames[pt.need]), fix: fill(pt.example, tokens, true) };

    var i, j, s2, k;
    // 1語入れかえ(時制・動詞の形・前置詞)
    for (i = 0; i < sym.length; i++) {
      for (k = 0; k < sc.subs.length; k++) {
        var sub = sc.subs[k];
        if (sub.from !== sym[i]) continue;
        s2 = sym.slice(); s2[i] = sub.to;
        p = find(pats, s2);
        if (p) {
          var fixed = tokens.slice(); fixed[i] = { k: "w", v: sub.to, text: sub.to };
          return { kind: "bad", hint: sub.hint, fix: fill(p, fixed) };
        }
      }
    }
    // 話題カードの種類ちがい
    var kinds = Object.keys(sc.slots);
    for (i = 0; i < sym.length; i++) {
      if (sym[i].charAt(0) !== "{") continue;
      for (k = 0; k < kinds.length; k++) {
        s2 = sym.slice(); s2[i] = "{" + kinds[k] + "}";
        p = find(pats, s2);
        if (p) return { kind: "bad", hint: "この質問の形には「" + sc.slotNames[kinds[k]] + "」のカードを入れよう。", fix: null };
      }
    }
    // 順番ちがい
    var sorted = sym.slice().sort().join("|");
    for (i = 0; i < pats.length; i++) {
      if (pats[i].sym.slice().sort().join("|") === sorted) return { kind: "bad", hint: MSG.order, fix: fill(pats[i], tokens) };
    }
    // 1語たりない
    for (i = 0; i < pats.length; i++) {
      if (pats[i].sym.length !== sym.length + 1) continue;
      for (j = 0; j < pats[i].sym.length; j++) {
        if (same(without(pats[i].sym, j), sym)) {
          var isSlot = pats[i].sym[j].charAt(0) === "{";
          return { kind: "bad", hint: isSlot ? MSG.missingSlot : MSG.missing, fix: isSlot ? null : fill(pats[i], tokens) };
        }
      }
    }
    // 1語よけい
    for (i = 0; i < pats.length; i++) {
      if (pats[i].sym.length !== sym.length - 1) continue;
      for (j = 0; j < sym.length; j++) {
        if (same(without(sym, j), pats[i].sym)) return { kind: "bad", hint: MSG.extra, fix: fill(pats[i], without(tokens, j)) };
      }
    }
    if (!slots.length) return { kind: "bad", hint: MSG.missingSlot, fix: null };
    if (slots.length > 1) return { kind: "bad", hint: MSG.manySlots, fix: null };
    return { kind: "bad", hint: MSG.generic, fix: null };
  }

  /* 人物の答え。key は決め手の判定に使う(自分のことを聞かれたときは null) */
  function answer(sc, cid, frame, slot, pattern) {
    if ((frame === "see" || frame === "think") && slot === cid) {
      return { key: null, en: sc.defaults.self[0], ja: sc.defaults.self[1] };
    }
    var a = sc.answers[cid] && sc.answers[cid][frame] && sc.answers[cid][frame][slot];
    if (!a) return { key: null, en: sc.defaults.none[0], ja: sc.defaults.none[1] };
    var key = cid + "." + frame + "." + slot;
    var en = a[0], ja = a[1];
    if (pattern && pattern.wh) {
      // When ...? / Where was Tom? などには Yes / No で答えない
      var o = sc.whAnswers && sc.whAnswers[key];
      if (o) { en = o[0]; ja = o[1]; }
      else {
        en = en.replace(/^Yes(, but|[.,]) /, "").replace(/^No[.,] /, "");
        en = en.charAt(0).toUpperCase() + en.slice(1);
        ja = ja.replace(/^(はい|ああ|うん)[。、](でも)?/, "").replace(/^いいえ[。、]/, "");
      }
    }
    return { key: key, en: en, ja: ja };
  }

  /* 証言キーから元の英文と日本語を取り出す */
  function statement(sc, key) {
    var p = key.split(".");
    var a = sc.answers[p[0]] && sc.answers[p[0]][p[1]] && sc.answers[p[0]][p[1]][p[2]];
    return a ? { who: p[0], en: a[0], ja: a[1] } : null;
  }

  /* 採点
     犯人と、決め手の証言2つ(うそ+見破る証言の組)が両方合っていたら「解決」(solved)。
     解決したとき:犯人 60点 + 決め手の証言 最大20点 + 見つけた食いちがい 1つ5点(最大20点) − 和訳を使った回数(最大10点)
     解決しなかったとき:犯人と決め手は0点(犯人が合っていたかどうかを点数から読みとれないようにする)
     heard は聞いた証言のキーの一覧 */
  var POINTS = { culprit: 60, clue: 5, partial: 5, penaltyMax: 10 };
  function evaluate(sc, accused, picks, heard, jaUsed) {
    var correct = accused === sc.culprit;
    var sets = sc.evidence.sets;
    var evPts = 0, evKind = "none";
    function inSet(k, name) { return sets[name].indexOf(k) >= 0; }
    if (picks.length === 2) {
      sc.evidence.pairs.forEach(function (pr) {
        var a = picks[0], b = picks[1];
        if ((inSet(a, pr.lie) && inSet(b, pr.proof)) || (inSet(b, pr.lie) && inSet(a, pr.proof))) {
          if (pr.points > evPts) { evPts = pr.points; evKind = pr.kind || "pair"; }
        }
      });
    }
    if (evKind === "none") {
      var all = [];
      Object.keys(sets).forEach(function (n) { all = all.concat(sets[n]); });
      var n = picks.filter(function (k) { return all.indexOf(k) >= 0; }).length;
      evPts = n * POINTS.partial;
      evKind = n ? "partial" : "none";
    }
    var solved = correct && (evKind === "pair" || evKind === "motive");
    var culpritPts = solved ? POINTS.culprit : 0;
    if (!solved) evPts = 0;
    // うそ(alsoLie もふくむ)と、それを見破る証言の両方を聞けた食いちがい
    var has = {};
    (heard || []).forEach(function (k) { has[k] = 1; });
    var found = sc.solution.clues.map(function (c) {
      return c.lie.concat(c.alsoLie || []).some(function (k) { return has[k]; }) && c.proof.some(function (k) { return has[k]; });
    });
    var cluePts = found.filter(Boolean).length * POINTS.clue;
    var penalty = Math.min(POINTS.penaltyMax, jaUsed);
    var total = Math.max(0, Math.min(100, culpritPts + evPts + cluePts - penalty));
    var rank = total >= 90 ? "S" : total >= 75 ? "A" : total >= 60 ? "B" : "C";
    return {
      correct: correct, solved: solved, accused: accused, picks: picks.slice(), culpritPts: culpritPts, evPts: evPts, evKind: evKind,
      found: found, cluePts: cluePts, penalty: penalty, total: total, rank: rank
    };
  }

  var Engine = { compile: compile, analyze: analyze, answer: answer, statement: statement, evaluate: evaluate, sentence: sentence, MSG: MSG, POINTS: POINTS };
  if (typeof module !== "undefined" && module.exports) module.exports = Engine;
  else root.Engine = Engine;
})(this);
