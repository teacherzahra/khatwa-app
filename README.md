# منصة خطوة ذكية التعليمية

منصة المعلمة أ. زهرة العلوية (مدرسة الصوادر الصفوف ١-٤): دروس وألعاب وأنشطة وكتب تفاعلية في الرياضيات والعلوم، مع ركن الدمج السمعي وكنز التعلّم النشط.

الرابط: https://teacherzahra.github.io/khatwa-app/

## البنية
- `index.html` الصفحة وتصميمها.
- `js/app.js` منطق الصفحة، و`js/covers.js` الأغلفة المرسومة تلقائياً.
- `data.json` كل الأعمال. إضافة عمل = إضافة عنصر واحد إلى `items`:
  `{"id","title","desc","cat","grade","subj","url","cover","date"}`
  - `cat`: lessons | games | activities | shows | books | videos | class | strat
  - `grade`: من 1 إلى 4، أو 0 لكل الصفوف. `subj`: math | sci | gen. و`deaf: true` لركن الدمج السمعي.
  - كتاب: `pages: {n, ar, list: [صور الصفحات]}`، وملف للتحميل: `file`.
  - فيديو: `video: {src, vttText}`.
- `media/` الأغلفة وصفحات الكتب وملفات PDF، و`videos/` الفيديوهات.
- `sw.js` و`manifest.webmanifest` لتثبيت المنصة كتطبيق.
- عند تعديل `js/app.js` أو `index.html` غيّر رقم `V` في `sw.js` حتى يصل التحديث للتطبيقات المثبّتة.
