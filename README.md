# كاتب الكابشن (Caption Writer)

**النسخة الشغالة أونلاين:** [markkirollos.github.io/caption-writer](https://markkirollos.github.io/caption-writer/) — نفس الأداة في المتصفح من غير تنزيل.


أداة بتكتبلك كابشنات سوشيال ميديا جاهزة باللهجة اللي تختارها: **فصحى، عامية مصرية، أو خليجي**. كل نسخة فيها هوك، جسم بأهم نقاطك، CTA، وهاشتاجات مناسبة للنيتش.

- 3 لهجات × 4 أهداف (توعية / بيع / تفاعل / إطلاق) × 5 منصات.
- من 3 لـ 9 نسخ في الضغطة، كل نسخة بزرار «انسخ».
- تنزيل الكل في ملف TXT.
- شغالة **أوفلاين 100%** — مفيش سيرفر ولا حسابات ولا API مدفوع.

![الأداة شغالة](screenshots/app.png)

## طريقة التشغيل (من غير أي برامج)

مش محتاج تسطب أي حاجة. الأداة ملف ويب بيفتح في المتصفح.

**الخطوة 1:** فك ضغط الفولدر وافتحه.

![الخطوة 1](guide/step1.png)

**الخطوة 2:** دبل كليك على `index.html`. (أو `start-windows.bat` لو ويندوز، `start-mac.command` لو ماك — نفس النتيجة.)

![الخطوة 2](guide/step2.png)

**الخطوة 3:** الأداة هتفتح في المتصفح. اكتب الموضوع والنقاط، اختار اللهجة والهدف، واضغط «اكتب الكابشنات» — أو اضغط «جرّب مثال جاهز».

![الخطوة 3](guide/step3.png)

> مفيش أي أوامر ولا تيرمنال. لو ويندوز سألك عن فتح الملف، اختار المتصفح.

## مثال فعلي

مدخلات المثال في [`sample/sample-brief.json`](sample/sample-brief.json) والناتج الحقيقي من الأداة في [`demo-output/captions.txt`](demo-output/captions.txt).

## إزاي بتفكر؟

- قوالب كوبي محلية لكل لهجة (هوكس × أجسام × CTA) في `caption-data.js` — **عدّلها وضيف سطورك براحتك**، الأداة بتقراها فورًا.
- التوليد deterministic بس متنوع: كل ضغطة «نسخ تانية» بتطلع تركيبات جديدة، ومفيش نسختين بنفس الهوك في نفس الجولة.
- الهاشتاجات جاية من بنك لكل نيتش في نفس الملف.

## حدود الأمانة

- الأداة **مش بتفهم موضوعك** — بتركّب قوالب مجربة على كلماتك. النتيجة مسودة قوية تبدأ منها، مش كابشن نهائي مخصوص؛ راجعها بعينك قبل النشر.
- اللهجات بتتطبق على القوالب، مش ترجمة حرة للنقاط اللي بتكتبها — اكتب النقاط باللهجة اللي عايزها من الأول.
- مفيش LLM ولا اتصال بالإنترنت: التنوع محدود بحجم بنك القوالب، وكل ما تضيف سطور في `caption-data.js` التنوع يزيد.

## للمطورين (اختياري)

إعادة توليد ملف الديمو: `node dev/generate-demo.js` — مش مطلوب لتشغيل الأداة نفسها.

## الرخصة

MIT — انظر [LICENSE](LICENSE).

---

# Caption Writer (English)

Ready-to-use social captions in the dialect you pick: **Modern Standard Arabic, Egyptian, or Gulf**. Each variant has a hook, a body built from your key points, a CTA, and niche hashtags.

- 3 dialects × 4 goals (awareness / sales / engagement / launch) × 5 platforms.
- 3-9 variants per run, one-click copy per variant, download all as TXT.
- **Fully offline** — no server, no accounts, no paid API.

## Run it (no setup)

1. Unzip the folder.
2. Double-click `index.html` (or `start-windows.bat` on Windows, `start-mac.command` on macOS).
3. Fill in the topic and settings and hit «اكتب الكابشنات», or click «جرّب مثال جاهز» to run the sample instantly.

Sample input: [`sample/sample-brief.json`](sample/sample-brief.json) · actual output: [`demo-output/captions.txt`](demo-output/captions.txt).

## How it works

Local copy templates per dialect (hooks × bodies × CTAs) in `caption-data.js` — edit and extend freely; the tool reads them as-is. Generation is seeded and varied, with no repeated hook within a run. Hashtags come from a per-niche bank in the same file.

## Honest limits

- Template composition, not understanding: a strong starting draft, review before publishing.
- Write your key points in the dialect you want; the dialect switch applies to templates, not free translation.
- Variety is bounded by the template bank; add lines to `caption-data.js` to grow it.

## License

MIT — see [LICENSE](LICENSE).
