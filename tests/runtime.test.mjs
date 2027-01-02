// Runtime lifecycle tests for the Bean Green theme plugin (mock DSH services).
// Run with: node --test tests/
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const source = fs.readFileSync(new URL('../client.js', import.meta.url), 'utf8');
let definition;
globalThis.window = {
  __ModuleLoader__: { load(value) { definition = value; } },
  addEventListener() {},
  removeEventListener() {},
};
globalThis.__BEAN_GREEN_TEST__ = true;
(0, eval)(source);
const reactStub = new Proxy({}, { get: () => () => null });
const loadPlugin = () => definition.factory(() => reactStub);
const internals = () => globalThis.__BEAN_GREEN_INTERNALS__;

function createStorage() {
  const data = new Map();
  return {
    data,
    getItem(key) { return data.has(key) ? data.get(key) : null; },
    setItem(key, value) { data.set(key, String(value)); },
    removeItem(key) { data.delete(key); },
    clear() { data.clear(); },
  };
}

function createDom() {
  const rootAttrs = new Map();
  const rootProps = new Map();
  const bodyAttrs = new Map();
  const bodyProps = new Map();
  const elements = new Map();
  const root = {
    style: {
      setProperty(name, value) { rootProps.set(name, String(value)); },
      removeProperty(name) { rootProps.delete(name); },
      getPropertyValue(name) { return rootProps.get(name) ?? ''; },
    },
    setAttribute(name, value) { rootAttrs.set(name, String(value)); },
    removeAttribute(name) { rootAttrs.delete(name); },
    hasAttribute(name) { return rootAttrs.has(name); },
    getAttribute(name) { return rootAttrs.get(name) ?? null; },
  };
  const body = {
    style: {
      setProperty(name, value) { bodyProps.set(name, String(value)); },
      removeProperty(name) { bodyProps.delete(name); },
      getPropertyValue(name) { return bodyProps.get(name) ?? ''; },
    },
    toggleAttribute(name, force) {
      if (force) bodyAttrs.set(name, '');
      else bodyAttrs.delete(name);
    },
    hasAttribute(name) { return bodyAttrs.has(name); },
  };
  const document = {
    documentElement: root,
    body,
    head: { appendChild(element) { elements.set(element.id, element); } },
    getElementById(id) { return elements.get(id) ?? null; },
    createElement(tag) {
      const element = {
        tag,
        id: '',
        textContent: '',
        style: {},
        remove() { elements.delete(this.id); },
      };
      return element;
    },
  };
  return { document, root, body, elements, rootAttrs, rootProps, bodyAttrs, bodyProps };
}

function createMq(initial = false) {
  const listeners = new Set();
  return {
    matches: initial,
    addEventListener(type, handler) { if (type === 'change') listeners.add(handler); },
    removeEventListener(type, handler) { if (type === 'change') listeners.delete(handler); },
    set(value) {
      this.matches = value;
      for (const handler of [...listeners]) handler({ matches: value });
    },
  };
}

function createThemeService() {
  const themes = new Map();
  const overrides = new Map();
  const handlers = new Set();
  const fontSizes = { text: 17, code: 11, terminal: 14 };
  let durable = 'system';
  let snapshot = { preference: 'system', fontSizes: { ...fontSizes }, active: null };
  const resolvedBuiltIn = () => ({ id: durable === 'system' ? 'light' : durable, colorScheme: durable === 'dark' ? 'dark' : 'light' });
  const emit = () => {
    for (const handler of [...handlers]) handler({ ...snapshot, fontSizes: { ...snapshot.fontSizes } });
  };
  const service = {
    themes, overrides, fontSizes,
    setThemeCalls: [],
    getTheme() { return { ...snapshot, fontSizes: { ...snapshot.fontSizes } }; },
    setTheme(id) {
      service.setThemeCalls.push(id);
      if (id === 'light' || id === 'dark' || id === 'system') {
        durable = id;
        snapshot = { ...snapshot, preference: id, active: resolvedBuiltIn() };
      } else if (themes.has(id)) {
        const theme = themes.get(id);
        snapshot = { ...snapshot, preference: id, active: { id, colorScheme: theme.colorScheme, tokens: { ...theme.tokens } } };
      } else {
        throw new Error(`unknown theme: ${id}`);
      }
      emit();
      return snapshot.preference;
    },
    register(theme) {
      if (!theme || typeof theme.id !== 'string' || theme.id === '' || theme.id === 'system') throw new Error('invalid theme id');
      if (themes.has(theme.id)) throw new Error(`duplicate theme id: ${theme.id}`);
      if (theme.colorScheme !== 'light' && theme.colorScheme !== 'dark') throw new Error('invalid color scheme');
      if (!theme.tokens || typeof theme.tokens !== 'object' || Array.isArray(theme.tokens)) throw new Error('invalid tokens');
      themes.set(theme.id, theme);
      return () => { themes.delete(theme.id); };
    },
    overrideTokens(sourceName, tokens) {
      const layer = JSON.parse(JSON.stringify(tokens));
      overrides.set(sourceName, layer);
      snapshot = { ...snapshot };
      emit();
      return () => { if (overrides.get(sourceName) === layer) overrides.delete(sourceName); emit(); };
    },
    setFontSize(role, value) {
      fontSizes[role] = value;
      const current = snapshot.preference;
      if (!['light', 'dark', 'system'].includes(current)) {
        // The real runtime adopts host-backed settings: third-party ids reset to the durable built-in.
        snapshot = { ...snapshot, preference: durable, fontSizes: { ...fontSizes }, active: resolvedBuiltIn() };
      } else {
        snapshot = { ...snapshot, fontSizes: { ...fontSizes } };
      }
      emit();
      return snapshot.preference;
    },
    on(event, handler) {
      if (event !== 'theme/change') return () => {};
      handlers.add(handler);
      return () => handlers.delete(handler);
    },
  };
  return service;
}

function createHarness({ preference = 'system', dark = false, stored = null, legacy = null } = {}) {
  const storage = createStorage();
  if (stored !== null) storage.setItem('bean-green-theme:prefs', JSON.stringify(stored));
  if (legacy !== null) storage.setItem('bean-green-theme:customization', JSON.stringify(legacy));
  const dom = createDom();
  const mq = createMq(dark);
  const windowListeners = new Map();
  const windowStub = {
    __ModuleLoader__: globalThis.window.__ModuleLoader__,
    matchMedia: () => mq,
    addEventListener(type, handler) {
      if (!windowListeners.has(type)) windowListeners.set(type, new Set());
      windowListeners.get(type).add(handler);
    },
    removeEventListener(type, handler) { windowListeners.get(type)?.delete(handler); },
    dispatchStorage(key) {
      for (const handler of [...(windowListeners.get('storage') ?? [])]) handler({ key });
    },
  };
  globalThis.localStorage = storage;
  globalThis.document = dom.document;
  globalThis.window = windowStub;
  const service = createThemeService();
  const disposers = [];
  const registrations = [];
  let registeredDicts = null;
  const ctx = {
    effect(fn) {
      const dispose = fn();
      if (typeof dispose === 'function') disposers.push(dispose);
      return dispose;
    },
    on(event, handler) {
      if (event === 'theme/change') return service.on(event, handler);
      return () => {};
    },
    locale: {
      bind() { return (key) => key; },
      register(ns, dicts) { registeredDicts = dicts; return () => { registeredDicts = null; }; },
    },
    slots: {
      inject(name, fn) { return fn(); },
      register(options, component) { registrations.push({ ...options, component }); return () => {}; },
    },
    theme: service,
  };
  const plugin = loadPlugin();
  plugin.apply(ctx);
  return {
    storage, dom, mq, service, ctx, registrations,
    get dicts() { return registeredDicts; },
    dispose() { for (const dispose of disposers.reverse()) { try { dispose(); } catch { /* ignore */ } } disposers.length = 0; },
  };
}

const OVERLAY = '@local/bean-green-theme';

test('apply registers 10 themes, a settings section and icon, then restores the default bean light theme', () => {
  const h = createHarness();
  const I = internals();
  assert.equal(h.service.themes.size, 10);
  assert.deepEqual([...h.service.themes.keys()].sort(), [
    'bean-green.bean.dark', 'bean-green.bean.light',
    'bean-green.celadon.dark', 'bean-green.celadon.light',
    'bean-green.mist.dark', 'bean-green.mist.light',
    'bean-green.slate.dark', 'bean-green.slate.light',
    'bean-green.tea.dark', 'bean-green.tea.light',
  ]);
  assert.equal(h.service.getTheme().preference, 'bean-green.bean.light');
  assert.equal(h.service.themes.get('bean-green.bean.light').tokens['--dsw-alias-bg-base'], '#EEFBF4');
  assert.equal(h.service.themes.get('bean-green.bean.dark').tokens['--dsw-alias-bg-base'], '#0C1E1C');
  assert.ok(h.service.overrides.has(OVERLAY));
  assert.equal(h.service.overrides.get(OVERLAY)['--dsw-alias-bg-base'].dark, '#0C1E1C');
  const sections = h.registrations.filter((r) => r.name === 'settings.section');
  assert.equal(sections.length, 1);
  assert.equal(sections[0].id, 'bean-green');
  assert.equal(sections[0].order, 90);
  assert.equal(typeof sections[0].component, 'function');
  assert.equal(h.registrations.filter((r) => r.name === 'settings.section.icon').length, 1);
  assert.ok(h.dicts.zh.nav && h.dicts.en.nav);
  assert.equal(h.dom.rootAttrs.get('data-bean-green-active'), '1');
  assert.equal(h.dom.rootAttrs.has('data-bgp-boot'), false);
  h.dispose();
  assert.equal(h.service.themes.size, 0);
  assert.equal(h.service.overrides.size, 0);
});

test('switching style and mode re-registers nothing, retargets the theme id and replaces one overlay layer', () => {
  const h = createHarness();
  const I = internals();
  h.service.setThemeCalls.length = 0;
  I.applyPrefs({ style: 'slate' });
  assert.equal(h.service.getTheme().preference, 'bean-green.slate.light');
  assert.equal(h.service.overrides.size, 1);
  assert.equal(h.service.overrides.get(OVERLAY)['--dsw-alias-bg-base'].light, '#F2F5F9');
  assert.ok(h.storage.data.get('bean-green-theme:prefs'));
  assert.equal(JSON.parse(h.storage.data.get('bean-green-theme:prefs')).style, 'slate');

  I.applyPrefs({ mode: 'dark' });
  assert.equal(h.service.getTheme().preference, 'bean-green.slate.dark');
  assert.equal(h.service.themes.get('bean-green.slate.dark').tokens['--dsw-alias-bg-base'], '#171728');
  assert.equal(h.service.overrides.size, 1);

  I.applyPrefs({ mode: 'auto' });
  assert.equal(h.service.getTheme().preference, 'bean-green.slate.light');
  h.mq.set(true);
  assert.equal(h.service.getTheme().preference, 'bean-green.slate.dark');
  h.mq.set(false);
  assert.equal(h.service.getTheme().preference, 'bean-green.slate.light');
  assert.equal(h.service.overrides.size, 1);
  h.dispose();
});

test('depth, border and accent changes update the overlay in place without changing the theme id', () => {
  const h = createHarness();
  const I = internals();
  const before = JSON.stringify(h.service.overrides.get(OVERLAY));
  const prefBefore = h.service.getTheme().preference;
  const publish = h.service.overrides.size;
  I.applyPrefs({ depth: 'deep' });
  const deep = JSON.stringify(h.service.overrides.get(OVERLAY));
  assert.notEqual(deep, before);
  assert.equal(h.service.getTheme().preference, prefBefore);
  assert.equal(h.service.overrides.size, publish);

  I.applyPrefs({ borders: 'strong' });
  const strong = JSON.stringify(h.service.overrides.get(OVERLAY));
  assert.notEqual(strong, deep);
  I.applyPrefs({ accent: 'iris' });
  assert.notEqual(JSON.stringify(h.service.overrides.get(OVERLAY)), strong);
  I.applyPrefs({ accent: 'custom', accentColor: '#3A6E8F' });
  assert.equal(h.service.getTheme().preference, prefBefore);
  assert.equal(h.service.overrides.size, 1);
  h.dispose();
});

test('choosing a built-in appearance deactivates the plugin and persists that choice; activating restores it', () => {
  const h = createHarness();
  const I = internals();
  // Outside the startup grace window a built-in switch is a deliberate user choice.
  I.state.graceUntil = 0;
  h.service.setTheme('dark');
  let prefs = JSON.parse(h.storage.data.get('bean-green-theme:prefs'));
  assert.equal(prefs.active, false);
  assert.equal(h.service.overrides.size, 0);
  assert.equal(h.service.getTheme().preference, 'dark');

  // Changing a style while inactive must not steal the active built-in appearance.
  I.applyPrefs({ style: 'tea' });
  assert.equal(h.service.getTheme().preference, 'dark');
  assert.equal(h.service.overrides.size, 0);

  I.applyPrefs({}, { activate: true });
  assert.equal(h.service.getTheme().preference, 'bean-green.tea.light');
  assert.equal(h.service.overrides.size, 1);
  assert.equal(JSON.parse(h.storage.data.get('bean-green-theme:prefs')).active, true);
  h.dispose();
});

test('deactivateTheme returns to the last built-in preference and clears overlay and syntax flag', () => {
  const h = createHarness({ preference: 'system' });
  const I = internals();
  I.applyPrefs({ syntax: 'garden' });
  assert.equal(h.dom.rootAttrs.get('data-bean-green-active'), '1');
  assert.ok(String(h.dom.elements.get('bean-green-theme-syntax')?.textContent).includes('--shiki-token-'));
  I.deactivateTheme();
  assert.equal(h.service.getTheme().preference, 'system');
  assert.equal(h.service.overrides.size, 0);
  assert.equal(h.dom.rootAttrs.has('data-bean-green-active'), false);
  assert.equal(h.dom.elements.get('bean-green-theme-syntax').textContent, '');
  h.dispose();
});

test('a code font size change is preserved even though the runtime resets the third-party preference', async () => {
  const h = createHarness();
  const I = internals();
  assert.equal(h.service.getTheme().preference, 'bean-green.bean.light');
  I.setCodeFontSize(16);
  assert.equal(h.service.fontSizes.code, 16);
  await Promise.resolve();
  await Promise.resolve();
  assert.equal(h.service.getTheme().fontSizes.code, 16);
  assert.equal(h.service.getTheme().preference, 'bean-green.bean.light');
  assert.equal(h.service.overrides.size, 1);
  assert.equal(I.setCodeFontSize(99), undefined);
  assert.equal(h.service.fontSizes.code, 16);
  h.dispose();
});

test('another third-party theme wins; our plugin yields and can reclaim on activation', () => {
  const h = createHarness();
  const I = internals();
  h.service.register({ id: 'other.dark', colorScheme: 'dark', tokens: { '--dsw-alias-bg-base': '#000000' } });
  h.service.setTheme('other.dark');
  assert.equal(h.service.getTheme().preference, 'other.dark');
  assert.equal(h.service.overrides.size, 0);
  assert.equal(I.state.active, false);
  I.applyPrefs({}, { activate: true });
  assert.equal(h.service.getTheme().preference, 'bean-green.bean.light');
  assert.equal(h.service.overrides.size, 1);
  h.dispose();
});

test('storage events from another window apply preference changes live', () => {
  const h = createHarness();
  const I = internals();
  I.applyPrefs({});
  const next = { ...JSON.parse(h.storage.data.get('bean-green-theme:prefs')), style: 'celadon', mode: 'dark', depth: 'deep' };
  h.storage.setItem('bean-green-theme:prefs', JSON.stringify(next));
  h.dom.root.removeAttribute('data-bgp-boot');
  h.dom.body.style.removeProperty('background-color');
  globalThis.window.dispatchStorage('bean-green-theme:prefs');
  assert.equal(h.service.getTheme().preference, 'bean-green.celadon.dark');
  assert.equal(I.state.prefs.style, 'celadon');
  assert.equal(h.service.overrides.get(OVERLAY)['--dsw-alias-bg-base'].dark, I.buildPalette(next)['--dsw-alias-bg-base'].dark);

  const off = { ...next, active: false };
  h.storage.setItem('bean-green-theme:prefs', JSON.stringify(off));
  globalThis.window.dispatchStorage('bean-green-theme:prefs');
  assert.equal(h.service.getTheme().preference, 'system');
  assert.equal(h.service.overrides.size, 0);
  h.dispose();
});

test('export and import round-trip, reject invalid payloads and reset restores defaults', async () => {
  const h = createHarness();
  const I = internals();
  I.applyPrefs({ style: 'mist', depth: 'soft', borders: 'strong', accent: 'lake', syntax: 'vivid', mode: 'light' });
  I.setCodeFontSize(13);
  await Promise.resolve();
  const exported = I.exportPayload();
  assert.equal(exported.schema, 'bean-green-theme/prefs');
  assert.equal(exported.version, 1);
  assert.equal(exported.style, 'mist');
  assert.equal(exported.syntax, 'vivid');
  assert.equal(exported.codeFontSize, 13);

  assert.throws(() => I.importConfig(null));
  assert.throws(() => I.importConfig('nope'));
  assert.throws(() => I.importConfig([]));
  assert.equal(I.state.prefs.style, 'mist');

  I.importConfig({ ...exported, style: 'tea', mode: 'dark', syntax: 'mono', codeFontSize: 12 });
  await Promise.resolve();
  assert.equal(h.service.getTheme().preference, 'bean-green.tea.dark');
  assert.equal(h.service.fontSizes.code, 12);
  assert.equal(I.state.prefs.style, 'tea');
  assert.equal(I.state.prefs.syntax, 'mono');
  assert.equal(h.service.overrides.size, 1);

  I.resetDefaults();
  await Promise.resolve();
  await Promise.resolve();
  assert.equal(I.state.prefs.style, 'bean');
  assert.equal(I.state.prefs.mode, 'auto');
  assert.equal(I.state.prefs.depth, 'normal');
  assert.equal(I.state.prefs.borders, 'normal');
  assert.equal(I.state.prefs.accent, 'default');
  assert.equal(I.state.prefs.syntax, I.DEFAULTS.syntax);
  assert.equal(h.service.fontSizes.code, 11);
  assert.equal(h.service.getTheme().preference, 'bean-green.bean.light');
  h.dispose();
});
