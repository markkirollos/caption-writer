/* caption-engine.js — deterministic caption generation. Browser + node. No APIs. */
(function (root) {
  "use strict";
  var DATA = (typeof module !== "undefined" && module.exports) ? require("./caption-data.js") : root.CAPTION_DATA;

  // Tiny seeded PRNG so output is varied but reproducible per seed.
  function mulberry32(a) {
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function pick(rnd, arr, used) {
    for (var i = 0; i < 20; i++) {
      var x = arr[Math.floor(rnd() * arr.length)];
      if (!used.has(x)) { used.add(x); return x; }
    }
    return arr[Math.floor(rnd() * arr.length)];
  }
  function fill(tpl, topic, points) {
    return tpl.replace(/\{topic\}/g, topic).replace(/\{points\}/g, points);
  }
  function splitPoints(raw) {
    var pts = String(raw || "").split(/[\n،;,؛]+/).map(function (s) { return s.trim(); }).filter(Boolean);
    if (!pts.length) pts = ["النقطة الأولى", "النقطة الثانية", "النقطة الثالثة"];
    return pts.slice(0, 5);
  }
  function pointsPhrase(pts) {
    if (pts.length === 1) return pts[0];
    return pts.slice(0, -1).join("، ") + " و" + pts[pts.length - 1];
  }

  function generate(opts) {
    var dialect = DATA.hooks[opts.dialect] ? opts.dialect : "masri";
    var goal = DATA.ctas[dialect][opts.goal] ? opts.goal : "awareness";
    var topic = (opts.topic || "").trim() || "منتجك";
    var pts = splitPoints(opts.points);
    var count = Math.min(9, Math.max(3, opts.count || 3));
    var rnd = mulberry32(opts.seed || Date.now());
    var tags = (DATA.hashtagBanks[opts.niche] || []).slice(0, 5);
    var usedHooks = new Set(), usedBodies = new Set(), usedCtas = new Set(), variants = [];
    for (var i = 0; i < count; i++) {
      var hook = fill(pick(rnd, DATA.hooks[dialect][goal], usedHooks), topic);
      var body = fill(pick(rnd, DATA.bodies[dialect], usedBodies), topic, pointsPhrase(pts));
      var ctaArr = DATA.ctas[dialect][goal];
      var cta = pick(rnd, ctaArr, usedCtas);
      variants.push({ hook: hook, body: body, cta: cta, hashtags: tags.slice() });
    }
    return { dialect: dialect, goal: goal, topic: topic, platform: opts.platform, niche: opts.niche, variants: variants, generatedAt: new Date().toISOString() };
  }

  function asText(result) {
    var lines = [];
    result.variants.forEach(function (v, i) {
      lines.push("=== نسخة " + (i + 1) + " ===");
      lines.push(v.hook);
      lines.push("");
      lines.push(v.body);
      lines.push("");
      lines.push(v.cta);
      lines.push("");
      lines.push(v.hashtags.join(" "));
      lines.push("");
    });
    return lines.join("\n");
  }

  var api = { generate: generate, asText: asText };
  if (typeof module !== "undefined" && module.exports) { module.exports = api; }
  else { root.CaptionEngine = api; }
})(typeof self !== "undefined" ? self : this);
