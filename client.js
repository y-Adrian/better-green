window.__ModuleLoader__.load({
  id: '@local/bean-green-theme',
  factory(require) {
    const React = require('react');

    // Bean-paste green: a low-saturation green leaf wash with warm neutral ink.
    // Each entry is [light, dark]; the base palette below is deliberately tuned
    // for contrast, then every style / depth / border / accent variant derives
    // from it without losing luminance.
    const TOKENS = {
      // Surfaces
      '--dsw-alias-bg-base': ['#EEF7E7', '#0F1914'],
      '--dsw-alias-bg-layer-1': ['#FCFEFB', '#16241C'],
      '--dsw-alias-bg-layer-2': ['#E3F1D8', '#1C2D23'],
      '--dsw-alias-bg-layer-3': ['#D6EAC7', '#24382B'],
      '--dsw-alias-bg-overlay': ['#C8E0B7', '#2D4536'],
      '--dsw-alias-bg-module-platform': ['#DEEED0', '#1A2A20'],
      '--dsw-alias-bg-multi-select': ['#D9EBCB', '#1F3126'],
      '--dsw-alias-bg-document-preview': ['#F7FBF2', '#131F18'],
      '--dsw-alias-bg-document-selection': ['rgba(44, 127, 78, 0.18)', 'rgba(127, 219, 168, 0.24)'],
      '--dsw-alias-bg-skeleton': ['rgba(38, 112, 72, 0.09)', 'rgba(200, 240, 212, 0.09)'],
      '--dsw-alias-bg-mask-1': ['rgba(19, 42, 28, 0.22)', 'rgba(2, 8, 5, 0.48)'],
      '--dsw-alias-bg-mask-2': ['rgba(19, 42, 28, 0.12)', 'rgba(2, 8, 5, 0.22)'],
      '--dsw-alias-bg-mask-3': ['rgba(19, 42, 28, 0.48)', 'rgba(2, 8, 5, 0.50)'],
      '--dsw-alias-bg-mask-drop': ['rgba(238, 247, 231, 0.80)', 'rgba(15, 25, 20, 0.72)'],
      '--dsw-alias-bg-mask-photo': ['rgba(6, 16, 10, 0.88)', 'rgba(4, 10, 7, 0.88)'],

      // Borders
      '--dsw-alias-border-l1': ['rgba(28, 82, 52, 0.10)', 'rgba(196, 232, 208, 0.14)'],
      '--dsw-alias-border-l2': ['rgba(28, 82, 52, 0.18)', 'rgba(196, 232, 208, 0.22)'],
      '--dsw-alias-border-l2-darkmode-thin': ['rgba(28, 82, 52, 0.14)', 'rgba(196, 232, 208, 0.17)'],
      '--dsw-alias-border-l3': ['rgba(28, 82, 52, 0.28)', 'rgba(196, 232, 208, 0.30)'],
      '--dsw-alias-border-l4': ['rgba(28, 82, 52, 0.38)', 'rgba(196, 232, 208, 0.42)'],
      '--dsw-alias-border-selected': ['#2C7F4E', '#7FDBA8'],
      '--dsw-alias-border-inverted': ['#FFFFFF', 'rgba(0, 0, 0, 0.45)'],
      '--dsw-alias-border-inverted2': ['rgba(255, 255, 255, 0.55)', 'rgba(0, 0, 0, 0.60)'],

      // Brand and buttons
      '--dsw-alias-brand-primary': ['#2C7F4E', '#7FDBA8'],
      '--dsw-alias-brand-primary-invert': ['#FFFFFF', '#102418'],
      '--dsw-alias-brand-primary-new-colorprimary-new-color': ['#25864F', '#6FD3A0'],
      '--dsw-alias-brand-text': ['#174A30', '#D8F3E2'],
      '--dsw-alias-button-contrast-fill': ['#163322', '#E8F7EC'],
      '--dsw-alias-button-elevated-fill': ['#FCFEFB', '#16241C'],
      '--dsw-alias-button-floating-fill': ['#FDFFFB', '#24382B'],
      '--dsw-alias-button-floating-hover': ['#F1F8EC', '#2D4536'],
      '--dsw-alias-button-ghost-active-border': ['#A6D3B8', 'rgba(127, 219, 168, 0.45)'],
      '--dsw-alias-button-ghost-active-fill': ['rgba(44, 127, 78, 0.10)', 'rgba(127, 219, 168, 0.12)'],
      '--dsw-alias-button-ghost-active-hover': ['rgba(44, 127, 78, 0.16)', 'rgba(127, 219, 168, 0.18)'],
      '--dsw-alias-button-info-fill': ['#1F7A4C', '#1F7A4E'],
      '--dsw-alias-button-info-hover': ['#196840', '#2A8F5C'],
      '--dsw-alias-button-primary-dimmed': ['#D6EAD9', '#254434'],
      '--dsw-alias-button-primary-fill': ['#2C7F4E', '#7FDBA8'],
      '--dsw-alias-button-primary-hover': ['#236B41', '#95E6B9'],
      '--dsw-alias-button-tool-bar-fill': ['#FCFEFB', '#1A2A20'],
      '--dsw-alias-button-tool-bar-fill-invisible': ['rgba(0, 0, 0, 0)', 'rgba(0, 0, 0, 0)'],
      '--dsw-alias-button-tool-bar-hover': ['rgba(28, 82, 52, 0.09)', 'rgba(196, 232, 208, 0.10)'],

      // Cards and charts
      '--dsw-alias-card-fill': ['#FDFFFB', '#16251C'],
      '--dsw-alias-card-fill-hover': ['#F1F8EC', '#1F3327'],
      '--dsw-alias-card-tile-fill': ['rgba(255, 255, 255, 0.62)', 'rgba(255, 255, 255, 0.05)'],
      '--dsw-alias-chart-messages': ['#2C8F5C', '#63D59A'],
      '--dsw-alias-chart-system': ['#5E8E78', '#86AFA0'],
      '--dsw-alias-chart-tools': ['#9A7A1E', '#D9C27A'],

      // Diffs
      '--dsw-alias-code-diff-added': ['rgba(34, 140, 82, 0.13)', 'rgba(78, 190, 128, 0.18)'],
      '--dsw-alias-code-diff-deleted': ['rgba(190, 58, 48, 0.12)', 'rgba(220, 110, 100, 0.18)'],
      '--dsw-alias-file-diff-added-bg': ['#E4F5E9', 'rgba(78, 190, 128, 0.14)'],
      '--dsw-alias-file-diff-added-gutter': ['#EAF8EE', 'rgba(78, 190, 128, 0.20)'],
      '--dsw-alias-file-diff-added-marker': ['#1F8A52', '#7FDBA8'],
      '--dsw-alias-file-diff-deleted-bg': ['#FCE9E6', 'rgba(220, 110, 100, 0.14)'],
      '--dsw-alias-file-diff-deleted-gutter': ['#FDF0ED', 'rgba(220, 110, 100, 0.20)'],
      '--dsw-alias-file-diff-deleted-marker': ['#AB2E26', '#F08A82'],

      // Floating ink surfaces
      '--dsw-alias-hovercard-bg': ['#17362A', '#0D1B14'],
      '--dsw-alias-hovercard-label-primary': ['#F4FBF6', '#ECF8F1'],
      '--dsw-alias-hovercard-label-secondary': ['#D5E9DC', '#B8D4C3'],
      '--dsw-alias-hovercard-label-tertiary': ['#B0CDBB', '#8FB29F'],
      '--dsw-alias-hovercard-state-done': ['#9FE3BF', '#9FE0BC'],
      '--dsw-alias-hovercard-state-error': ['#F5A59D', '#F08A82'],
      '--dsw-alias-tooltip-bg': ['#17362A', '#1A3027'],
      '--dsw-alias-tooltip-key-bg': ['#2B5342', '#2A493B'],
      '--dsw-alias-tooltip-label': ['#F4FBF6', '#EAF5EE'],
      '--dsw-alias-toast-bg': ['#17362A', '#1A3027'],
      '--dsw-alias-toast-action': ['#A8EBC2', '#A9E8C2'],
      '--dsw-alias-toast-label': ['#F4FBF6', '#EAF5EE'],

      // Illustrations
      '--dsw-alias-illustration-background': ['#EEF7E7', '#0F1914'],
      '--dsw-alias-illustration-backing': ['#BFDFC8', '#24382B'],
      '--dsw-alias-illustration-detail': ['#9BC2A8', '#3F5E4D'],
      '--dsw-alias-illustration-inset': ['#DDEED0', '#16241C'],
      '--dsw-alias-illustration-shadow': ['#CDE5C0', '#0C1611'],
      '--dsw-alias-illustration-surface': ['#F5FBF1', '#1B2D22'],

      // Interaction washes
      '--dsw-alias-interactive-bg-active': ['rgba(28, 82, 52, 0.12)', 'rgba(196, 232, 208, 0.14)'],
      '--dsw-alias-interactive-bg-hover': ['rgba(28, 82, 52, 0.08)', 'rgba(196, 232, 208, 0.10)'],
      '--dsw-alias-interactive-bg-hover-accent': ['rgba(28, 82, 52, 0.16)', 'rgba(196, 232, 208, 0.18)'],
      '--dsw-alias-interactive-bg-hover-danger': ['rgba(190, 58, 48, 0.08)', 'rgba(240, 138, 130, 0.12)'],
      '--dsw-alias-interactive-bg-hover-solid': ['#F1F8EC', '#1F3327'],

      // JSON tree
      '--dsw-alias-json-tree-hover': ['rgba(28, 112, 72, 0.07)', 'rgba(196, 232, 208, 0.06)'],
      '--dsw-alias-json-tree-icon': ['#3E6B53', '#8FB8A1'],
      '--dsw-alias-json-tree-keyword': ['#157A4E', '#9CE3B8'],
      '--dsw-alias-json-tree-number': ['#176A73', '#9AD7D9'],
      '--dsw-alias-json-tree-property': ['#2E6B55', '#A8D4C2'],
      '--dsw-alias-json-tree-punctuation': ['#173A2A', '#C8E3D2'],
      '--dsw-alias-json-tree-string': ['#A8322D', '#F0A39A'],

      // Labels
      '--dsw-alias-label-caption': ['#43604C', '#96B7A3'],
      '--dsw-alias-label-deep-diving': ['#177A54', '#A8E8C3'],
      '--dsw-alias-label-deep-diving-shimmer': ['rgba(23, 122, 84, 0.45)', 'rgba(168, 232, 195, 0.45)'],
      '--dsw-alias-label-dimmed': ['#7D9684', '#6F8D7E'],
      '--dsw-alias-label-document-preview': ['#3E5D4A', '#A9C7B4'],
      '--dsw-alias-label-on-color': ['#FFFFFF', '#FFFFFF'],
      '--dsw-alias-label-primary': ['#142B1D', '#EAF7EE'],
      '--dsw-alias-label-primary-bluish': ['#123D33', '#CDEBE0'],
      '--dsw-alias-label-primary-dimmed': ['#0F2217', '#DDF0E4'],
      '--dsw-alias-label-primary-foreground': ['#FFFFFF', '#102418'],
      '--dsw-alias-label-primary-inverted': ['#FFFFFF', '#102418'],
      '--dsw-alias-label-secondary': ['#2C4C39', '#C4DCCB'],
      '--dsw-alias-label-shimmer': ['rgba(20, 43, 29, 0.30)', 'rgba(234, 247, 238, 0.30)'],
      '--dsw-alias-label-tertiary': ['#3B5C48', '#A7C5B1'],
      '--dsw-alias-link': ['#0C633E', '#7ADEA9'],

      // Markdown and menus
      '--dsw-alias-markdown-citation': ['#D3EBC6', '#1F3A2D'],
      '--dsw-alias-markdown-code-block': ['#E9F4E0', '#13221A'],
      '--dsw-alias-markdown-code-block-banner': ['#DEEFD2', '#1D2F24'],
      '--dsw-alias-markdown-code-segment-selected': ['#FFFFFF', '#24392C'],
      '--dsw-alias-markdown-code-segment-unselected': ['#DEEFD2', '#1D2F24'],
      '--dsw-alias-markdown-inline-code': ['#E4F1DA', '#1E3025'],
      '--dsw-alias-markdown-placeholder': ['#D9EBC9', '#22382B'],
      '--dsw-alias-markdown-tag': ['#E4F1DA', '#1E3025'],
      '--dsw-alias-menu-group-header-fill': ['rgba(238, 247, 231, 0.94)', 'rgba(15, 25, 20, 0.94)'],
      '--dsw-alias-menu-icon': ['#24533D', '#B8D8C5'],
      '--dsw-menu-surface-fill': ['rgba(252, 254, 251, 0.88)', 'rgba(22, 36, 28, 0.88)'],

      // Scrollbars
      '--dsw-alias-scrollbar-bg-l1': ['rgba(32, 104, 70, 0.18)', 'rgba(190, 230, 205, 0.18)'],
      '--dsw-alias-scrollbar-bg-l2': ['rgba(32, 104, 70, 0.24)', 'rgba(190, 230, 205, 0.26)'],
      '--dsw-alias-scrollbar-hover-l1': ['rgba(32, 104, 70, 0.28)', 'rgba(190, 230, 205, 0.28)'],
      '--dsw-alias-scrollbar-hover-l2': ['rgba(32, 104, 70, 0.36)', 'rgba(190, 230, 205, 0.36)'],

      // States
      '--dsw-alias-state-business-primary': ['#2C8556', '#79CFA0'],
      '--dsw-alias-state-business-tertiary': ['#E0F0E5', '#1B3326'],
      '--dsw-alias-state-done-primary': ['#17805C', '#7FDBA8'],
      '--dsw-alias-state-error-primary': ['#AB2E26', '#F08A82'],
      '--dsw-alias-state-error-secondary': ['#D46055', '#D9726B'],
      '--dsw-alias-state-idle-primary': ['#BFD5C2', '#537262'],
      '--dsw-alias-state-success-primary': ['#176B40', '#63CE97'],
      '--dsw-alias-state-success-secondary': ['#3E9E67', '#8CDBB2'],
      '--dsw-alias-state-success-tertiary': ['#DEF3E3', '#173426'],
      '--dsw-alias-state-warn-label': ['#7C5006', '#EAC27A'],
      '--dsw-alias-state-warn-primary': ['#B77A12', '#D9AA4A'],
      '--dsw-alias-state-warn-secondary': ['#C9942C', '#C9922E'],
      '--dsw-alias-state-warn-tertiary': ['#FAF1D8', '#2D2818'],
      '--dsw-alias-switch-thumb': ['#FFFFFF', '#E9F7EE'],

      // Chat specifics
      '--dsw-alias-trajectory-accent': ['#2C8F5C', '#79CFA0'],
      '--dsw-alias-turn-trigger-bg': ['#EFF7EB', '#13211A'],
      '--dsw-alias-turn-trigger-bg-hover': ['rgba(28, 82, 52, 0.10)', 'rgba(196, 232, 208, 0.12)'],
      '--dsw-specific-bubble': ['#D7EBC9', '#233C2D'],
      '--dsw-specific-bubble-highlight': ['#C5E1B3', '#2C4B38'],
      '--dsw-specific-file-upload-track': ['rgba(28, 82, 52, 0.10)', 'rgba(196, 232, 208, 0.12)'],
      '--dsw-specific-guide-hero': ['#CFE7C1', '#1E3326'],
      '--dsw-specific-input-major': ['#FDFFFB', '#1A2B21'],
      '--dsw-specific-login-input': ['#F3FAEF', '#17261E'],
      '--dsw-specific-menu': ['rgba(252, 254, 251, 0.96)', 'rgba(22, 36, 28, 0.95)'],
      '--dsw-specific-selector': ['#E1EFD5', '#1E3327'],
      '--dsw-specific-sidebar-fill': ['#DEF0D2', '#132019'],
      '--dsw-specific-sidebar-glass-collapsed-fill': ['transparent', 'rgba(255, 255, 255, 0.15)'],
      '--dsw-specific-sidebar-glass-collapsed-hover': ['rgba(28, 82, 52, 0.07)', 'rgba(255, 255, 255, 0.20)'],
      '--dsw-specific-sidebar-glass-fill': ['rgba(238, 248, 231, 0.55)', 'rgba(255, 255, 255, 0.16)'],
      '--dsw-specific-sidebar-glass-hover': ['rgba(246, 252, 242, 0.32)', 'rgba(255, 255, 255, 0.20)'],
      '--dsw-specific-sidebar-nav-item-active': ['#C6E3B6', '#1E3327'],
      '--dsw-specific-sidebar-nav-item-active-accent': ['#7ABF9A', '#345A47'],
      '--dsw-specific-sidebar-right-flash': ['#2C8F5C', '#79CFA0'],
      '--dsw-specific-sidebar-tint': ['rgba(44, 127, 78, 0.10)', 'rgba(127, 219, 168, 0.10)'],
      '--dsw-specific-sidebar-wash-bottom': ['rgba(44, 127, 78, 0.08)', 'rgba(127, 219, 168, 0.08)'],
      '--dsw-specific-sidebar-wash-bottom-clear': ['rgba(44, 127, 78, 0)', 'rgba(127, 219, 168, 0)'],
      '--dsw-specific-sidebar-wash-top': ['rgba(44, 127, 78, 0.10)', 'rgba(127, 219, 168, 0.10)'],
      '--dsw-specific-sidebar-wash-top-clear': ['rgba(44, 127, 78, 0)', 'rgba(127, 219, 168, 0)'],
      '--dsw-specific-tip': ['#DFEED3', '#223A2E'],

      // Onboarding surfaces and thinking gradients (separate stylesheets)
      '--dsw-alias-onboarding-accent': ['#2C8556', '#79CFA0'],
      '--dsw-alias-onboarding-card-fill': ['color-mix(in srgb, #FDFFFB 82%, transparent)', 'color-mix(in srgb, #16251C 85%, transparent)'],
      '--dsw-alias-onboarding-secondary-fill': ['#FDFFFB', '#1A2B21'],
      '--dsw-alias-onboarding-checkbox-border': ['rgba(28, 82, 52, 0.32)', 'rgba(170, 210, 190, 0.34)'],
      '--dsw-gradient-onboarding-violet-stops': ['#1F6B45 33.102%, #3E9E6D 50.954%, #C8EDD4 85.326%, #1F6B45', '#12352A 33.102%, #23684A 50.954%, #63D59A 85.326%, #12352A'],
      '--dsw-gradient-onboarding-blue-stops': ['#1F7A5C 18.75%, #39A07B 51.78%, #B8EBD2 86.252%, #1F7A5C', '#12352E 18.75%, #1E6B54 51.78%, #54C59A 86.252%, #12352E'],
      '--dsw-gradient-onboarding-cyan-stops': ['#176B52 21.154%, #2E9C80 50.954%, #C4EFD9 85.326%, #176B52', '#0F2E26 21.154%, #176B5C 50.954%, #4CCBAE 85.326%, #0F2E26'],
      '--dsw-linear-gradient-think': ['linear-gradient(180deg, #EEF7E7 20.19%, rgba(238, 247, 231, 0) 100%)', 'linear-gradient(180deg, #0F1914 20.19%, rgba(15, 25, 20, 0) 100%)'],
      '--dsw-linear-think-select': ['linear-gradient(180deg, #E3F1D8 20.19%, rgba(227, 241, 216, 0) 100%)', 'linear-gradient(180deg, #1C2D23 20.19%, rgba(28, 45, 35, 0) 100%)'],

      // Focus ring
      '--dsw-focus-ring-color': ['#26905E', '#7FDBA8'],
    };

    const NS = '@local/bean-green-theme';
    const SOURCE = '@local/bean-green-theme';
    const STORAGE_KEY = 'bean-green-theme:prefs';
    const LEGACY_KEY = 'bean-green-theme:customization';
    const THEME_PREFIX = 'bean-green.';
    const SYNTAX_STYLE_ID = 'bean-green-theme-syntax';
    const BUILT_IN_PREFERENCES = new Set(['light', 'dark', 'system']);

    const STYLES = [
      { id: 'bean', hue: 0, saturation: 1, surface: 0, border: 1 },
      { id: 'celadon', hue: 62, saturation: 0.86, surface: 0.008, border: 0.95 },
      { id: 'slate', hue: 118, saturation: 0.64, surface: -0.012, border: 1.12 },
      { id: 'tea', hue: -30, saturation: 0.46, surface: 0.016, border: 0.82 },
      { id: 'mist', hue: 40, saturation: 0.22, surface: 0.004, border: 0.92 },
    ];

    const MODES = ['auto', 'light', 'dark'];
    const SCHEMES = ['light', 'dark'];

    const DEPTH_PRESETS = [
      ['soft', { light: ['#FFFFFF', 0.34], dark: ['#FFFFFF', 0.05] }],
      ['normal', { light: null, dark: null }],
      ['deep', { light: ['#1E2B17', 0.10], dark: ['#000000', 0.09] }],
    ];

    const BORDER_PRESETS = [
      ['soft', 0.62],
      ['normal', 1],
      ['strong', 1.45],
    ];

    const ACCENTS = [
      { id: 'default', hueShift: 0, satScale: 1 },
      { id: 'moss', hueShift: -18, satScale: 1.05 },
      { id: 'jade', hueShift: 48, satScale: 0.95 },
      { id: 'lake', hueShift: 115, satScale: 0.95 },
      { id: 'iris', hueShift: 175, satScale: 0.9 },
      { id: 'ochre', hueShift: -78, satScale: 1.0 },
      { id: 'berry', hueShift: -130, satScale: 1.05 },
    ];

    const SYNTAX_IDS = ['classic', 'garden', 'vivid', 'mono'];

    // Shiki token order: constant, string, comment, keyword, parameter,
    // function, string-expression, punctuation, link.
    const SYNTAX = {
      garden: {
        light: ['#1A56A8', '#126839', '#2E6050', '#A8225E', '#8F440A', '#6036AC', '#106534', '#214A3A', '#0E619C'],
        dark: ['#7CC4FA', '#7BE8A4', '#9BC9B2', '#F6A0C6', '#FFB77E', '#C9B0FF', '#8CEFB0', '#C7E3D4', '#86D2FA'],
      },
      vivid: {
        light: ['#1552A8', '#146B33', '#4E5947', '#A81F5B', '#973700', '#5A2AA8', '#0F6B30', '#2B3830', '#1258A8'],
        dark: ['#6CB6FF', '#7DEB98', '#9FB09A', '#FF8FB8', '#FFAF6B', '#C49CFF', '#8AF0A0', '#D2E0CC', '#7CC4FF'],
      },
      mono: {
        light: ['#2E4A42', '#3A5540', '#505A4D', '#35403A', '#44523E', '#2C4C3E', '#3A5540', '#374438', '#2C4C3E'],
        dark: ['#A9BCB2', '#B4CDB8', '#8A9B90', '#C6D7CC', '#B8C9B0', '#A9CBB8', '#B4CDB8', '#C5D3C7', '#A9CBB8'],
      },
    };

    const HOST_SHIKI = {
      light: ['#1c7ed6', '#2f9e44', '#868e96', '#d6336c', '#e8590c', '#6741d9', '#2b8a3e', '#495057', '#1971c2'],
      dark: ['#4dabf7', '#69db7c', '#adb5bd', '#faa2c1', '#ffa94d', '#b197fc', '#8ce99a', '#ced4da', '#74c0fc'],
    };
    const SHIKI_VARS = ['constant', 'string', 'comment', 'keyword', 'parameter', 'function', 'string-expression', 'punctuation', 'link'];

    const DEFAULTS = {
      style: 'bean',
      mode: 'auto',
      depth: 'normal',
      borders: 'normal',
      accent: 'default',
      accentColor: '#2C7F4E',
      syntax: 'garden',
      active: true,
    };

    // Tokens whose hue carries the accent: brand, links, primary actions, focus.
    const ACCENT_TOKENS = new Set([
      '--dsw-alias-brand-primary',
      '--dsw-alias-brand-text',
      '--dsw-alias-brand-primary-new-colorprimary-new-color',
      '--dsw-alias-border-selected',
      '--dsw-alias-button-ghost-active-border',
      '--dsw-alias-button-ghost-active-fill',
      '--dsw-alias-button-ghost-active-hover',
      '--dsw-alias-button-info-fill',
      '--dsw-alias-button-info-hover',
      '--dsw-alias-button-primary-fill',
      '--dsw-alias-button-primary-hover',
      '--dsw-alias-chart-messages',
      '--dsw-alias-interactive-bg-hover-accent',
      '--dsw-alias-link',
      '--dsw-alias-onboarding-accent',
      '--dsw-alias-state-business-primary',
      '--dsw-alias-toast-action',
      '--dsw-alias-trajectory-accent',
      '--dsw-focus-ring-color',
      '--dsw-specific-sidebar-nav-item-active-accent',
      '--dsw-specific-sidebar-right-flash',
      '--dsw-specific-sidebar-tint',
      '--dsw-specific-sidebar-wash-bottom',
      '--dsw-specific-sidebar-wash-bottom-clear',
      '--dsw-specific-sidebar-wash-top',
      '--dsw-specific-sidebar-wash-top-clear',
    ]);

    // Greenish canvas surfaces that shift together with the depth preset.
    const DEPTH_TOKENS = new Set([
      '--dsw-alias-bg-base',
      '--dsw-alias-bg-layer-2',
      '--dsw-alias-bg-layer-3',
      '--dsw-alias-bg-overlay',
      '--dsw-alias-bg-module-platform',
      '--dsw-alias-bg-document-preview',
      '--dsw-alias-illustration-background',
      '--dsw-alias-illustration-inset',
      '--dsw-alias-illustration-shadow',
      '--dsw-alias-illustration-surface',
      '--dsw-alias-markdown-citation',
      '--dsw-alias-markdown-code-block',
      '--dsw-alias-markdown-code-block-banner',
      '--dsw-alias-markdown-code-segment-unselected',
      '--dsw-alias-markdown-inline-code',
      '--dsw-alias-markdown-placeholder',
      '--dsw-alias-markdown-tag',
      '--dsw-specific-bubble',
      '--dsw-specific-guide-hero',
      '--dsw-specific-selector',
      '--dsw-specific-sidebar-fill',
      '--dsw-specific-sidebar-nav-item-active',
      '--dsw-specific-tip',
    ]);

    const BORDER_TOKENS = new Set([
      '--dsw-alias-border-l1',
      '--dsw-alias-border-l2',
      '--dsw-alias-border-l2-darkmode-thin',
      '--dsw-alias-border-l3',
      '--dsw-alias-border-l4',
      '--dsw-alias-onboarding-checkbox-border',
    ]);

    // Extra tinted surfaces that follow the style family but not the depth mix.
    const SURFACE_EXTRA = [
      '--dsw-alias-bg-layer-1',
      '--dsw-alias-bg-multi-select',
      '--dsw-alias-bg-skeleton',
      '--dsw-alias-bg-document-selection',
      '--dsw-alias-card-fill-hover',
      '--dsw-alias-interactive-bg-hover-solid',
      '--dsw-alias-turn-trigger-bg',
      '--dsw-alias-turn-trigger-bg-hover',
      '--dsw-alias-menu-group-header-fill',
      '--dsw-menu-surface-fill',
      '--dsw-specific-bubble-highlight',
      '--dsw-specific-input-major',
      '--dsw-specific-login-input',
      '--dsw-specific-menu',
      '--dsw-specific-selector',
      '--dsw-specific-sidebar-nav-item-active',
      '--dsw-specific-tip',
      '--dsw-specific-sidebar-glass-fill',
      '--dsw-specific-sidebar-glass-hover',
      '--dsw-specific-sidebar-glass-collapsed-fill',
      '--dsw-specific-sidebar-glass-collapsed-hover',
      '--dsw-alias-switch-thumb',
    ];

    // Text tints follow the style hue so copy never looks foreign to the
    // surfaces; their lightness stays untouched to protect contrast.
    const TEXT_TOKENS = new Set([
      '--dsw-alias-label-primary',
      '--dsw-alias-label-secondary',
      '--dsw-alias-label-tertiary',
      '--dsw-alias-label-caption',
      '--dsw-alias-label-dimmed',
      '--dsw-alias-label-document-preview',
      '--dsw-alias-label-primary-dimmed',
      '--dsw-alias-label-primary-foreground',
      '--dsw-alias-label-primary-inverted',
      '--dsw-alias-hovercard-label-primary',
      '--dsw-alias-hovercard-label-secondary',
      '--dsw-alias-hovercard-label-tertiary',
    ]);

    const SURFACE_TOKENS = new Set([...DEPTH_TOKENS, ...SURFACE_EXTRA]);

    const STYLE_TOKENS = new Set([
      ...ACCENT_TOKENS,
      ...SURFACE_TOKENS,
      ...BORDER_TOKENS,
      ...TEXT_TOKENS,
    ]);

    // ---------------------------------------------------------------------
    // Colour maths
    // ---------------------------------------------------------------------

    function parseColor(value) {
      const hex = /^#([0-9a-f]{6})$/i.exec(value);
      if (hex !== null) {
        const number = parseInt(hex[1], 16);
        return { r: (number >> 16) & 255, g: (number >> 8) & 255, b: number & 255, a: 1 };
      }
      const rgba = /^rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)$/.exec(value);
      if (rgba !== null) {
        return {
          r: Number(rgba[1]),
          g: Number(rgba[2]),
          b: Number(rgba[3]),
          a: rgba[4] === undefined ? 1 : Number(rgba[4]),
        };
      }
      return null;
    }

    function toHex(channels) {
      return '#' + channels
        .map((channel) => Math.max(0, Math.min(255, Math.round(channel))).toString(16).padStart(2, '0'))
        .join('')
        .toUpperCase();
    }

    function rgbToHsl(color) {
      const red = color.r / 255;
      const green = color.g / 255;
      const blue = color.b / 255;
      const max = Math.max(red, green, blue);
      const min = Math.min(red, green, blue);
      const lightness = (max + min) / 2;
      if (max === min) return { h: 0, s: 0, l: lightness };
      const delta = max - min;
      const saturation = lightness > 0.5 ? delta / (2 - max - min) : delta / (max + min);
      let hue;
      if (max === red) hue = ((green - blue) / delta + 6) % 6;
      else if (max === green) hue = (blue - red) / delta + 2;
      else hue = (red - green) / delta + 4;
      return { h: hue * 60, s: saturation, l: lightness };
    }

    function hslToRgb(hue, saturation, lightness) {
      const chroma = (1 - Math.abs(2 * lightness - 1)) * saturation;
      const sector = ((((hue % 360) + 360) % 360) / 60);
      const second = chroma * (1 - Math.abs((sector % 2) - 1));
      let channels;
      if (sector < 1) channels = [chroma, second, 0];
      else if (sector < 2) channels = [second, chroma, 0];
      else if (sector < 3) channels = [0, chroma, second];
      else if (sector < 4) channels = [0, second, chroma];
      else if (sector < 5) channels = [second, 0, chroma];
      else channels = [chroma, 0, second];
      const match = lightness - chroma / 2;
      return [channels[0] + match, channels[1] + match, channels[2] + match].map((value) => value * 255);
    }

    function relativeLuminance(r, g, b) {
      const linear = (value) => {
        const v = value / 255;
        return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
      };
      return 0.2126 * linear(r) + 0.7152 * linear(g) + 0.0722 * linear(b);
    }

    function formatColor(channels, alpha) {
      if (alpha < 1) {
        return 'rgba(' + channels.map((channel) => Math.round(Math.max(0, Math.min(255, channel)))).join(', ') + ', ' + alpha + ')';
      }
      return toHex(channels);
    }

    // Rotate a chromatic colour while preserving its WCAG relative luminance,
    // so every derived style / accent keeps the contrast ratio of the base.
    function rotateHue(value, degrees, saturationScale, lightnessDelta = 0) {
      if (degrees === 0 && saturationScale === 1 && lightnessDelta === 0) return value;
      const color = parseColor(value);
      if (color === null) return value;
      const { h, s, l } = rgbToHsl(color);
      if (s < 0.06 || l <= 0.002 || l >= 0.998) return value;
      const hue = (((h + degrees) % 360) + 360) % 360;
      const saturation = Math.max(0, Math.min(1, s * saturationScale));
      const target = relativeLuminance(color.r, color.g, color.b);
      const lumAt = (lightness) => {
        const [r, g, b] = hslToRgb(hue, saturation, lightness);
        return relativeLuminance(r, g, b);
      };
      let light;
      if (lumAt(1) < target || lumAt(0) > target) {
        light = l;
      } else {
        let low = 0;
        let high = 1;
        for (let i = 0; i < 22; i += 1) {
          const middle = (low + high) / 2;
          if (lumAt(middle) < target) low = middle;
          else high = middle;
        }
        light = (low + high) / 2;
      }
      light = Math.max(0, Math.min(1, light + lightnessDelta));
      return formatColor(hslToRgb(hue, saturation, light), color.a);
    }

    function mixColor(value, target, amount) {
      if (amount <= 0) return value;
      const color = parseColor(value);
      const base = parseColor(target);
      if (color === null || base === null) return value;
      const mixed = [color.r, color.g, color.b].map((channel, index) => channel + ([base.r, base.g, base.b][index] - channel) * amount);
      if (color.a < 1) {
        return 'rgba(' + mixed.map((channel) => Math.round(channel)).join(', ') + ', ' + color.a + ')';
      }
      return toHex(mixed);
    }

    function scaleAlpha(value, factor) {
      if (factor === 1) return value;
      const rgba = /^rgba\((\d+), (\d+), (\d+), ([\d.]+)\)$/.exec(value);
      if (rgba === null) return value;
      const alpha = Math.max(0, Math.min(1, Number(rgba[4]) * factor));
      return 'rgba(' + rgba[1] + ', ' + rgba[2] + ', ' + rgba[3] + ', ' + Number(alpha.toFixed(3)) + ')';
    }

    function byId(presets, id, fallback) {
      return presets.find(([key]) => key === id) ?? fallback;
    }

    function resolveAccent(prefs, style) {
      if (prefs.accent === 'custom') {
        const target = parseColor(prefs.accentColor);
        const base = parseColor('#2C7F4E');
        if (target === null) return { hueShift: 0, satScale: 1 };
        const baseHsl = rgbToHsl(base);
        const targetHsl = rgbToHsl(target);
        let shift = (targetHsl.h - (baseHsl.h + style.hue)) % 360;
        if (shift > 180) shift -= 360;
        if (shift < -180) shift += 360;
        const satScale = baseHsl.s > 0.02 ? Math.max(0.22, Math.min(1.9, targetHsl.s / baseHsl.s)) : 1;
        return { hueShift: shift, satScale };
      }
      return ACCENTS.find((accent) => accent.id === prefs.accent) ?? ACCENTS[0];
    }

    // Returns { token: { light, dark } } for the theme service override layer.
    function buildPalette(prefs) {
      const style = STYLES.find((item) => item.id === prefs?.style) ?? STYLES[0];
      const depth = byId(DEPTH_PRESETS, prefs?.depth, DEPTH_PRESETS[1])[1];
      const border = byId(BORDER_PRESETS, prefs?.borders, BORDER_PRESETS[1])[1];
      const accent = resolveAccent(prefs ?? DEFAULTS, style);
      const palette = {};
      for (const [name, [lightValue, darkValue]] of Object.entries(TOKENS)) {
        let light = lightValue;
        let dark = darkValue;
        if (STYLE_TOKENS.has(name)) {
          const delta = SURFACE_TOKENS.has(name) ? style.surface : 0;
          const accentToken = ACCENT_TOKENS.has(name);
          const hue = style.hue + (accentToken ? accent.hueShift : 0);
          const saturation = style.saturation * (accentToken ? accent.satScale : 1);
          light = rotateHue(light, hue, saturation, delta);
          dark = rotateHue(dark, hue, saturation, delta);
        }
        if (DEPTH_TOKENS.has(name)) {
          if (depth.light !== null) light = mixColor(light, depth.light[0], depth.light[1]);
          if (depth.dark !== null) dark = mixColor(dark, depth.dark[0], depth.dark[1]);
        }
        if (BORDER_TOKENS.has(name)) {
          const scale = border * style.border;
          light = scaleAlpha(light, scale);
          dark = scaleAlpha(dark, scale);
        }
        palette[name] = { light, dark };
      }
      return palette;
    }

    // Flat token map for one registered theme definition.
    function buildThemeTokens(styleId, scheme) {
      const palette = buildPalette({ ...DEFAULTS, style: styleId, mode: scheme });
      const tokens = {};
      for (const [name, pair] of Object.entries(palette)) tokens[name] = pair[scheme];
      return tokens;
    }

    function themeId(style, scheme) {
      return THEME_PREFIX + style + '.' + scheme;
    }

    function parseThemeId(id) {
      if (typeof id !== 'string' || !id.startsWith(THEME_PREFIX)) return null;
      const rest = id.slice(THEME_PREFIX.length);
      const dot = rest.lastIndexOf('.');
      if (dot <= 0) return null;
      const style = rest.slice(0, dot);
      const scheme = rest.slice(dot + 1);
      if (!STYLES.some((item) => item.id === style) || !SCHEMES.includes(scheme)) return null;
      return { style, scheme };
    }

    function isOurPref(value) {
      return typeof value === 'string' && value.startsWith(THEME_PREFIX);
    }

    function isBuiltInPref(value) {
      return BUILT_IN_PREFERENCES.has(value);
    }

    function normalizePrefs(raw, base = DEFAULTS) {
      const out = { ...base };
      if (raw && typeof raw === 'object') {
        if (STYLES.some((item) => item.id === raw.style)) out.style = raw.style;
        if (typeof raw.mode === 'string' && MODES.includes(raw.mode)) out.mode = raw.mode;
        else if (raw.builtin === 'dark' || raw.builtin === 'light' || raw.builtin === 'system') out.mode = raw.builtin === 'system' ? 'auto' : raw.builtin;
        if (DEPTH_PRESETS.some(([id]) => id === raw.depth)) out.depth = raw.depth;
        if (BORDER_PRESETS.some(([id]) => id === raw.borders)) out.borders = raw.borders;
        if (raw.accent === 'custom' || ACCENTS.some((accent) => accent.id === raw.accent)) out.accent = raw.accent;
        if (typeof raw.accentColor === 'string' && /^#[0-9a-f]{6}$/i.test(raw.accentColor)) out.accentColor = raw.accentColor.toUpperCase();
        if (typeof raw.syntax === 'string' && SYNTAX_IDS.includes(raw.syntax)) out.syntax = raw.syntax;
        if (typeof raw.active === 'boolean') out.active = raw.active;
      }
      return out;
    }

    function readPrefs() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw !== null) return normalizePrefs(JSON.parse(raw));
        const legacyRaw = localStorage.getItem(LEGACY_KEY);
        if (legacyRaw !== null) {
          const legacy = JSON.parse(legacyRaw);
          const mapped = { style: legacy?.style ?? legacy?.accent };
          if (legacy?.depth) mapped.depth = legacy.depth;
          if (legacy?.borders) mapped.borders = legacy.borders;
          return normalizePrefs({ ...mapped, active: true });
        }
      } catch {
        return { ...DEFAULTS };
      }
      return { ...DEFAULTS };
    }

    function persistPrefs(prefs) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
      } catch {
        // A restricted page (for example a private window) keeps the live palette.
      }
    }

    // ---------------------------------------------------------------------
    // Runtime
    // ---------------------------------------------------------------------

    const state = {
      ctx: null,
      prefs: readPrefs(),
      snapshot: null,
      active: false,
      sysDark: false,
      mq: null,
      lastFontsSig: '',
      lastBuiltIn: 'system',
      graceUntil: 0,
      overlayKey: null,
      shikiCss: '',
      revision: 0,
    };
    let overlayDispose = null;
    let overlaySource = null;
    let boundT = (key) => key;
    const listeners = new Set();

    function notify() {
      state.revision += 1;
      for (const listener of [...listeners]) {
        try {
          listener();
        } catch {
          // A broken subscriber must not stop the theme from applying.
        }
      }
    }

    function wantedThemeId() {
      const scheme = state.prefs.mode === 'auto' ? (state.sysDark ? 'dark' : 'light') : state.prefs.mode;
      return themeId(state.prefs.style, scheme);
    }

    function effectiveMode() {
      return state.prefs.mode === 'auto' ? (state.sysDark ? 'dark' : 'light') : state.prefs.mode;
    }

    function releaseOverlay() {
      state.overlayKey = null;
      if (overlayDispose !== null) {
        const dispose = overlayDispose;
        overlayDispose = null;
        try {
          dispose();
        } catch {
          // The service may already be gone during unload.
        }
      }
    }

    function syncOverlay() {
      if (!state.ctx) return;
      const preference = state.snapshot?.preference;
      const compatible = state.active && isOurPref(preference) && preference === wantedThemeId();
      if (!compatible) {
        releaseOverlay();
        return;
      }
      const key = JSON.stringify([
        state.prefs.style,
        state.prefs.depth,
        state.prefs.borders,
        state.prefs.accent,
        state.prefs.accentColor,
        state.snapshot?.active?.colorScheme,
      ]);
      if (key === state.overlayKey) return;
      state.overlayKey = key;
      const layer = buildPalette(state.prefs);
      try {
        // Same source replaces the previous layer atomically.
        if (overlaySource !== SOURCE) overlaySource = SOURCE;
        overlayDispose = state.ctx.theme.overrideTokens(SOURCE, layer);
      } catch {
        state.overlayKey = null;
      }
    }

    function ensureSyntaxStyle() {
      if (typeof document === 'undefined') return null;
      let element = document.getElementById(SYNTAX_STYLE_ID);
      if (element === null || element === undefined) {
        element = document.createElement('style');
        element.id = SYNTAX_STYLE_ID;
        (document.head ?? document.documentElement).appendChild(element);
      }
      return element;
    }

    function buildShikiCss(syntax) {
      const preset = SYNTAX[syntax];
      if (syntax === 'classic' || preset === undefined) return '';
      const declarations = (values) => values.map((value, index) => '--shiki-token-' + SHIKI_VARS[index] + ': ' + value + ';').join(' ');
      return (
        'html[data-bean-green-active] body{' + declarations(preset.light) + '}' +
        'html[data-bean-green-active] body[data-ds-dark-theme]{' + declarations(preset.dark) + '}'
      );
    }

    function syncSyntax() {
      if (typeof document === 'undefined') return;
      const element = ensureSyntaxStyle();
      if (element === null) return;
      const active = state.active && isOurPref(state.snapshot?.preference ?? '');
      const css = active ? buildShikiCss(state.prefs.syntax) : '';
      if (css !== state.shikiCss) {
        state.shikiCss = css;
        element.textContent = css;
      }
      if (active && css !== '') document.documentElement.setAttribute('data-bean-green-active', '1');
      else document.documentElement.removeAttribute('data-bean-green-active');
      if (element.style !== undefined) element.style.display = 'none';
    }

    function clearBootPaint() {
      if (typeof document === 'undefined') return;
      document.documentElement?.removeAttribute?.('data-bgp-boot');
      try {
        document.documentElement?.style?.removeProperty?.('--bgp-boot-bg');
      } catch {
        // ignore
      }
      try {
        document.body?.style?.removeProperty?.('background-color');
        document.body?.style?.removeProperty?.('--dsh-boot-bg');
      } catch {
        // ignore
      }
    }

    function reassert() {
      if (!state.ctx || !state.prefs.active) return;
      const wanted = wantedThemeId();
      if (state.ctx.theme.getTheme().preference !== wanted) {
        state.active = true;
        try {
          state.ctx.theme.setTheme(wanted);
        } catch {
          state.active = false;
        }
      }
    }

    function handleThemeChange(snapshot) {
      if (!state.ctx || !snapshot) return;
      state.snapshot = snapshot;
      const fontsSig = JSON.stringify(snapshot.fontSizes ?? {});
      const fontChanged = fontsSig !== state.lastFontsSig;
      state.lastFontsSig = fontsSig;
      if (state.mq) state.sysDark = state.mq.matches;
      const preference = snapshot.preference;
      if (isBuiltInPref(preference)) state.lastBuiltIn = preference;
      if (isOurPref(preference)) {
        state.active = true;
      } else if (isBuiltInPref(preference) || preference === undefined) {
        if (state.active) {
          const inGrace = Date.now() < state.graceUntil;
          if ((fontChanged || inGrace) && state.prefs.active) {
            // The runtime adopted a host settings update; restore our theme.
            Promise.resolve().then(() => {
              reassert();
            });
          } else {
            // The user picked a built-in appearance in the host selector.
            state.active = false;
            state.prefs = { ...state.prefs, active: false };
            persistPrefs(state.prefs);
          }
        }
      } else if (state.active) {
        // Another third-party theme took over; yield to it.
        state.active = false;
      }
      syncOverlay();
      syncSyntax();
      clearBootPaint();
      notify();
    }

    function applyPrefs(patch, options = {}) {
      const activate = options.activate === true;
      const next = normalizePrefs({ ...state.prefs, ...patch }, state.prefs);
      if (activate) next.active = true;
      state.prefs = next;
      persistPrefs(next);
      if (state.ctx) {
        const current = state.ctx.theme.getTheme().preference;
        if (next.active) {
          const wanted = wantedThemeId();
          if (!isOurPref(current) || current !== wanted) {
            state.active = true;
            try {
              state.ctx.theme.setTheme(wanted);
            } catch {
              state.active = false;
            }
          }
        } else if (state.active) {
          state.active = false;
          try {
            state.ctx.theme.setTheme(state.lastBuiltIn || 'system');
          } catch {
            // ignore
          }
        }
        syncOverlay();
        syncSyntax();
      }
      notify();
    }

    function deactivateTheme() {
      if (!state.ctx) return;
      state.prefs = { ...state.prefs, active: false };
      persistPrefs(state.prefs);
      state.active = false;
      try {
        state.ctx.theme.setTheme(state.lastBuiltIn || 'system');
      } catch {
        // ignore
      }
      releaseOverlay();
      syncSyntax();
      clearBootPaint();
      notify();
    }

    function resetDefaults() {
      applyPrefs({ ...DEFAULTS, active: true }, { activate: true });
      if (state.ctx && state.snapshot?.fontSizes?.code !== undefined) {
        try {
          state.ctx.theme.setFontSize('code', 11);
        } catch {
          // Font size is a convenience control; ignore when unsupported.
        }
      }
    }

    function setCodeFontSize(next) {
      if (!state.ctx) return;
      const size = Math.max(10, Math.min(16, Math.round(next)));
      try {
        state.ctx.theme.setFontSize('code', size);
      } catch {
        // ignore
      }
    }

    function importConfig(data) {
      if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error('invalid config');
      const next = normalizePrefs(data, DEFAULTS);
      state.prefs = next;
      persistPrefs(next);
      if (state.ctx) {
        if (next.active) {
          state.active = true;
          state.ctx.theme.setTheme(wantedThemeId());
        } else {
          state.active = false;
          state.ctx.theme.setTheme(state.lastBuiltIn || 'system');
        }
        if (typeof data.codeFontSize === 'number' && Number.isFinite(data.codeFontSize)) {
          try {
            state.ctx.theme.setFontSize('code', Math.max(10, Math.min(16, Math.round(data.codeFontSize))));
          } catch {
            // ignore
          }
        }
        syncOverlay();
        syncSyntax();
      }
      notify();
    }

    function exportPayload() {
      return {
        schema: 'bean-green-theme/prefs',
        version: 1,
        ...state.prefs,
        codeFontSize: state.snapshot?.fontSizes?.code,
      };
    }

    function downloadConfig() {
      if (typeof document === 'undefined' || typeof URL === 'undefined' || typeof Blob === 'undefined') return false;
      const blob = new Blob([JSON.stringify(exportPayload(), null, 2) + '\n'], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = 'bean-green-theme-settings.json';
      anchor.style.display = 'none';
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      return true;
    }

    // ---------------------------------------------------------------------
    // Copy
    // ---------------------------------------------------------------------

    const DICTIONARIES = {
      zh: {
        nav: '豆沙绿',
        pageTitle: '豆沙绿主题',
        pageSubtitle: '经典豆沙绿护眼底色，五套风格、十款主题，浅色与深色独立调校。文字对比度经过 WCAG AA 校验，所有改动即时生效。',
        aboutTitle: '认识豆沙绿',
        aboutIntro: '豆沙绿是一套为长时间阅读与编码设计的工作区主题：以低刺激的豆沙绿为底，5 套风格 × 浅深色共 10 款主题，全部通过 WCAG AA 文字对比度校验。',
        feat1Title: '守护可读性',
        feat1Desc: '165 个设计令牌，15,120 组文字 / 背景对比度全部 ≥ 4.5:1（实测最低 4.77:1）；画布层次与描边都可调。',
        feat2Title: '10 款注册主题',
        feat2Desc: '豆沙绿、青瓷、黛青、茶白、雾灰，每套都有独立调校的浅色与深色版本，实时切换。',
        feat3Title: '代码也顺眼',
        feat3Desc: '4 套语法配色随明暗自动切换，代码字号 10–16 px；默认、林间、鲜亮、墨韵任选。',
        feat4Title: '无闪烁 · 纯本地',
        feat4Desc: '首屏预绘制避免刷新时闪白 / 闪黑；配置仅保存在本机，支持导出 / 导入与多窗口同步，不发起任何网络请求。',
        usageTitle: '使用方法',
        usage1: '在左侧导航进入「设置 → 豆沙绿」，本页就是主题控制台。',
        usage2: '在「风格」画廊点选任意风格，立即启用并同步到当前窗口。',
        usage3: '在「个性化」里按需调整明暗模式、画布层次、描边力度、强调色、代码配色与代码字号。',
        usage4: '点「切回内置外观」可停用；也可在「设置 → 外观」选择内置浅色 / 深色 / 跟随系统，豆沙绿会自动让位。',
        usage5: '用「配置与备份」导出 JSON，在其他浏览器或设备导入；偏好保存在本机 localStorage，代码字号写入当前 DSH 配置文件。',
        guideNote: '兼容 DSH 0.4.x · 卸载插件即恢复宿主默认外观',
        badgeAA: 'WCAG AA 已校验',
        badgeLocal: '仅保存在本机',
        statusApplied: '使用中',
        statusInactive: '未启用',
        applyTheme: '应用此主题',
        useBuiltin: '切回内置外观',
        previewTitle: '实时预览',
        previewUser: '帮我梳理这个模块的渲染流程',
        chipDone: '完成',
        chipWarn: '待确认',
        stylesTitle: '风格',
        stylesDesc: '每套风格都包含浅色与深色两个版本；点击即切换并启用。',
        style_bean: '豆沙绿',
        styleSub_bean: '柔和暖绿 · 经典护眼',
        style_celadon: '青瓷',
        styleSub_celadon: '清冷青调 · 通透',
        style_slate: '黛青',
        styleSub_slate: '墨绿偏蓝 · 沉静',
        style_tea: '茶白',
        styleSub_tea: '浅暖茶绿 · 温润',
        style_mist: '雾灰',
        styleSub_mist: '低饱和雾绿 · 克制',
        customizeTitle: '个性化',
        customizeDesc: '在所选风格之上微调明暗层次、描边、强调色与代码配色。',
        modeTitle: '明暗模式',
        mode_auto: '跟随系统',
        mode_light: '浅色',
        mode_dark: '深色',
        depthTitle: '画布层次',
        depth_soft: '清浅',
        depth_normal: '标准',
        depth_deep: '幽深',
        borderTitle: '描边力度',
        border_soft: '柔和',
        border_normal: '标准',
        border_strong: '清晰',
        accentTitle: '强调色',
        accent_default: '原色',
        accent_moss: '苔绿',
        accent_jade: '松石',
        accent_lake: '湖蓝',
        accent_iris: '紫藤',
        accent_ochre: '赭石',
        accent_berry: '梅子',
        accentCustom: '自定义颜色',
        accentCustomLabel: '自定义强调色',
        syntaxTitle: '代码配色',
        syntax_classic: '默认',
        syntax_garden: '林间',
        syntax_vivid: '鲜亮',
        syntax_mono: '墨韵',
        codeSizeTitle: '代码字号',
        codeSizeDesc: '由 DSH 主题服务保存到当前配置文件，10–16 px。',
        decrease: '减小代码字号',
        increase: '增大代码字号',
        backupTitle: '配置与备份',
        backupDesc: '导出当前配置为 JSON，可在其他浏览器或设备上导入；也可一键恢复默认。',
        exportConfig: '导出配置',
        importConfig: '导入配置',
        resetConfig: '恢复默认',
        exportOk: '配置已导出。',
        importOk: '配置已导入并生效。',
        importBad: '无法读取该文件：不是有效的豆沙绿配置文件。',
        footerCount: '覆盖 {count} 个设计令牌 · 10 款注册主题 · 无外部网络请求',
      },
      en: {
        nav: 'Bean Green',
        pageTitle: 'Bean Green themes',
        pageSubtitle: 'The classic bean-paste green eye-care wash, in five styles and ten light and dark themes. Text contrast is checked against WCAG AA, and every change applies instantly.',
        aboutTitle: 'Meet Bean Green',
        aboutIntro: 'Bean Green is a workspace theme built for long reading and coding sessions: a low-glare bean-paste green base, five styles and ten light/dark themes, every one checked against WCAG AA text contrast.',
        feat1Title: 'Readability first',
        feat1Desc: '165 design tokens; all 15,120 text/background pairs clear 4.5:1 (measured minimum 4.77:1). Canvas depth and borders are tunable.',
        feat2Title: '10 registered themes',
        feat2Desc: 'Bean green, Celadon, Ink teal, Tea white and Mist grey — each with an independently tuned light and dark variant, switchable live.',
        feat3Title: 'Code that reads well',
        feat3Desc: 'Four syntax presets follow light and dark automatically, with a 10–16 px code font size: Default, Garden, Vivid and Ink.',
        feat4Title: 'Flash-free, local-only',
        feat4Desc: 'Pre-paint boot avoids white or black flashes on reload. Settings stay on this device with JSON export/import and cross-window sync; no network requests.',
        usageTitle: 'How to use',
        usage1: 'Open Settings → Bean Green from the sidebar; this page is the theme console.',
        usage2: 'Click any style in the Styles gallery to apply and activate it immediately.',
        usage3: 'Use Personalize to tune appearance mode, canvas depth, border strength, accent, code highlighting and code font size.',
        usage4: 'Choose Back to built-in look to turn it off, or pick built-in Light / Dark / Follow system under Settings → Appearance; Bean Green yields automatically.',
        usage5: 'Use Settings and backup to export JSON for another browser or device. Preferences live in localStorage; the code font size is written to the current DSH profile.',
        guideNote: 'Works with DSH 0.4.x · Removing the plugin restores the host look',
        badgeAA: 'WCAG AA verified',
        badgeLocal: 'Stored on this device',
        statusApplied: 'In use',
        statusInactive: 'Not active',
        applyTheme: 'Apply this theme',
        useBuiltin: 'Back to built-in look',
        previewTitle: 'Live preview',
        previewUser: 'Walk me through how this module renders',
        chipDone: 'Done',
        chipWarn: 'Needs review',
        stylesTitle: 'Styles',
        stylesDesc: 'Every style ships with light and dark variants. Click one to apply it immediately.',
        style_bean: 'Bean green',
        styleSub_bean: 'Soft warm leaf · classic',
        style_celadon: 'Celadon',
        styleSub_celadon: 'Cool porcelain teal',
        style_slate: 'Ink teal',
        styleSub_slate: 'Deep green-blue · calm',
        style_tea: 'Tea white',
        styleSub_tea: 'Light warm tea green',
        style_mist: 'Mist grey',
        styleSub_mist: 'Low-saturation fog green',
        customizeTitle: 'Personalize',
        customizeDesc: 'Fine-tune depth, borders, accent and code highlighting on top of the chosen style.',
        modeTitle: 'Appearance mode',
        mode_auto: 'Follow system',
        mode_light: 'Light',
        mode_dark: 'Dark',
        depthTitle: 'Canvas depth',
        depth_soft: 'Soft',
        depth_normal: 'Standard',
        depth_deep: 'Deep',
        borderTitle: 'Border strength',
        border_soft: 'Soft',
        border_normal: 'Standard',
        border_strong: 'Crisp',
        accentTitle: 'Accent',
        accent_default: 'Original',
        accent_moss: 'Moss',
        accent_jade: 'Jade',
        accent_lake: 'Lake blue',
        accent_iris: 'Wisteria',
        accent_ochre: 'Ochre',
        accent_berry: 'Berry',
        accentCustom: 'Custom colour',
        accentCustomLabel: 'Custom accent colour',
        syntaxTitle: 'Code highlighting',
        syntax_classic: 'Default',
        syntax_garden: 'Garden',
        syntax_vivid: 'Vivid',
        syntax_mono: 'Ink',
        codeSizeTitle: 'Code font size',
        codeSizeDesc: 'Saved to this profile by the DSH theme service, 10–16 px.',
        decrease: 'Decrease code font size',
        increase: 'Increase code font size',
        backupTitle: 'Settings and backup',
        backupDesc: 'Export the current settings as JSON to reuse in another browser or device, or restore the defaults.',
        exportConfig: 'Export',
        importConfig: 'Import',
        resetConfig: 'Reset defaults',
        exportOk: 'Settings exported.',
        importOk: 'Settings imported and applied.',
        importBad: 'Could not read the file: not a valid Bean Green settings file.',
        footerCount: '{count} design tokens · 10 registered themes · no network requests',
      },
    };

    // ---------------------------------------------------------------------
    // Styles
    // ---------------------------------------------------------------------

    const CSS = `
.bgp-root{max-width:960px;margin:0 auto;padding:8px 0 56px;color:var(--dsw-alias-label-primary);display:flex;flex-direction:column;gap:16px;font-size:13px;line-height:1.55;box-sizing:border-box}
.bgp-root *{box-sizing:border-box}
.bgp-hero{display:flex;justify-content:space-between;align-items:flex-start;gap:16px;flex-wrap:wrap}
.bgp-title{margin:0;font-size:22px;line-height:30px;font-weight:650;letter-spacing:-.01em;color:var(--dsw-alias-label-primary)}
.bgp-sub{margin:6px 0 0;color:var(--dsw-alias-label-secondary);max-width:660px}
.bgp-badges{display:flex;gap:6px;flex-wrap:wrap;padding-top:4px}
.bgp-badge{padding:4px 10px;border-radius:999px;font-size:11px;line-height:16px;border:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-secondary);white-space:nowrap;display:inline-flex;align-items:center;gap:5px}
.bgp-badge-live{border-color:var(--dsw-alias-border-selected);color:var(--dsw-alias-label-primary);background:var(--dsw-alias-bg-module-platform);font-weight:600}
.bgp-live-dot{width:6px;height:6px;border-radius:999px;background:var(--dsw-alias-state-success-primary)}
.bgp-card{background:var(--dsw-alias-bg-layer-2);border:1px solid var(--dsw-alias-border-l2);border-radius:14px;padding:16px}
.bgp-card-head{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:12px;flex-wrap:wrap}
.bgp-card-title{font-size:13px;font-weight:600;color:var(--dsw-alias-label-primary)}
.bgp-card-desc{font-size:12px;color:var(--dsw-alias-label-tertiary);margin-top:2px}
.bgp-card-actions{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.bgp-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(152px,1fr));gap:10px}
.bgp-style{appearance:none;font:inherit;text-align:left;cursor:pointer;padding:0;border-radius:12px;border:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-1);overflow:hidden;color:var(--dsw-alias-label-primary);transition:border-color .15s ease,transform .15s ease,box-shadow .15s ease;min-height:44px}
.bgp-style:hover{border-color:var(--dsw-alias-border-l3);transform:translateY(-1px)}
.bgp-style[aria-checked="true"]{border-color:var(--dsw-alias-border-selected);box-shadow:0 0 0 2px var(--dsw-alias-border-selected)}
.bgp-style-preview{height:74px;display:flex}
.bgp-style-half{flex:1;display:flex;flex-direction:column;justify-content:center;gap:5px;padding:10px 9px;min-width:0}
.bgp-style-bar{height:5px;border-radius:3px}
.bgp-style-pill{width:26px;height:9px;border-radius:4px}
.bgp-style-foot{display:flex;align-items:center;justify-content:space-between;gap:6px;padding:8px 10px;border-top:1px solid var(--dsw-alias-border-l1)}
.bgp-style-names{display:flex;flex-direction:column;min-width:0}
.bgp-style-name{font-weight:600;font-size:12px;line-height:17px}
.bgp-style-sub{font-size:10px;line-height:14px;color:var(--dsw-alias-label-tertiary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.bgp-check{width:18px;height:18px;border-radius:999px;display:inline-flex;align-items:center;justify-content:center;font-size:11px;line-height:1;color:var(--dsw-alias-label-primary-foreground);background:var(--dsw-alias-button-primary-fill);flex:none}
.bgp-check-off{border:1.5px solid var(--dsw-alias-border-l3);background:transparent}
.bgp-preview{border-radius:12px;overflow:hidden;border:1px solid var(--pv-border);background:var(--pv-bg);color:var(--pv-text);box-shadow:0 10px 28px rgba(20,35,16,.10)}
.bgp-preview-chrome{display:flex;align-items:center;gap:8px;padding:8px 12px;background:var(--pv-layer);border-bottom:1px solid var(--pv-border);font-size:11px;color:var(--pv-secondary)}
.bgp-wdot{width:9px;height:9px;border-radius:999px;flex:none}
.bgp-preview-title{margin-left:4px;font-weight:600;color:var(--pv-text)}
.bgp-preview-scheme{margin-left:auto;font-size:10px;padding:1px 8px;border-radius:999px;border:1px solid var(--pv-border);color:var(--pv-secondary)}
.bgp-preview-body{display:flex;min-height:222px}
.bgp-preview-side{width:136px;flex:none;background:var(--pv-sidebar);border-right:1px solid var(--pv-border);padding:12px 8px;display:flex;flex-direction:column;gap:4px}
.bgp-preview-brand{display:flex;align-items:center;gap:7px;font-weight:650;font-size:12px;padding:2px 8px 8px;color:var(--pv-text)}
.bgp-preview-brand-dot{width:14px;height:14px;border-radius:5px;background:var(--pv-accent);display:inline-block}
.bgp-preview-nav{padding:5px 8px;border-radius:7px;color:var(--pv-secondary);font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.bgp-preview-nav-on{background:var(--pv-bubble);color:var(--pv-text);font-weight:600}
.bgp-preview-main{flex:1;padding:14px 16px;display:flex;flex-direction:column;gap:10px;min-width:0}
.bgp-bubble{align-self:flex-end;max-width:86%;background:var(--pv-bubble);padding:7px 11px;border-radius:11px 11px 3px 11px;color:var(--pv-text);font-size:12px}
.bgp-code{background:var(--pv-code);border:1px solid var(--pv-border);border-radius:9px;padding:9px 12px;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:11px;line-height:1.7;overflow-x:auto;color:var(--pv-text);white-space:pre}
.bgp-code .k{color:var(--pv-kw)}
.bgp-code .f{color:var(--pv-fn)}
.bgp-code .s{color:var(--pv-str)}
.bgp-code .c{color:var(--pv-const)}
.bgp-code .m{color:var(--pv-comment);font-style:italic}
.bgp-code .n{color:var(--pv-nr)}
.bgp-preview-foot{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-top:2px}
.bgp-chips{display:flex;gap:6px;flex-wrap:wrap}
.bgp-pill{font-size:10px;line-height:16px;padding:2px 9px;border-radius:999px;border:1px solid var(--pv-border);color:var(--pv-secondary);display:inline-flex;align-items:center;gap:5px;background:var(--pv-layer)}
.bgp-pill-ok{color:var(--pv-ok);border-color:var(--pv-ok)}
.bgp-pill-warn{color:var(--pv-warn);border-color:var(--pv-warn)}
.bgp-pill-err{color:var(--pv-err);border-color:var(--pv-err)}
.bgp-fake-btn{font-size:11px;font-weight:600;padding:5px 12px;border-radius:8px;background:var(--pv-accent);color:var(--pv-accent-fg)}
.bgp-fake-btn-ghost{background:transparent;color:var(--pv-text);border:1px solid var(--pv-border);font-weight:500}
.bgp-field{display:flex;align-items:flex-start;justify-content:space-between;gap:16px;padding:12px 0;flex-wrap:wrap}
.bgp-field + .bgp-field{border-top:1px solid var(--dsw-alias-border-l1)}
.bgp-field-copy{min-width:150px;flex:1}
.bgp-field-label{font-size:12px;font-weight:600;color:var(--dsw-alias-label-primary);line-height:18px}
.bgp-field-desc{font-size:11px;color:var(--dsw-alias-label-tertiary);line-height:16px;margin-top:1px}
.bgp-field-control{display:flex;align-items:center;gap:8px;flex-wrap:wrap;justify-content:flex-end}
.bgp-row{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.bgp-chip{appearance:none;font:inherit;font-size:12px;line-height:18px;cursor:pointer;min-height:34px;padding:5px 13px;border-radius:999px;border:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-secondary);display:inline-flex;align-items:center;gap:6px;transition:border-color .15s,background-color .15s;white-space:nowrap}
.bgp-chip:hover{border-color:var(--dsw-alias-border-l3)}
.bgp-chip[aria-pressed="true"],.bgp-chip[aria-checked="true"]{border-color:var(--dsw-alias-border-selected);background:var(--dsw-alias-bg-module-platform);color:var(--dsw-alias-label-primary);font-weight:600}
.bgp-btn{appearance:none;font:inherit;font-size:12px;line-height:18px;cursor:pointer;min-height:36px;padding:0 14px;border-radius:9px;border:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);display:inline-flex;align-items:center;justify-content:center;gap:6px;white-space:nowrap}
.bgp-btn:hover{border-color:var(--dsw-alias-border-l3)}
.bgp-btn-primary{background:var(--dsw-alias-button-primary-fill);border-color:var(--dsw-alias-button-primary-fill);color:var(--dsw-alias-label-primary-foreground);font-weight:600}
.bgp-btn-primary:hover{background:var(--dsw-alias-button-primary-hover);border-color:var(--dsw-alias-button-primary-hover)}
.bgp-btn:disabled{opacity:.45;cursor:not-allowed}
.bgp-swatches{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.bgp-swatch{appearance:none;width:28px;height:28px;border-radius:999px;border:2px solid transparent;padding:0;cursor:pointer;box-shadow:inset 0 0 0 2px var(--dsw-alias-bg-layer-2);transition:transform .12s ease,border-color .12s ease}
.bgp-swatch:hover{transform:scale(1.08)}
.bgp-swatch[aria-checked="true"]{border-color:var(--dsw-alias-label-primary)}
.bgp-color-wrap{display:inline-flex;align-items:center;gap:6px;padding:2px 8px 2px 4px;border-radius:999px;border:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-1);min-height:34px}
.bgp-color-wrap[data-on="true"]{border-color:var(--dsw-alias-border-selected)}
.bgp-color{appearance:none;width:26px;height:26px;border-radius:999px;border:1px solid var(--dsw-alias-border-l2);padding:0;background:transparent;cursor:pointer;overflow:hidden}
.bgp-color-label{font-size:11px;color:var(--dsw-alias-label-secondary)}
.bgp-stepper{display:inline-flex;align-items:center;gap:2px;border:1px solid var(--dsw-alias-border-l2);border-radius:9px;background:var(--dsw-alias-bg-layer-1);padding:2px}
.bgp-stepper button{appearance:none;font:inherit;font-size:15px;line-height:1;width:30px;height:30px;border:none;border-radius:7px;background:transparent;color:var(--dsw-alias-label-primary);cursor:pointer}
.bgp-stepper button:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover)}
.bgp-stepper button:disabled{opacity:.35;cursor:not-allowed}
.bgp-stepper-value{min-width:42px;text-align:center;font-size:12px;font-variant-numeric:tabular-nums;color:var(--dsw-alias-label-primary)}
.bgp-guide-intro{margin:0 0 14px;font-size:12.5px;color:var(--dsw-alias-label-secondary);max-width:820px;line-height:1.65}
.bgp-features{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:10px;margin-bottom:16px}
.bgp-feature{border:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-1);border-radius:11px;padding:12px}
.bgp-feature-title{font-size:12px;font-weight:600;margin-bottom:4px;display:flex;gap:7px;align-items:center;color:var(--dsw-alias-label-primary)}
.bgp-feature-dot{width:6px;height:6px;border-radius:999px;background:var(--dsw-alias-brand-primary);flex:none}
.bgp-feature-desc{font-size:11.5px;color:var(--dsw-alias-label-secondary);line-height:17px;margin:0}
.bgp-steps{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:8px 16px;counter-reset:bgp-step}
.bgp-step{display:flex;gap:9px;font-size:12px;line-height:18px;color:var(--dsw-alias-label-secondary);counter-increment:bgp-step}
.bgp-step::before{content:counter(bgp-step);flex:none;width:20px;height:20px;border-radius:999px;background:var(--dsw-alias-bg-module-platform);border:1px solid var(--dsw-alias-border-l2);color:var(--dsw-alias-label-primary);font-size:11px;font-weight:600;display:inline-flex;align-items:center;justify-content:center;margin-top:-1px}
.bgp-guide-note{font-size:11px;color:var(--dsw-alias-label-tertiary)}
.bgp-footer{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;align-items:center;color:var(--dsw-alias-label-tertiary);font-size:11px;line-height:18px;padding:2px 4px}
.bgp-msg{font-size:12px;color:var(--dsw-alias-label-secondary)}
.bgp-msg[data-kind="error"]{color:var(--dsw-alias-state-error-primary)}
.bgp-visually-hidden{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.bgp-root button:focus-visible,.bgp-root input:focus-visible{outline:2px solid var(--dsw-focus-ring-color);outline-offset:2px}
@media (max-width:640px){.bgp-preview-side{display:none}.bgp-style-sub{display:none}.bgp-field{gap:8px}}
@media (prefers-reduced-motion: reduce){.bgp-root *{transition:none!important;animation:none!important}}
`;

    // ---------------------------------------------------------------------
    // UI helpers
    // ---------------------------------------------------------------------

    function subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    }

    function useThemeStore() {
      const [, setTick] = React.useState(0);
      React.useEffect(() => subscribe(() => setTick((value) => (value + 1) % 1000003)), []);
      return state;
    }

    function syntaxFor(preset, scheme) {
      if (preset === 'classic') return HOST_SHIKI[scheme];
      return SYNTAX[preset]?.[scheme] ?? HOST_SHIKI[scheme];
    }

    function previewPalette(styleId, scheme, prefs) {
      const palette = buildPalette({ ...prefs, style: styleId });
      const get = (name) => palette[name]?.[scheme] ?? '#888888';
      const syntax = syntaxFor(prefs.syntax, scheme);
      return {
        bg: get('--dsw-alias-bg-base'),
        layer: get('--dsw-alias-bg-layer-2'),
        sidebar: get('--dsw-specific-sidebar-fill'),
        text: get('--dsw-alias-label-primary'),
        secondary: get('--dsw-alias-label-secondary'),
        border: get('--dsw-alias-border-l2'),
        accent: get('--dsw-alias-brand-primary'),
        accentFg: get('--dsw-alias-label-primary-foreground'),
        bubble: get('--dsw-specific-bubble'),
        code: get('--dsw-alias-markdown-code-block'),
        ok: get('--dsw-alias-state-success-primary'),
        warn: get('--dsw-alias-state-warn-label'),
        err: get('--dsw-alias-state-error-primary'),
        syntax,
      };
    }

    function previewVars(palette) {
      return {
        '--pv-bg': palette.bg,
        '--pv-layer': palette.layer,
        '--pv-sidebar': palette.sidebar,
        '--pv-text': palette.text,
        '--pv-secondary': palette.secondary,
        '--pv-border': palette.border,
        '--pv-accent': palette.accent,
        '--pv-accent-fg': palette.accentFg,
        '--pv-bubble': palette.bubble,
        '--pv-code': palette.code,
        '--pv-ok': palette.ok,
        '--pv-warn': palette.warn,
        '--pv-err': palette.err,
        '--pv-const': palette.syntax[0],
        '--pv-str': palette.syntax[1],
        '--pv-comment': palette.syntax[2],
        '--pv-kw': palette.syntax[3],
        '--pv-nr': palette.syntax[4],
        '--pv-fn': palette.syntax[5],
        '--pv-punc': palette.syntax[7],
      };
    }

    function StyleCard({ t, style, checked, onSelect }) {
      const light = previewPalette(style.id, 'light', DEFAULTS);
      const dark = previewPalette(style.id, 'dark', DEFAULTS);
      const bar = (color, width, opacity) => React.createElement('span', {
        key: 'bar-' + width,
        className: 'bgp-style-bar',
        style: { background: color, width, opacity },
      });
      const half = (palette, label) => React.createElement('span', {
        key: label,
        className: 'bgp-style-half',
        style: { background: palette.bg },
        'aria-hidden': 'true',
      }, [
        React.createElement('span', { key: 'pill', className: 'bgp-style-pill', style: { background: palette.accent } }),
        bar(palette.text, '78%', 0.9),
        bar(palette.secondary, '58%', 0.65),
      ]);
      return React.createElement('button', {
        type: 'button',
        role: 'radio',
        className: 'bgp-style',
        'aria-checked': checked,
        'aria-label': t('style_' + style.id),
        onClick: () => onSelect(style.id),
      }, [
        React.createElement('span', { key: 'preview', className: 'bgp-style-preview' }, [
          half(light, 'light'),
          half(dark, 'dark'),
        ]),
        React.createElement('span', { key: 'foot', className: 'bgp-style-foot' }, [
          React.createElement('span', { key: 'names', className: 'bgp-style-names' }, [
            React.createElement('span', { key: 'name', className: 'bgp-style-name' }, t('style_' + style.id)),
            React.createElement('span', { key: 'sub', className: 'bgp-style-sub' }, t('styleSub_' + style.id)),
          ]),
          React.createElement('span', {
            key: 'check',
            className: 'bgp-check' + (checked ? '' : ' bgp-check-off'),
            'aria-hidden': 'true',
          }, checked ? '✓' : ''),
        ]),
      ]);
    }

    function Preview({ t, palette, styleName, modeLabel }) {
      const scheme = palette.scheme;
      const dot = (color, key) => React.createElement('span', { key, className: 'bgp-wdot', style: { background: color } });
      const chrome = React.createElement('div', { className: 'bgp-preview-chrome' }, [
        dot('#E5735F', 'r'),
        dot('#E2B33C', 'y'),
        dot('#5FA65B', 'g'),
        React.createElement('span', { key: 'title', className: 'bgp-preview-title' }, 'Bean Green — ' + styleName),
        React.createElement('span', { key: 'scheme', className: 'bgp-preview-scheme' }, modeLabel),
      ]);
      const brandRow = React.createElement('div', { className: 'bgp-preview-brand' }, [
        React.createElement('span', { key: 'd', className: 'bgp-preview-brand-dot' }),
        React.createElement('span', { key: 'n' }, 'DeepSeek'),
      ]);
      const nav = ['nav1', 'nav2', 'nav3'].map((key, index) => React.createElement('div', {
        key,
        className: 'bgp-preview-nav' + (index === 0 ? ' bgp-preview-nav-on' : ''),
      }, index === 0 ? t('previewTitle') : index === 1 ? t('stylesTitle') : t('backupTitle')));
      const side = React.createElement('div', { className: 'bgp-preview-side' }, [brandRow, ...nav]);
      const bubble = React.createElement('div', { className: 'bgp-bubble' }, t('previewUser'));
      const code = React.createElement('div', { className: 'bgp-code' }, [
        React.createElement('span', { key: 'l1' }, [
          React.createElement('span', { key: 'k', className: 'k' }, 'const '),
          React.createElement('span', { key: 'f', className: 'f' }, 'theme'),
          React.createElement('span', { key: 'p', className: 'p' }, ' = '),
          React.createElement('span', { key: 'c', className: 'c' }, 'createTheme'),
          React.createElement('span', { key: 'b', className: 'p' }, '({\n'),
        ]),
        React.createElement('span', { key: 'l2' }, '  '),
        React.createElement('span', { key: 'l2a', className: 'p' }, 'tone: '),
        React.createElement('span', { key: 'l2b', className: 's' }, "'bean-green'"),
        React.createElement('span', { key: 'l2c', className: 'p' }, ',\n'),
        React.createElement('span', { key: 'l3' }, '  '),
        React.createElement('span', { key: 'l3a', className: 'p' }, 'contrast: '),
        React.createElement('span', { key: 'l3b', className: 'n' }, '4.5'),
        React.createElement('span', { key: 'l3c', className: 'p' }, ',\n'),
        React.createElement('span', { key: 'l4' }, '  '),
        React.createElement('span', { key: 'l4a', className: 'm' }, '// ' + t('footerShort')),
        React.createElement('span', { key: 'l5' }, '\n'),
        React.createElement('span', { key: 'l6', className: 'p' }, '})'),
      ]);
      const foot = React.createElement('div', { className: 'bgp-preview-foot' }, [
        React.createElement('div', { key: 'chips', className: 'bgp-chips' }, [
          React.createElement('span', { key: 'ok', className: 'bgp-pill bgp-pill-ok' }, '✓ ' + t('chipDone')),
          React.createElement('span', { key: 'warn', className: 'bgp-pill bgp-pill-warn' }, '◐ ' + t('chipWarn')),
          React.createElement('span', { key: 'acc', className: 'bgp-pill' }, 'Accent'),
        ]),
        React.createElement('div', { key: 'buttons', className: 'bgp-row' }, [
          React.createElement('span', { key: 'ghost', className: 'bgp-fake-btn bgp-fake-btn-ghost' }, t('backupTitle').split(' ')[0]),
          React.createElement('span', { key: 'primary', className: 'bgp-fake-btn' }, t('applyTheme')),
        ]),
      ]);
      return React.createElement('div', {
        className: 'bgp-preview',
        style: previewVars(palette),
        'data-scheme': scheme,
        'aria-hidden': 'true',
      }, [chrome, React.createElement('div', { key: 'body', className: 'bgp-preview-body' }, [side, React.createElement('div', { key: 'main', className: 'bgp-preview-main' }, [bubble, code, foot])])]);
    }

    function Section({ t }) {
      const store = useThemeStore();
      const prefs = store.prefs;
      const [message, setMessage] = React.useState(null);
      const fileRef = React.useRef(null);
      const active = store.active;
      const scheme = effectiveMode();
      const palette = { ...previewPalette(prefs.style, scheme, prefs), scheme };
      const snapshot = store.snapshot;
      const codeSize = snapshot?.fontSizes?.code ?? 11;
      const say = (kind, text) => setMessage({ kind, text });

      const selectStyle = (style) => {
        applyPrefs({ style }, { activate: true });
        setMessage(null);
      };
      const onMode = (mode) => { applyPrefs({ mode }); setMessage(null); };
      const onDepth = (depth) => { applyPrefs({ depth }); setMessage(null); };
      const onBorder = (borders) => { applyPrefs({ borders }); setMessage(null); };
      const onAccent = (accent) => { applyPrefs({ accent }); setMessage(null); };
      const onAccentColor = (event) => { applyPrefs({ accent: 'custom', accentColor: event.target.value }); setMessage(null); };
      const onSyntax = (syntax) => { applyPrefs({ syntax }); setMessage(null); };
      const onExport = () => { if (downloadConfig()) say('ok', t('exportOk')); };
      const onImportFile = (event) => {
        const file = event.target.files?.[0];
        event.target.value = '';
        if (!file) return;
        file.text().then((text) => {
          try {
            const data = JSON.parse(text);
            if (data === null || typeof data !== 'object' || Array.isArray(data)) throw new Error('invalid');
            if (data.schema !== undefined && data.schema !== 'bean-green-theme/prefs') throw new Error('invalid');
            importConfig(data);
            say('ok', t('importOk'));
          } catch {
            say('error', t('importBad'));
          }
        }).catch(() => say('error', t('importBad')));
      };
      const onReset = () => { resetDefaults(); setMessage(null); };

      const group = (label, options, value, onPick, render) => React.createElement('div', {
        className: 'bgp-row',
        role: 'radiogroup',
        'aria-label': label,
      }, options.map((option) => {
        const checked = value === option.id;
        if (render === 'swatch') {
          return React.createElement('button', {
            key: option.id,
            type: 'button',
            role: 'radio',
            className: 'bgp-swatch',
            'aria-checked': checked,
            'aria-label': option.label,
            title: option.label,
            style: { background: option.color },
            onClick: () => onPick(option.id),
          });
        }
        return React.createElement('button', {
          key: option.id,
          type: 'button',
          role: 'radio',
          className: 'bgp-chip',
          'aria-checked': checked,
          onClick: () => onPick(option.id),
        }, option.label);
      }));

      const field = (key, title, desc, control) => React.createElement('div', { className: 'bgp-field', key }, [
        React.createElement('div', { key: 'copy', className: 'bgp-field-copy' }, [
          React.createElement('div', { key: 'label', className: 'bgp-field-label' }, title),
          desc ? React.createElement('div', { key: 'desc', className: 'bgp-field-desc' }, desc) : null,
        ]),
        React.createElement('div', { key: 'control', className: 'bgp-field-control' }, control),
      ]);

      const modeControl = group(t('modeTitle'), MODES.map((id) => ({ id, label: t('mode_' + id) })), prefs.mode, onMode);
      const depthControl = group(t('depthTitle'), DEPTH_PRESETS.map(([id]) => ({ id, label: t('depth_' + id) })), prefs.depth, onDepth);
      const borderControl = group(t('borderTitle'), BORDER_PRESETS.map(([id]) => ({ id, label: t('border_' + id) })), prefs.borders, onBorder);
      const accentOptions = ACCENTS.map((accent) => {
        const p = buildPalette({ ...prefs, accent: accent.id, depth: 'normal', borders: 'normal' });
        return { id: accent.id, label: t('accent_' + accent.id), color: p['--dsw-alias-brand-primary'].light };
      });
      const customWrap = React.createElement('span', {
        className: 'bgp-color-wrap',
        'data-on': prefs.accent === 'custom',
        title: t('accentCustomLabel'),
      }, [
        React.createElement('input', {
          key: 'input',
          type: 'color',
          className: 'bgp-color',
          'aria-label': t('accentCustomLabel'),
          value: prefs.accentColor,
          onChange: onAccentColor,
        }),
        React.createElement('span', { key: 'label', className: 'bgp-color-label' }, t('accentCustom')),
      ]);
      const accentControl = [
        group(t('accentTitle'), accentOptions, prefs.accent, onAccent, 'swatch'),
        customWrap,
      ];
      const syntaxControl = group(t('syntaxTitle'), SYNTAX_IDS.map((id) => ({ id, label: t('syntax_' + id) })), prefs.syntax, onSyntax);
      const sizeControl = React.createElement('div', { className: 'bgp-stepper', role: 'group', 'aria-label': t('codeSizeTitle') }, [
        React.createElement('button', { key: 'minus', type: 'button', 'aria-label': t('decrease'), disabled: codeSize <= 10, onClick: () => setCodeFontSize(codeSize - 1) }, '−'),
        React.createElement('span', { key: 'value', className: 'bgp-stepper-value', 'aria-live': 'polite' }, codeSize + ' px'),
        React.createElement('button', { key: 'plus', type: 'button', 'aria-label': t('increase'), disabled: codeSize >= 16, onClick: () => setCodeFontSize(codeSize + 1) }, '+'),
      ]);

      const statusBadge = React.createElement('span', {
        className: 'bgp-badge' + (active ? ' bgp-badge-live' : ''),
      }, [
        active ? React.createElement('span', { key: 'dot', className: 'bgp-live-dot' }) : null,
        t(active ? 'statusApplied' : 'statusInactive'),
      ]);
      const actionButton = active
        ? React.createElement('button', { type: 'button', className: 'bgp-btn', onClick: () => { deactivateTheme(); setMessage(null); } }, t('useBuiltin'))
        : React.createElement('button', { type: 'button', className: 'bgp-btn bgp-btn-primary', onClick: () => { applyPrefs({}, { activate: true }); setMessage(null); } }, t('applyTheme'));

      const hero = React.createElement('div', { className: 'bgp-hero' }, [
        React.createElement('div', { key: 'copy' }, [
          React.createElement('h2', { key: 'title', className: 'bgp-title' }, t('pageTitle')),
          React.createElement('p', { key: 'sub', className: 'bgp-sub' }, t('pageSubtitle')),
        ]),
        React.createElement('div', { key: 'badges', className: 'bgp-badges' }, [
          React.createElement('span', { key: 'aa', className: 'bgp-badge' }, '✓ ' + t('badgeAA')),
          React.createElement('span', { key: 'local', className: 'bgp-badge' }, t('badgeLocal')),
        ]),
      ]);

      const guideCard = React.createElement('div', { key: 'guide', className: 'bgp-card' }, [
        React.createElement('div', { key: 'head', className: 'bgp-card-head' }, [
          React.createElement('div', { key: 'title', className: 'bgp-card-title' }, t('aboutTitle')),
          React.createElement('div', { key: 'note', className: 'bgp-guide-note' }, t('guideNote')),
        ]),
        React.createElement('p', { key: 'intro', className: 'bgp-guide-intro' }, t('aboutIntro')),
        React.createElement('div', { key: 'features', className: 'bgp-features' }, [
          ['read', 'feat1Title', 'feat1Desc'],
          ['themes', 'feat2Title', 'feat2Desc'],
          ['code', 'feat3Title', 'feat3Desc'],
          ['local', 'feat4Title', 'feat4Desc'],
        ].map(([id, title, desc]) => React.createElement('div', { key: id, className: 'bgp-feature' }, [
          React.createElement('div', { key: 't', className: 'bgp-feature-title' }, [
            React.createElement('span', { key: 'dot', className: 'bgp-feature-dot' }),
            t(title),
          ]),
          React.createElement('p', { key: 'd', className: 'bgp-feature-desc' }, t(desc)),
        ]))),
        React.createElement('div', { key: 'usageTitle', className: 'bgp-card-title', style: { marginBottom: '8px' } }, t('usageTitle')),
        React.createElement('ol', { key: 'steps', className: 'bgp-steps' }, [1, 2, 3, 4, 5].map((n) => React.createElement('li', { key: n, className: 'bgp-step' }, t('usage' + n)))),
      ]);

      const previewCard = React.createElement('div', { className: 'bgp-card' }, [
        React.createElement('div', { key: 'head', className: 'bgp-card-head' }, [
          React.createElement('div', { key: 'title' }, [
            React.createElement('div', { key: 'l1', className: 'bgp-card-title' }, t('previewTitle') + ' · ' + t('style_' + prefs.style) + ' · ' + t('mode_' + prefs.mode)),
            React.createElement('div', { key: 'l2', className: 'bgp-card-desc' }, t('badgeLocal')),
          ]),
          React.createElement('div', { key: 'actions', className: 'bgp-card-actions' }, [statusBadge, actionButton]),
        ]),
        React.createElement(Preview, { key: 'preview', t, palette, styleName: t('style_' + prefs.style), modeLabel: t('mode_' + scheme) }),
      ]);

      const stylesCard = React.createElement('div', { className: 'bgp-card' }, [
        React.createElement('div', { key: 'head', className: 'bgp-card-head' }, [
          React.createElement('div', { key: 'copy' }, [
            React.createElement('div', { key: 'title', className: 'bgp-card-title' }, t('stylesTitle')),
            React.createElement('div', { key: 'desc', className: 'bgp-card-desc' }, t('stylesDesc')),
          ]),
        ]),
        React.createElement('div', { key: 'grid', className: 'bgp-grid', role: 'radiogroup', 'aria-label': t('stylesTitle') }, STYLES.map((style) => React.createElement(StyleCard, {
          key: style.id,
          t,
          style,
          checked: active && prefs.style === style.id,
          onSelect: selectStyle,
        }))),
      ]);

      const customizeCard = React.createElement('div', { className: 'bgp-card' }, [
        React.createElement('div', { key: 'head', className: 'bgp-card-head' }, [
          React.createElement('div', { key: 'copy' }, [
            React.createElement('div', { key: 'title', className: 'bgp-card-title' }, t('customizeTitle')),
            React.createElement('div', { key: 'desc', className: 'bgp-card-desc' }, t('customizeDesc')),
          ]),
        ]),
        field('mode', t('modeTitle'), null, modeControl),
        field('depth', t('depthTitle'), null, depthControl),
        field('borders', t('borderTitle'), null, borderControl),
        field('accent', t('accentTitle'), null, accentControl),
        field('syntax', t('syntaxTitle'), null, syntaxControl),
        field('codeSize', t('codeSizeTitle'), t('codeSizeDesc'), sizeControl),
      ]);

      const backupCard = React.createElement('div', { className: 'bgp-card' }, [
        React.createElement('div', { key: 'head', className: 'bgp-card-head' }, [
          React.createElement('div', { key: 'copy' }, [
            React.createElement('div', { key: 'title', className: 'bgp-card-title' }, t('backupTitle')),
            React.createElement('div', { key: 'desc', className: 'bgp-card-desc' }, t('backupDesc')),
          ]),
        ]),
        React.createElement('div', { key: 'actions', className: 'bgp-row' }, [
          React.createElement('button', { key: 'export', type: 'button', className: 'bgp-btn', onClick: onExport }, t('exportConfig')),
          React.createElement('button', {
            key: 'import',
            type: 'button',
            className: 'bgp-btn',
            onClick: () => fileRef.current?.click(),
          }, t('importConfig')),
          React.createElement('input', {
            key: 'file',
            ref: fileRef,
            type: 'file',
            accept: 'application/json,.json',
            className: 'bgp-visually-hidden',
            tabIndex: -1,
            'aria-hidden': 'true',
            onChange: onImportFile,
          }),
          React.createElement('button', { key: 'reset', type: 'button', className: 'bgp-btn', onClick: onReset }, t('resetConfig')),
          message ? React.createElement('span', { key: 'msg', className: 'bgp-msg', 'data-kind': message.kind, role: 'status' }, message.text) : null,
        ]),
      ]);

      const footer = React.createElement('div', { className: 'bgp-footer' }, [
        React.createElement('span', { key: 'count' }, t('footerCount').replace('{count}', String(Object.keys(TOKENS).length))),
        React.createElement('span', { key: 'local' }, 'Bean Green Theme · v0.4.0'),
      ]);

      return React.createElement(React.Fragment, null, [
        React.createElement('style', { key: 'css' }, CSS),
        React.createElement('div', { key: 'root', className: 'bgp-root' }, [hero, guideCard, previewCard, stylesCard, customizeCard, backupCard, footer]),
      ]);
    }

    // Extra copy used inside the code preview only.
    DICTIONARIES.zh.footerShort = '165 个令牌 · WCAG AA';
    DICTIONARIES.en.footerShort = '165 tokens · WCAG AA';

    function ThemeIcon({ size = 16, active = false }) {
      return React.createElement('svg', {
        width: size,
        height: size,
        viewBox: '0 0 24 24',
        fill: 'none',
        'aria-hidden': 'true',
        style: { display: 'block', color: 'currentColor', opacity: active ? 1 : 0.85 },
      }, [
        React.createElement('path', {
          key: 'leaf',
          d: 'M20 4C11 4 5 8 5 15c0 2.3 1.4 4.2 3.6 5C12 17 16 12 19 7',
          stroke: 'currentColor',
          strokeWidth: 1.7,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
        }),
        React.createElement('path', {
          key: 'stem',
          d: 'M4 20c3-5 7-8 11-10',
          stroke: 'currentColor',
          strokeWidth: 1.7,
          strokeLinecap: 'round',
        }),
      ]);
    }

    const plugin = {
      inject: ['theme', 'slots', 'locale'],
      apply(ctx) {
        state.ctx = ctx;
        boundT = ctx.locale.bind(NS);
        state.prefs = readPrefs();
        state.snapshot = ctx.theme.getTheme();
        state.mq = typeof window !== 'undefined' && typeof window.matchMedia === 'function'
          ? window.matchMedia('(prefers-color-scheme: dark)')
          : null;
        state.sysDark = state.mq ? Boolean(state.mq.matches) : false;
        state.lastFontsSig = JSON.stringify(state.snapshot?.fontSizes ?? {});
        state.graceUntil = Date.now() + 2500;
        state.overlayKey = null;
        state.active = false;

        ctx.effect(
          () => ctx.locale.register(NS, DICTIONARIES),
          'bean-green-theme: dictionaries',
        );

        // Register every style and scheme as a real theme in the host theme system.
        ctx.effect(() => {
          const disposers = [];
          for (const style of STYLES) {
            for (const scheme of SCHEMES) {
              disposers.push(ctx.theme.register({
                id: themeId(style.id, scheme),
                colorScheme: scheme,
                tokens: buildThemeTokens(style.id, scheme),
              }));
            }
          }
          return () => {
            releaseOverlay();
            for (const dispose of disposers.reverse()) {
              try {
                dispose();
              } catch {
                // ignore
              }
            }
          };
        }, 'bean-green-theme: registered themes');

        ctx.slots.inject('settings.section', () => ctx.slots.register({
          name: 'settings.section',
          id: 'bean-green',
          order: 90,
          label: () => boundT('nav'),
          locale: NS,
        }, Section));

        ctx.slots.inject('settings.section.icon', () => ctx.slots.register({
          name: 'settings.section.icon',
          id: 'bean-green',
        }, ThemeIcon));

        ctx.effect(() => {
          const offChange = ctx.on('theme/change', handleThemeChange);
          const onScheme = () => {
            if (!state.mq) return;
            state.sysDark = Boolean(state.mq.matches);
            if (state.active && state.prefs.mode === 'auto') reassert();
            syncSyntax();
            notify();
          };
          const onStorage = (event) => {
            if (event.key !== STORAGE_KEY && event.key !== LEGACY_KEY) return;
            const next = readPrefs();
            state.prefs = next;
            if (state.ctx) {
              const current = state.ctx.theme.getTheme().preference;
              if (next.active) {
                const wanted = wantedThemeId();
                if (!isOurPref(current) || current !== wanted) {
                  state.active = true;
                  try {
                    state.ctx.theme.setTheme(wanted);
                  } catch {
                    state.active = false;
                  }
                }
              } else if (state.active) {
                state.active = false;
                try {
                  state.ctx.theme.setTheme(state.lastBuiltIn || 'system');
                } catch {
                  // ignore
                }
              }
              syncOverlay();
              syncSyntax();
            }
            notify();
          };
          if (state.mq && typeof state.mq.addEventListener === 'function') state.mq.addEventListener('change', onScheme);
          if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') window.addEventListener('storage', onStorage);
          return () => {
            try { offChange?.(); } catch { /* ignore */ }
            if (state.mq && typeof state.mq.removeEventListener === 'function') state.mq.removeEventListener('change', onScheme);
            if (typeof window !== 'undefined' && typeof window.removeEventListener === 'function') window.removeEventListener('storage', onStorage);
          };
        }, 'bean-green-theme: runtime listeners');

        // Restore the user's chosen theme (third-party theme ids are not durable
        // in the host settings schema, so the choice lives in localStorage).
        if (state.prefs.active) {
          const preference = state.snapshot?.preference;
          if (isOurPref(preference)) {
            state.active = true;
          } else if (isBuiltInPref(preference) || preference === undefined) {
            if (isBuiltInPref(preference)) state.lastBuiltIn = preference;
            state.active = true;
            try {
              ctx.theme.setTheme(wantedThemeId());
            } catch {
              state.active = false;
            }
          } else {
            // A different third-party theme is active; do not fight it.
            state.active = false;
          }
        } else if (isOurPref(state.snapshot?.preference)) {
          state.active = true;
        }

        syncOverlay();
        syncSyntax();
        clearBootPaint();
        notify();

        ctx.effect(() => () => {
          releaseOverlay();
          try { document?.getElementById?.(SYNTAX_STYLE_ID)?.remove?.(); } catch { /* ignore */ }
          try { document?.documentElement?.removeAttribute?.('data-bean-green-active'); } catch { /* ignore */ }
          state.ctx = null;
          state.active = false;
        }, 'bean-green-theme: cleanup');
      },
    };

    // Test-only hooks; never installed on the real window object.
    if (typeof globalThis !== 'undefined' && globalThis.__BEAN_GREEN_TEST__) {
      globalThis.__BEAN_GREEN_INTERNALS__ = {
        TOKENS,
        STYLES,
        MODES,
        SCHEMES,
        DEPTH_PRESETS,
        BORDER_PRESETS,
        ACCENTS,
        SYNTAX,
        SYNTAX_IDS,
        HOST_SHIKI,
        DICTIONARIES,
        DEFAULTS,
        state,
        buildPalette,
        buildThemeTokens,
        themeId,
        parseThemeId,
        normalizePrefs,
        readPrefs,
        applyPrefs,
        deactivateTheme,
        resetDefaults,
        importConfig,
        exportPayload,
        setCodeFontSize,
        syntaxFor,
        relativeLuminance,
        parseColor,
      };
    }
    return plugin;
  },
});
