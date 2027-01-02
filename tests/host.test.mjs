// Host-half tests: pre-paint bootstrap script and index injection rows.
import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { apply, bootInjections, bootScript, bootStyle, BOOT_BACKGROUNDS } from '../index.js';

function runBoot({ stored = null, legacy = null, systemDark = false } = {}) {
  const rootProps = new Map();
  const bodyProps = new Map();
  const rootAttrs = new Map();
  const bodyAttrs = new Map();
  const data = new Map();
  if (stored !== null) data.set('bean-green-theme:prefs', JSON.stringify(stored));
  if (legacy !== null) data.set('bean-green-theme:customization', JSON.stringify(legacy));
  const timers = [];
  const document = {
    documentElement: {
      style: {
        setProperty(name, value) { rootProps.set(name, String(value)); },
        removeProperty(name) { rootProps.delete(name); },
      },
      setAttribute(name, value) { rootAttrs.set(name, String(value)); },
      removeAttribute(name) { rootAttrs.delete(name); },
      hasAttribute(name) { return rootAttrs.has(name); },
    },
    body: {
      style: {
        backgroundColor: '',
        setProperty(name, value) { bodyProps.set(name, String(value)); },
        removeProperty(name) {
          if (name === 'backgroundColor') this.backgroundColor = '';
          bodyProps.delete(name);
        },
        get backgroundColor() { return bodyProps.get('background-color') ?? ''; },
        set backgroundColor(value) { bodyProps.set('background-color', String(value)); },
      },
      toggleAttribute(name, force) {
        if (force) bodyAttrs.set(name, '');
        else bodyAttrs.delete(name);
      },
      hasAttribute(name) { return bodyAttrs.has(name); },
    },
    addEventListener() {},
  };
  const context = vm.createContext({
    document,
    localStorage: {
      getItem(key) { return data.has(key) ? data.get(key) : null; },
      setItem(key, value) { data.set(key, String(value)); },
    },
    matchMedia() { return { matches: systemDark }; },
    setTimeout(fn, ms) { timers.push({ fn, ms }); return timers.length; },
  });
  vm.runInContext(bootScript(), context);
  return {
    rootProps, bodyProps, rootAttrs, bodyAttrs,
    timers,
    get color() { return bodyProps.get('background-color') ?? ''; },
    get bootBg() { return bodyProps.get('--dsh-boot-bg') ?? ''; },
  };
}

test('bootInjections returns a head style followed by a body script in order', () => {
  const rows = bootInjections();
  assert.equal(rows.length, 2);
  assert.equal(rows[0].kind, 'style');
  assert.equal(rows[0].text, bootStyle());
  assert.match(rows[0].text, /data-bgp-boot/);
  assert.equal(rows[1].kind, 'script');
  assert.equal(rows[1].placement, 'body');
  assert.equal(rows[1].text, bootScript());
  assert.match(rows[1].text, /bean-green-theme:prefs/);
  assert.match(rows[1].text, /bean-green-theme:customization/);
});

test('apply appends the two bootstrap rows to every web index injection table', () => {
  const handlers = [];
  const ctx = { on(event, handler) { if (event === 'webserver/index-inject') handlers.push(handler); } };
  apply(ctx);
  assert.equal(handlers.length, 1);
  const table = [{ kind: 'global', name: 'x', value: 1 }];
  handlers[0](table);
  assert.equal(table.length, 3);
  assert.equal(table[1].kind, 'style');
  assert.equal(table[2].kind, 'script');
  assert.equal(table[2].placement, 'body');
});

test('default install paints bean light before plugins run and removes the paint later', () => {
  const boot = runBoot();
  assert.equal(boot.color, '#EEFBF4');
  assert.equal(boot.bootBg, '#EEFBF4');
  assert.equal(boot.rootAttrs.has('data-bgp-boot'), true);
  assert.equal(boot.rootProps.get('--bgp-boot-bg'), '#EEFBF4');
  assert.equal(boot.bodyAttrs.has('data-ds-dark-theme'), false);
  assert.equal(boot.timers.length, 1);
  assert.equal(boot.timers[0].ms, 4000);
  boot.timers[0].fn();
  assert.equal(boot.rootAttrs.has('data-bgp-boot'), false);
  assert.equal(boot.rootProps.has('--bgp-boot-bg'), false);
  assert.equal(boot.bodyProps.has('background-color'), false);
  assert.equal(boot.bodyProps.has('--dsh-boot-bg'), false);
});

test('stored style, mode and active flag are respected', () => {
  const slate = runBoot({ stored: { style: 'slate', mode: 'dark', active: true } });
  assert.equal(slate.color, '#171728');
  assert.equal(slate.bodyAttrs.has('data-ds-dark-theme'), true);

  const off = runBoot({ stored: { style: 'tea', mode: 'dark', active: false } });
  assert.equal(off.color, '');
  assert.equal(off.rootAttrs.has('data-bgp-boot'), false);
  assert.equal(off.timers.length, 0);

  const mist = runBoot({ stored: { style: 'mist', mode: 'light', active: true }, systemDark: true });
  assert.equal(mist.color, '#F7F9F8');
  assert.equal(mist.bodyAttrs.has('data-ds-dark-theme'), false);

  const invalid = runBoot({ stored: { style: 'nope', mode: 'dark', active: true } });
  assert.equal(invalid.color, '#0C1E1C');
});

test('auto mode follows prefers-color-scheme and legacy preferences remain supported', () => {
  const autoLight = runBoot({ stored: { style: 'tea', mode: 'auto', active: true }, systemDark: false });
  assert.equal(autoLight.color, '#FBFBF8');
  const autoDark = runBoot({ stored: { style: 'tea', mode: 'auto', active: true }, systemDark: true });
  assert.equal(autoDark.color, '#1B2116');
  assert.equal(autoDark.bodyAttrs.has('data-ds-dark-theme'), true);

  const legacy = runBoot({ legacy: { style: 'celadon' } });
  assert.equal(legacy.color, '#F3FBF8');
  const legacyDark = runBoot({ legacy: { style: 'bean' }, systemDark: true });
  assert.equal(legacyDark.color, '#0C1E1C');
});

test('BOOT_BACKGROUNDS matches the client palette backgrounds for all five styles', () => {
  const colors = Object.values(BOOT_BACKGROUNDS);
  assert.equal(colors.length, 5);
  for (const [light, dark] of colors) {
    assert.match(light, /^#[0-9A-F]{6}$/);
    assert.match(dark, /^#[0-9A-F]{6}$/);
  }
  assert.deepEqual(BOOT_BACKGROUNDS.bean, ['#EEFBF4', '#0C1E1C']);
});
