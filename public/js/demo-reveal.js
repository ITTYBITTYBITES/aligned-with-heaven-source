/* First-visit theatrical welcome for the public demo.
 * This is presentation-only, not access control. The form values are never
 * read for authentication, transmitted, or stored; only the dismissed state
 * is saved in localStorage so the reveal runs once per browser.
 */
(() => {
  'use strict';

  const storageKey = 'awh-demo-reveal-v1';
  let hasSeenReveal = false;

  try {
    hasSeenReveal = window.localStorage.getItem(storageKey) === 'opened';
  } catch (_) {
    // Storage can be unavailable in private/restricted browsing; the reveal
    // still works for this page view, but will be shown again on the next visit.
  }

  if (!hasSeenReveal) {
    document.documentElement.classList.add('demo-gate-pending');
  }

  document.addEventListener('DOMContentLoaded', () => {
    const gate = document.getElementById('demo-reveal');
    const siteContent = document.getElementById('demo-site-content');
    if (!gate || !siteContent) return;

    if (hasSeenReveal) {
      gate.hidden = true;
      return;
    }

    const form = document.getElementById('demo-reveal-form');
    const username = document.getElementById('demo-preview-username');
    const password = document.getElementById('demo-preview-password');
    const feedback = document.getElementById('demo-reveal-feedback');
    const submit = form && form.querySelector('button[type="submit"]');

    if (!form || !username || !password || !feedback || !submit) {
      // Fail open: never leave the actual demo covered if the gate markup is incomplete.
      gate.hidden = true;
      document.documentElement.classList.remove('demo-gate-pending');
      return;
    }

    gate.setAttribute('aria-hidden', 'false');
    siteContent.setAttribute('inert', '');
    siteContent.setAttribute('aria-hidden', 'true');
    document.body.classList.add('demo-gated');

    const focusable = [username, password, submit];
    gate.addEventListener('keydown', (event) => {
      if (event.key !== 'Tab') return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });

    window.requestAnimationFrame(() => username.focus({ preventScroll: true }));

    let opening = false;
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (opening) return;

      if (!username.value.trim()) {
        feedback.textContent = 'Please enter a username to continue.';
        username.focus();
        return;
      }
      if (!password.value.trim()) {
        feedback.textContent = 'Please enter a password to continue.';
        password.focus();
        return;
      }

      opening = true;
      feedback.textContent = 'The curtains are opening. Welcome.';
      try {
        window.localStorage.setItem(storageKey, 'opened');
      } catch (_) {
        // Keep the reveal usable even when browser storage is blocked.
      }

      gate.classList.add('is-opening');
      const delay = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 60 : 1750;
      window.setTimeout(() => {
        gate.hidden = true;
        gate.setAttribute('aria-hidden', 'true');
        document.documentElement.classList.remove('demo-gate-pending');
        siteContent.removeAttribute('inert');
        siteContent.removeAttribute('aria-hidden');
        document.body.classList.remove('demo-gated');

        const firstHeading = siteContent.querySelector('main h1');
        if (firstHeading) {
          firstHeading.setAttribute('tabindex', '-1');
          firstHeading.focus({ preventScroll: true });
        }
      }, delay);
    });
  });
})();
