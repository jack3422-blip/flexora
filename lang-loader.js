/* Flexora language support.
   English + Hebrew live in index.html / exercises.js / bank.js.
   Arabic, Russian, Spanish, French and German live in lang-ar.js, lang-ru.js, lang-es.js, lang-fr.js, lang-de.js; each file sets window.LANGPACK.<code> = {
     ui      - same keys as I18N.en in index.html
     misc    - small strings (see MISC.en below)
     sides   - English "side" label -> translation (e.g. "R then L")
     mix     - word for "Mix" used in auto routine names
     routines- routine key -> name
     care    - { gen: general disclaimer, notes: { routineKey: text } }
     poses   - one line per exercise: key|name|step1;step2;step3
   }
   Anything missing falls back to English, so a pack can be extended at any time. */
(function () {
  window.LANGS = [
    { c: 'en', n: 'English', b: 'EN', tts: 'en-US', rtl: false },
    { c: 'he', n: 'עברית', b: 'עב', tts: 'he-IL', rtl: true },
    { c: 'ar', n: 'العربية', b: 'عر', tts: 'ar-SA', rtl: true },
    { c: 'ru', n: 'Русский', b: 'RU', tts: 'ru-RU', rtl: false },
    { c: 'es', n: 'Español', b: 'ES', tts: 'es-ES', rtl: false },
    { c: 'fr', n: 'Français', b: 'FR', tts: 'fr-FR', rtl: false },
    { c: 'de', n: 'Deutsch', b: 'DE', tts: 'de-DE', rtl: false }
  ];
  window.LANGPACK = window.LANGPACK || {};
  window.MISC = {
    en: { secFor: 'Picked for you', secCare: 'Pain relief', sec: 's', min: 'min', step: 'Step', yourWeek: 'Your week', careOk: 'I understand, start', careNo: 'Cancel',
      exit: 'Press back again to exit', streakDays: 'day streak', complete: 'Amazing work. Session complete.',
      last10: 'Last ten seconds', nums: ['', '1', '2', '3', '4', '5'], well: 'Well done', mine: 'My Custom',
      days: ['S', 'M', 'T', 'W', 'T', 'F', 'S'], lang: 'Language' },
    he: { secFor: 'שגרות בשבילך', secCare: 'כאבים וטיפול', sec: 'שנ׳', min: 'דק׳', step: 'שלב', yourWeek: 'השבוע שלך', careOk: 'הבנתי, מתחילים', careNo: 'ביטול',
      exit: 'לחץ שוב ליציאה', streakDays: 'ימים ברצף', complete: 'כל הכבוד. האימון הסתיים.',
      last10: 'עשר שניות אחרונות', nums: ['', 'אחת', 'שתיים', 'שלוש', 'ארבע', 'חמש'], well: 'מעולה', mine: 'שגרה שלי',
      days: ['א', 'ב', 'ג', 'ד', 'ה', 'ו', 'ש'], lang: 'שפה' }
  };

  window.langInfo = c => window.LANGS.find(l => l.c === c) || window.LANGS[0];

  // first visit: use the phone's language when we support it
  window.detectLang = function () {
    const n = ((navigator.languages && navigator.languages[0]) || navigator.language || 'en').slice(0, 2).toLowerCase();
    const code = n === 'iw' ? 'he' : n;
    return window.LANGS.some(l => l.c === code) ? code : 'en';
  };

  // merge ui/misc of the packs into the tables used by index.html
  window.mergeLangUI = function (I18N) {
    Object.keys(window.LANGPACK).forEach(c => {
      const p = window.LANGPACK[c];
      if (p.ui) I18N[c] = p.ui;
      if (p.misc) window.MISC[c] = Object.assign({}, window.MISC.en, p.misc);
    });
  };

  // add translated names/steps to POSES and ROUTINES (call after both are merged)
  window.applyLangPacks = function (POSES, ROUTINES) {
    Object.keys(window.LANGPACK).forEach(c => {
      const p = window.LANGPACK[c];
      const sides = p.sides || {};
      (p.poses || '').split('\n').forEach(line => {
        line = line.trim();
        if (!line) return;
        const f = line.split('|');
        const o = POSES[f[0]];
        if (!o || f.length < 3) return;
        if (f[1]) o.name[c] = f[1].trim();
        if (f[2]) o.steps[c] = f[2].split(';').map(x => x.trim());
      });
      Object.values(POSES).forEach(o => {
        const s = sides[o.side.en];
        if (s) o.side[c] = s;
      });
      const areas = (p.ui && p.ui.areas) || {};
      Object.entries(ROUTINES).forEach(([k, r]) => {
        if (r.auto) {
          const m = k.match(/^mix-([a-z]+)-(\d+)$/);
          if (m && areas[m[1]] && p.mix) r.name[c] = areas[m[1]] + ' ' + p.mix + ' ' + m[2];
        } else if (p.routines && p.routines[k]) r.name[c] = p.routines[k];
        if (r.care && p.care && p.care.notes && p.care.notes[k]) {
          r.note = r.note || {};
          r.note[c] = p.care.notes[k] + ' ' + (p.care.gen || '');
        }
      });
    });
  };
})();
