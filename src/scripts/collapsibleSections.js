// ── Collapsible page sections ─────────────────────────────────────
// Shared by Hardball, Front Office, League Front Offices and History.
// Each section's heading is a button that shows or hides its body; which
// sections are collapsed is remembered on this device under `key`.
// Jumping to anything inside a section (a menu link or a #hash) opens that
// section first.
//
// Markup, with `prefix` (default 'cs'):
//   <section class="{p}-sec" id="x">
//     <h2 class="{p}-sec-title"><button class="{p}-sec-btn" aria-expanded="true">…</button></h2>
//     <div class="{p}-sec-body">…</div>
//   </section>
// plus an optional "Collapse all" button (`toggleId`).
// `defaults` lists section ids that start collapsed until the reader opens them.

function load(key, defaults) {
  try {
    const raw = localStorage.getItem(key);
    if (raw !== null) return new Set(JSON.parse(raw));
  } catch { /* storage blocked or bad JSON */ }
  return new Set(defaults);
}
function save(key, set) {
  try { localStorage.setItem(key, JSON.stringify([...set])); } catch { /* storage blocked */ }
}

export function initCollapsible({ key, prefix = 'cs', toggleId, defaults = [] }) {
  const sections = [...document.querySelectorAll(`.${prefix}-sec`)];
  const collapsed = load(key, defaults);
  const allBtn = toggleId ? document.getElementById(toggleId) : null;
  const closedCls = `${prefix}-sec--closed`;

  const set = (sec, open, remember = true) => {
    const btn = sec.querySelector(`.${prefix}-sec-btn`);
    const body = sec.querySelector(`.${prefix}-sec-body`);
    if (!btn || !body) return;
    btn.setAttribute('aria-expanded', String(open));
    body.hidden = !open;
    sec.classList.toggle(closedCls, !open);
    if (remember) {
      if (open) collapsed.delete(sec.id); else collapsed.add(sec.id);
      save(key, collapsed);
    }
    if (allBtn) allBtn.textContent = sections.every(s => !s.classList.contains(closedCls)) ? 'Collapse all' : 'Expand all';
  };

  sections.forEach(sec => {
    set(sec, !collapsed.has(sec.id), false);
    sec.querySelector(`.${prefix}-sec-btn`)?.addEventListener('click', () => set(sec, sec.classList.contains(closedCls)));
  });

  allBtn?.addEventListener('click', () => {
    const open = sections.some(s => s.classList.contains(closedCls));
    sections.forEach(s => set(s, open));
  });

  // Open the section holding a target before scrolling to it
  const reveal = hash => {
    if (!hash || hash.length < 2) return;
    const el = document.getElementById(decodeURIComponent(hash.slice(1)));
    const sec = el?.closest(`.${prefix}-sec`);
    if (!sec) return;
    if (sec.classList.contains(closedCls)) set(sec, true);
    requestAnimationFrame(() => el.scrollIntoView({ block: 'start' }));
  };
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const hash = a.getAttribute('href');
    const target = hash.length > 1 && document.getElementById(hash.slice(1));
    if (!target?.closest(`.${prefix}-sec`)) return;
    e.preventDefault();
    history.replaceState(null, '', hash);
    reveal(hash);
  });
  addEventListener('hashchange', () => reveal(location.hash));
  return { reveal };
}
