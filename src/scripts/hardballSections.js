// ── Collapsible sections on the Hardball page ─────────────────────
// A thin wrapper over collapsibleSections.js with Hardball's class prefix
// and storage key. Old Explorer anchors like #hx-payroll still open the
// section that holds them.
import { initCollapsible } from './collapsibleSections.js';

export function initSections() {
  return initCollapsible({ key: 'fb_hb_collapsed', prefix: 'hb', toggleId: 'hbToggleAll' });
}
