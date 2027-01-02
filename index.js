/**
 * Bean Green theme bundle, Host half.
 *
 * The palette itself lives in the Client half and is applied through the
 * theme service. The Host half's job is the pre-paint bootstrap: before any
 * client bundle runs, the Web GUI paints one built-in canvas color, which
 * would flash white (or near-black) on every reload for a bean-green user.
 * This plugin appends a tiny style + body script to every web index that read
 * the same localStorage preference the Client half uses and paint the bean
 * background instead. The Client half clears that paint once the real theme
 * is active.
 */

/** Light / dark canvas color per style: must match client.js buildPalette(). */
export const BOOT_BACKGROUNDS = {
  bean: ['#EEF7E7', '#0F1914'],
  celadon: ['#EEF8F4', '#14191F'],
  slate: ['#EDF1F6', '#16131A'],
  tea: ['#F7F8F3', '#171D17'],
  mist: ['#F3F6F4', '#161819'],
};

export const PREFS_STORAGE_KEY = 'bean-green-theme:prefs';
export const LEGACY_STORAGE_KEY = 'bean-green-theme:customization';

/** CSS that keeps the pre-paint background authoritative until the client clears it. */
export function bootStyle() {
  return 'html[data-bgp-boot] body{background-color:var(--bgp-boot-bg) !important}';
}

/** Body script that resolves the stored preference and paints the canvas early. */
export function bootScript() {
  return `(() => {
  try {
    const read = (key) => {
      try { return JSON.parse(localStorage.getItem(key) || 'null'); } catch { return null; }
    };
    const stored = read(${JSON.stringify(PREFS_STORAGE_KEY)});
    let prefs;
    if (stored && typeof stored === 'object') {
      prefs = stored;
    } else {
      const legacy = read(${JSON.stringify(LEGACY_STORAGE_KEY)});
      prefs = legacy && typeof legacy === 'object'
        ? { style: legacy.style, mode: 'auto', active: true }
        : { style: 'bean', mode: 'auto', active: true };
    }
    if (prefs.active === false) return;
    const backgrounds = ${JSON.stringify(BOOT_BACKGROUNDS)};
    const style = Object.prototype.hasOwnProperty.call(backgrounds, prefs.style) ? prefs.style : 'bean';
    const dark = prefs.mode === 'dark' || (prefs.mode !== 'light'
      && typeof matchMedia !== 'undefined'
      && matchMedia('(prefers-color-scheme: dark)').matches);
    const color = backgrounds[style][dark ? 1 : 0];
    const root = document.documentElement;
    root.setAttribute('data-bgp-boot', '');
    root.style.setProperty('--bgp-boot-bg', color);
    document.body.style.backgroundColor = color;
    document.body.style.setProperty('--dsh-boot-bg', color);
    document.body.toggleAttribute('data-ds-dark-theme', dark);
    const clear = () => {
      root.removeAttribute('data-bgp-boot');
      root.style.removeProperty('--bgp-boot-bg');
      document.body.style.removeProperty('background-color');
      document.body.style.removeProperty('--dsh-boot-bg');
    };
    document.addEventListener('dsh:theme-ready', clear, { once: true });
    setTimeout(() => { if (root.hasAttribute('data-bgp-boot')) clear(); }, 4000);
  } catch {
    // Pre-paint is best-effort; a restricted page still gets the real theme from the client.
  }
})()`;
}

/** Index-injection rows in execution order: head style, then body script. */
export function bootInjections() {
  return [
    { kind: 'style', text: bootStyle() },
    { kind: 'script', placement: 'body', text: bootScript() },
  ];
}

export function apply(ctx) {
  ctx.on('webserver/index-inject', (table) => {
    table.push(...bootInjections());
  });
}
