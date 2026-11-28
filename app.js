/* app.js — wires the form to the caption engine. Everything runs locally. */
(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var last = null;

  var SAMPLE = {
    topic: "كورس مونتاج أونلاين للمبتدئين",
    points: "٦ ساعات تدريب عملي\nمشاريع حقيقية تشتغل عليها\nشهادة إتمام",
    platform: "instagram", goal: "sales", niche: "education", dialect: "masri", count: 3
  };

  function dialect() {
    var r = document.querySelector('input[name="dialect"]:checked');
    return r ? r.value : "masri";
  }
  document.querySelectorAll('.dialects label').forEach(function (l) {
    l.addEventListener("click", function () {
      document.querySelectorAll('.dialects label').forEach(function (x) { x.classList.remove("sel"); });
      l.classList.add("sel");
    });
  });

  function readOpts() {
    return {
      topic: $("topic").value, points: $("points").value,
      platform: $("platform").value, goal: $("goal").value, niche: $("niche").value,
      dialect: dialect(), count: parseInt($("count").value, 10), seed: Date.now()
    };
  }

  function captionText(v) {
    return v.hook + "\n\n" + v.body + "\n\n" + v.cta + "\n\n" + v.hashtags.join(" ");
  }

  function run(opts) {
    var err = $("err");
    if (!opts.topic.trim()) {
      err.style.display = "block";
      err.textContent = "اكتب الموضوع الأول — ده أهم خانة.";
      return;
    }
    err.style.display = "none";
    var res = CaptionEngine.generate(opts);
    last = res;
    var box = $("variants");
    box.innerHTML = "";
    res.variants.forEach(function (v, i) {
      var div = document.createElement("div");
      div.className = "variant";
      var h = document.createElement("h3"); h.textContent = "نسخة " + (i + 1);
      var t = document.createElement("div"); t.className = "txt"; t.textContent = captionText(v);
      var b = document.createElement("button"); b.className = "copy"; b.textContent = "انسخ";
      b.addEventListener("click", function () {
        navigator.clipboard.writeText(captionText(v)).then(function () {
          b.textContent = "اتنسخت ✓"; b.classList.add("copied");
          setTimeout(function () { b.textContent = "انسخ"; b.classList.remove("copied"); }, 1500);
        });
      });
      div.appendChild(h); div.appendChild(t); div.appendChild(b);
      box.appendChild(div);
    });
    $("result").style.display = "block";
    $("result").scrollIntoView({ behavior: "smooth" });
  }

  function download(filename, text) {
    var blob = new Blob(["﻿" + text], { type: "text/plain;charset=utf-8" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = filename;
    document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }

  $("go").addEventListener("click", function () { run(readOpts()); });
  $("regen").addEventListener("click", function () { run(readOpts()); });
  $("dlAll").addEventListener("click", function () {
    if (last) download("captions.txt", CaptionEngine.asText(last));
  });
  $("sample").addEventListener("click", function () {
    $("topic").value = SAMPLE.topic; $("points").value = SAMPLE.points;
    $("platform").value = SAMPLE.platform; $("goal").value = SAMPLE.goal;
    $("niche").value = SAMPLE.niche; $("count").value = String(SAMPLE.count);
    document.querySelectorAll('.dialects label').forEach(function (x) { x.classList.remove("sel"); });
    var l = $("d_" + SAMPLE.dialect); l.classList.add("sel");
    l.querySelector("input").checked = true;
    run(readOpts());
  });
})();

/* Dev/demo helper: open index.html#demo to auto-run the sample. */
window.addEventListener("load", function () {
  if (location.hash === "#demo") {
    var b = document.getElementById("sample");
    if (b) b.click();
  }
});
