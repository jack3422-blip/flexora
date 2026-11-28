/* Parses window.BANK blocks (see bank.js) into exercises, figure aliases and auto routines. */
(function () {
  const AREAS = { en: { neck: 'Neck', shoulders: 'Shoulders', back: 'Back', hips: 'Hips', hamstrings: 'Hamstrings', hands: 'Hands', legs: 'Legs & Feet', full: 'Full Body' },
                  he: { neck: 'צוואר', shoulders: 'כתפיים', back: 'גב', hips: 'ירכיים', hamstrings: 'מסטרינג', hands: 'ידיים', legs: 'רגליים', full: 'כל הגוף' } };
  const P = window.EXTRA_POSES = window.EXTRA_POSES || {};
  const ALIAS = window.FIG_ALIAS = window.FIG_ALIAS || {};
  const R = window.EXTRA_ROUTINES = window.EXTRA_ROUTINES || {};
  const byArea = {};
  (window.BANK || []).forEach(block => {
    let area = null;
    block.split('\n').forEach(line => {
      line = line.trim();
      if (!line || line.startsWith('//')) return;
      if (line[0] === '#') { area = line.slice(1).trim(); return; }
      const f = line.split('|');
      if (f.length < 10 || !area) { console.warn('bank: bad line', line.slice(0, 40)); return; }
      const [key, emoji, time, sEn, sHe, nEn, nHe, stEn, stHe, fig] = f.map(x => x.trim());
      if (P[key]) { console.warn('bank: duplicate', key); return; }
      P[key] = { emoji, name: { en: nEn, he: nHe }, side: { en: sEn, he: sHe }, time: +time || 30, area,
        steps: { en: stEn.split(';').map(x => x.trim()), he: stHe.split(';').map(x => x.trim()) } };
      ALIAS[key] = fig;
      (byArea[area] = byArea[area] || []).push(key);
    });
  });
  // auto routines: 6 exercises each, per area (shown in the library only)
  const diffs = ['beginner', 'intermediate', 'advanced'];
  Object.entries(byArea).forEach(([area, keys]) => {
    for (let i = 0; i < keys.length; i += 6) {
      const chunk = keys.slice(i, i + 6); if (chunk.length < 4) continue;
      const n = i / 6 + 1;
      R['mix-' + area + '-' + n] = { name: { en: (AREAS.en[area] || area) + ' Mix ' + n, he: (AREAS.he[area] || area) + ' מיקס ' + n },
        area, difficulty: diffs[(n - 1) % 3], duration: Math.max(3, Math.round(chunk.reduce((s, k) => s + P[k].time, 0) / 60)), poses: chunk, auto: true };
    }
  });
})();
