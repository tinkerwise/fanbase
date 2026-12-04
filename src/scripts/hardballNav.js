// ── Hardball chapters, rail and read marks (Dec 2026 redesign) ────
// Replaces hardballSections.js. Chapters fold (Current Status starts
// open), the left rail and the phone chips jump to a chapter and show
// which one you're in, and each part of a chapter gets a tick once it's
// been opened: an issue, a question, a chart, a step. The rail shows
// "3/9" while a chapter is partly read and a check once every part is;
// the chapter title shows the check alone. Read marks stay on this
// device ("Clear read marks" resets them).
//
// A part is any [data-tick] in a chapter, plus any [data-unit][data-unit-auto]
// (counted as read when its chapter opens). Parts are marked by opening a
// details[data-unit], or by an `hb:read` event whose detail is the part id.
const READ_KEY = 'fb_hb_read';
// Old section anchors → chapters
const OLD = { sides: 'issues', voices: 'issues', costs: 'stakes', how: 'basics', view: 'take', 'hx-view': 'take', 'hx-career': 'basics' };

function load() {
  try { return new Set(JSON.parse(localStorage.getItem(READ_KEY) ?? '[]')); } catch { return new Set(); }
}
function save(set) {
  try { localStorage.setItem(READ_KEY, JSON.stringify([...set])); } catch { /* storage blocked */ }
}

export function initNav() {
  const chapters = [...document.querySelectorAll('.hbs-ch')];
  const done = load();

  const unitsOf = ch => [...new Set([
    ...[...ch.querySelectorAll('[data-tick]')].map(s => s.dataset.tick),
    ...[...ch.querySelectorAll('[data-unit][data-unit-auto]')].map(s => s.dataset.unit),
  ])];

  const paint = () => {
    document.querySelectorAll('[data-tick]').forEach(s => s.classList.toggle('on', done.has(s.dataset.tick)));
    chapters.forEach(ch => {
      const units = unitsOf(ch);
      const n = units.filter(u => done.has(u)).length;
      const all = units.length > 0 && n === units.length;
      document.querySelectorAll(`[data-prog="${ch.id}"]`).forEach(s => {
        s.textContent = all ? '✓' : n && units.length > 1 ? `${n}/${units.length}` : '';
        s.classList.toggle('done', all);
        s.setAttribute('aria-label', all ? 'all read' : `${n} of ${units.length} read`);
      });
      document.querySelectorAll(`[data-hp="${ch.id}"]`).forEach(s => { s.textContent = all ? '✓' : ''; });
      document.querySelectorAll(`[data-chk="${ch.id}"]`).forEach(s => s.classList.toggle('on', all));
    });
  };
  const mark = unit => {
    if (!unit || done.has(unit)) { paint(); return; }
    done.add(unit);
    save(done);
    paint();
  };

  const setOpen = (ch, open) => {
    ch.querySelector('.hbs-ch-btn').setAttribute('aria-expanded', String(open));
    ch.querySelector('.hbs-ch-body').hidden = !open;
    if (open) ch.querySelectorAll('[data-unit][data-unit-auto]').forEach(el => mark(el.dataset.unit));
  };
  chapters.forEach(ch => {
    ch.querySelector('.hbs-ch-btn').addEventListener('click', () => setOpen(ch, ch.querySelector('.hbs-ch-btn').getAttribute('aria-expanded') !== 'true'));
  });
  document.getElementById('hbExpandAll')?.addEventListener('click', () => chapters.forEach(ch => setOpen(ch, true)));
  document.getElementById('hbCollapseAll')?.addEventListener('click', () => chapters.forEach(ch => setOpen(ch, false)));
  document.getElementById('hbClearRead')?.addEventListener('click', () => { done.clear(); save(done); paint(); });

  document.addEventListener('toggle', e => {
    const d = e.target;
    if (d.matches?.('details[data-unit]') && d.open) mark(d.dataset.unit);
  }, true);
  document.addEventListener('hb:read', e => mark(e.detail));

  // Open whatever holds a target (a chapter, an issue, a sub-part) and scroll to it
  const reveal = hash => {
    if (!hash || hash.length < 2) return;
    let id = decodeURIComponent(hash.slice(1));
    id = OLD[id] ?? id;
    const el = document.getElementById(id);
    const ch = el?.closest('.hbs-ch');
    if (!ch) return;
    setOpen(ch, true);
    if (el.classList.contains('hbs-issue')) {
      el.hidden = false;
      el.querySelector('.hbs-issue-btn')?.setAttribute('aria-expanded', 'true');
      const body = el.querySelector('.hbs-issue-b');
      if (body) body.hidden = false;
      mark(el.dataset.unit);
    }
    el.closest('details')?.setAttribute('open', '');
    requestAnimationFrame(() => el.scrollIntoView({ block: 'start' }));
  };
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const hash = a.getAttribute('href');
    const id = OLD[hash.slice(1)] ?? hash.slice(1);
    if (!document.getElementById(id)?.closest('.hbs-ch')) return;
    e.preventDefault();
    history.replaceState(null, '', `#${id}`);
    reveal(`#${id}`);
  });
  addEventListener('hashchange', () => reveal(location.hash));

  // Which chapter you're in: highlighted in the rail and the chips
  if ('IntersectionObserver' in window) {
    const spy = new IntersectionObserver(entries => {
      entries.filter(en => en.isIntersecting).forEach(en => {
        document.querySelectorAll('[data-ch]').forEach(a => a.classList.toggle('on', a.dataset.ch === en.target.id));
      });
    }, { rootMargin: '-30% 0px -60% 0px' });
    chapters.forEach(ch => spy.observe(ch));
  }

  chapters.filter(ch => ch.querySelector('.hbs-ch-btn').getAttribute('aria-expanded') === 'true').forEach(ch => setOpen(ch, true));
  paint();
  return { reveal, mark };
}
