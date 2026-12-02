// ── Collapsible sections on the Hardball page ─────────────────────
// Each section's heading is a button that shows or hides its body. Which
// sections are collapsed is remembered on this device. Jumping to a
// section (menu link or #hash, including old Explorer anchors like
// #hx-payroll) opens it first.
const KEY = 'fb_hb_collapsed';

function load() {
  try { return new Set(JSON.parse(localStorage.getItem(KEY) ?? '[]')); } catch { return new Set(); }
}
function save(set) {
  try { localStorage.setItem(KEY, JSON.stringify([...set])); } catch { /* storage blocked */ }
}

export function initSections() {
  const sections = [...document.querySelectorAll('.hb-sec')];
  const collapsed = load();
  const allBtn = document.getElementById('hbToggleAll');

  const set = (sec, open, remember = true) => {
    const btn = sec.querySelector('.hb-sec-btn');
    const body = sec.querySelector('.hb-sec-body');
    btn.setAttribute('aria-expanded', String(open));
    body.hidden = !open;
    sec.classList.toggle('hb-sec--closed', !open);
    if (remember) {
      if (open) collapsed.delete(sec.id); else collapsed.add(sec.id);
      save(collapsed);
    }
    if (allBtn) allBtn.textContent = sections.every(s => !s.classList.contains('hb-sec--closed')) ? 'Collapse all' : 'Expand all';
  };

  sections.forEach(sec => {
    set(sec, !collapsed.has(sec.id), false);
    sec.querySelector('.hb-sec-btn').addEventListener('click', () => set(sec, sec.classList.contains('hb-sec--closed')));
  });

  allBtn?.addEventListener('click', () => {
    const open = sections.some(s => s.classList.contains('hb-sec--closed'));
    sections.forEach(s => set(s, open));
  });

  // Open the section holding a target before scrolling to it
  const reveal = hash => {
    if (!hash || hash.length < 2) return;
    const el = document.getElementById(decodeURIComponent(hash.slice(1)));
    const sec = el?.closest('.hb-sec');
    if (!sec) return;
    if (sec.classList.contains('hb-sec--closed')) set(sec, true);
    requestAnimationFrame(() => el.scrollIntoView({ block: 'start' }));
  };
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const hash = a.getAttribute('href');
    const target = document.getElementById(hash.slice(1));
    if (!target?.closest('.hb-sec')) return;
    e.preventDefault();
    history.replaceState(null, '', hash);
    reveal(hash);
  });
  addEventListener('hashchange', () => reveal(location.hash));
  return { reveal };
}
