/* dev/generate-demo.js — regenerates demo-output/ from sample/sample-brief.json.
 * Developer utility only; the tool itself (index.html) needs no node and no terminal.
 * Usage: node dev/generate-demo.js
 */
var fs = require("fs");
var path = require("path");
var engine = require(path.join(__dirname, "..", "caption-engine.js"));
var brief = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "sample", "sample-brief.json"), "utf8"));
brief.seed = 20261128;
var res = engine.generate(brief);
fs.writeFileSync(path.join(__dirname, "..", "demo-output", "captions.txt"), "﻿" + engine.asText(res), "utf8");
console.log("demo output regenerated:", res.variants.length, "variants in", res.dialect);
