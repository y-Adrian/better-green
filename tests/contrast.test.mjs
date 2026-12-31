// Contrast and registry invariants for the Bean Green theme plugin.
// Run with: node --test tests/
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const source = fs.readFileSync(new URL('../client.js', import.meta.url), 'utf8');
let definition;
globalThis.window = { __ModuleLoader__: { load(value) { definition = value; } } };
globalThis.__BEAN_GREEN_TEST__ = true;
(0, eval)(source);
const reactStub = new Proxy({}, { get: () => () => null });
definition.factory(() => reactStub);
const I = globalThis.__BEAN_GREEN_INTERNALS__;
assert.ok(I, 'test internals should be exposed');

function parse(value) {
  if (typeof value !== 'string') return null;
  const hex = /^#([0-9a-f]{6})$/i.exec(value);
  if (hex) {
    const n = parseInt(hex[1], 16);
    return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255, a: 1 };
  }
  const rgba = /^rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)$/.exec(value);
  if (rgba) return { r: +rgba[1], g: +rgba[2], b: +rgba[3], a: rgba[4] === undefined ? 1 : +rgba[4] };
  return null;
}

function composite(fg, bg) {
  if (fg.a >= 1) return fg;
  return {
    r: fg.r * fg.a + bg.r * (1 - fg.a),
    g: fg.g * fg.a + bg.g * (1 - fg.a),
    b: fg.b * fg.a + bg.b * (1 - fg.a),
    a: 1,
  };
}

function contrast(fg, bg) {
  const front = composite(fg, bg);
  const l1 = I.relativeLuminance(front.r, front.g, front.b);
  const l2 = I.relativeLuminance(bg.r, bg.g, bg.b);
  const [hi, lo] = l1 > l2 ? [l1, l2] : [l2, l1];
  return (hi + 0.05) / (lo + 0.05);
}

const TEXT_PAIRS = [
  ['--dsw-alias-label-primary', '--dsw-alias-bg-base'],
  ['--dsw-alias-label-primary', '--dsw-alias-bg-layer-2'],
  ['--dsw-alias-label-primary', '--dsw-specific-sidebar-fill'],
  ['--dsw-alias-label-secondary', '--dsw-alias-bg-base'],
  ['--dsw-alias-label-secondary', '--dsw-alias-bg-layer-2'],
  ['--dsw-alias-label-tertiary', '--dsw-alias-bg-base'],
  ['--dsw-alias-label-tertiary', '--dsw-alias-bg-layer-2'],
  ['--dsw-alias-label-caption', '--dsw-alias-bg-base'],
  ['--dsw-alias-label-caption', '--dsw-alias-bg-layer-2'],
  ['--dsw-alias-label-document-preview', '--dsw-alias-bg-base'],
  ['--dsw-alias-link', '--dsw-alias-bg-base'],
  ['--dsw-alias-link', '--dsw-alias-bg-layer-2'],
  ['--dsw-alias-state-success-primary', '--dsw-alias-bg-base'],
  ['--dsw-alias-state-error-primary', '--dsw-alias-bg-base'],
  ['--dsw-alias-state-warn-label', '--dsw-alias-bg-base'],
  ['--dsw-alias-label-primary-foreground', '--dsw-alias-button-primary-fill'],
  ['--dsw-alias-label-primary-foreground', '--dsw-alias-button-primary-hover'],
  ['--dsw-alias-label-on-color', '--dsw-alias-button-info-fill'],
  ['--dsw-alias-hovercard-label-primary', '--dsw-alias-hovercard-bg'],
  ['--dsw-alias-hovercard-label-secondary', '--dsw-alias-hovercard-bg'],
  ['--dsw-alias-hovercard-label-tertiary', '--dsw-alias-hovercard-bg'],
  ['--dsw-alias-tooltip-label', '--dsw-alias-tooltip-bg'],
  ['--dsw-alias-toast-label', '--dsw-alias-toast-bg'],
  ['--dsw-alias-toast-action', '--dsw-alias-toast-bg'],
];

const CUSTOM_ACCENTS = ['#3A6E8F', '#8A5A2B', '#7A4F73', '#2F7D74', '#9A3B3B', '#4B5FA8'];

test('every style, depth, accent and scheme keeps WCAG AA (4.5:1) on text pairs', () => {
  const failures = [];
  const matrix = [];
  for (const style of I.STYLES) {
    for (const [depth] of I.DEPTH_PRESETS) {
      for (const border of I.BORDER_PRESETS) {
        for (const accent of I.ACCENTS) {
          let palette;
          try {
            palette = I.buildPalette({ style: style.id, depth, borders: border[0], accent: accent.id });
          } catch (error) {
            failures.push(`build failed for ${style.id}/${depth}/${accent.id}: ${error.message}`);
            continue;
          }
          for (const scheme of I.SCHEMES) {
            for (const [fgName, bgName] of TEXT_PAIRS) {
              const fg = parse(palette[fgName][scheme]);
              const bg = parse(palette[bgName][scheme]);
              if (!fg || !bg) continue;
              const ratio = contrast(fg, bg);
              const key = `${style.id}/${depth}/${border[0]}/${accent.id}/${scheme}`;
              matrix.push({ key, fgName, bgName, ratio });
              if (ratio < 4.5) {
                failures.push(`${key} ${fgName} on ${bgName} = ${ratio.toFixed(2)} (${palette[fgName][scheme]} on ${palette[bgName][scheme]})`);
              }
            }
          }
        }
      }
    }
  }
  for (const style of I.STYLES) {
    for (const color of CUSTOM_ACCENTS) {
      const palette = I.buildPalette({ style: style.id, depth: 'normal', borders: 'normal', accent: 'custom', accentColor: color });
      for (const scheme of I.SCHEMES) {
        for (const [fgName, bgName] of TEXT_PAIRS) {
          const fg = parse(palette[fgName][scheme]);
          const bg = parse(palette[bgName][scheme]);
          if (!fg || !bg) continue;
          const ratio = contrast(fg, bg);
          if (ratio < 4.5) {
            failures.push(`${style.id}/custom(${color})/${scheme} ${fgName} on ${bgName} = ${ratio.toFixed(2)}`);
          }
        }
      }
    }
  }
  assert.equal(failures.length, 0, `\n${failures.slice(0, 40).join('\n')}`);
  console.log(`checked ${matrix.length} style token pairs; minimum ${Math.min(...matrix.map((entry) => entry.ratio)).toFixed(2)}:1`);
});

test('base bean palette meets AA on primary text and surfaces', () => {
  const palette = I.buildPalette({ ...I.DEFAULTS });
  for (const scheme of I.SCHEMES) {
    for (const [fgName, bgName] of TEXT_PAIRS) {
      const fg = parse(palette[fgName][scheme]);
      const bg = parse(palette[bgName][scheme]);
      if (!fg || !bg) continue;
      assert.ok(contrast(fg, bg) >= 4.5, `${scheme} ${fgName} on ${bgName}`);
    }
  }
  const light = I.TOKENS['--dsw-alias-bg-base'][0];
  const dark = I.TOKENS['--dsw-alias-bg-base'][1];
  assert.equal(light, '#ECF3E4');
  assert.equal(dark, '#10150E');
});

test('syntax presets meet AA on the code block surface for every style and depth', () => {
  const failures = [];
  for (const syntaxId of ['garden', 'vivid', 'mono']) {
    for (const style of I.STYLES) {
      for (const [depth] of I.DEPTH_PRESETS) {
        const palette = I.buildPalette({ style: style.id, depth, borders: 'normal', accent: 'default' });
        for (const scheme of I.SCHEMES) {
          const bg = parse(palette['--dsw-alias-markdown-code-block'][scheme]);
          const colors = I.SYNTAX[syntaxId][scheme];
          colors.forEach((value, index) => {
            const ratio = contrast(parse(value), bg);
            if (ratio < 4.5) failures.push(`${syntaxId}/${style.id}/${depth}/${scheme} token#${index} ${value} = ${ratio.toFixed(2)}`);
          });
        }
      }
    }
  }
  assert.equal(failures.length, 0, `\n${failures.join('\n')}`);
});

test('all 10 themes can be registered with complete flat token maps', () => {
  const ids = new Set();
  for (const style of I.STYLES) {
    for (const scheme of I.SCHEMES) {
      const id = I.themeId(style.id, scheme);
      assert.equal(ids.has(id), false);
      ids.add(id);
      const tokens = I.buildThemeTokens(style.id, scheme);
      assert.deepEqual(Object.keys(tokens).sort(), Object.keys(I.TOKENS).sort());
      for (const [name, value] of Object.entries(tokens)) {
        assert.equal(typeof value, 'string', name);
        assert.ok(value.length > 0, name);
      }
      assert.deepEqual(I.parseThemeId(id), { style: style.id, scheme });
    }
  }
  assert.equal(ids.size, 10);
  assert.ok(Object.keys(I.TOKENS).length >= 160);
});

test('style variants preserve luminance (contrast invariants hold by construction)', () => {
  const base = I.buildPalette({ ...I.DEFAULTS });
  for (const style of I.STYLES) {
    const palette = I.buildPalette({ ...I.DEFAULTS, style: style.id });
    for (const name of ['--dsw-alias-label-primary', '--dsw-alias-brand-primary', '--dsw-alias-link', '--dsw-alias-bg-base']) {
      for (const scheme of I.SCHEMES) {
        const a = parse(base[name][scheme]);
        const b = parse(palette[name][scheme]);
        const la = I.relativeLuminance(a.r, a.g, a.b);
        const lb = I.relativeLuminance(b.r, b.g, b.b);
        const tolerance = name === '--dsw-alias-bg-base' ? 0.04 : 0.02;
        assert.ok(Math.abs(la - lb) < tolerance, `${style.id} ${name} ${scheme} luminance drift ${Math.abs(la - lb)}`);
      }
    }
  }
});

test('zh and en dictionaries have identical keys', () => {
  const zh = Object.keys(I.DICTIONARIES.zh).sort();
  const en = Object.keys(I.DICTIONARIES.en).sort();
  assert.deepEqual(zh, en);
  for (const id of I.STYLES.map((style) => style.id)) {
    for (const key of [`style_${id}`, `styleSub_${id}`]) {
      assert.ok(I.DICTIONARIES.zh[key], key);
      assert.ok(I.DICTIONARIES.en[key], key);
    }
  }
  for (const key of ['mode_auto', 'mode_light', 'mode_dark', 'depth_soft', 'depth_normal', 'depth_deep', 'border_soft', 'border_normal', 'border_strong', ...I.ACCENTS.map((accent) => `accent_${accent.id}`), ...I.SYNTAX_IDS.map((id) => `syntax_${id}`)]) {
    assert.ok(I.DICTIONARIES.zh[key], key);
    assert.ok(I.DICTIONARIES.en[key], key);
  }
  // Every literal t('key') used in the client must exist in both dictionaries.
  const used = new Set([...source.matchAll(/\bt\('([a-zA-Z0-9_]+)'\)/g)].map((match) => match[1]));
  for (const key of used) {
    assert.ok(I.DICTIONARIES.zh[key], `missing zh key ${key}`);
    assert.ok(I.DICTIONARIES.en[key], `missing en key ${key}`);
  }
});
