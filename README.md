# 豆沙绿 · Better Green Theme

A first-party-quality theme bundle for the DeepSeek Harness (DSH) Web GUI.  
Soft bean-paste green, tuned for long reading sessions — now with the feature set expected from mainstream DSH theme plugins.

在线主页 / Website: [https://y-adrian.github.io/better-green/](https://y-adrian.github.io/better-green/)

![Bean Green theme preview](docs/preview.svg)

## 简介 / Overview

**豆沙绿（Bean Green）** 是一套为长时间阅读与编码设计的工作区主题：以低刺激的豆沙绿为底，5 套风格 × 浅色 / 深色共 **10 款注册主题**，165 个设计令牌，15,120 组文字与背景对比度全部达到 **WCAG AA**（实测最低 4.58:1）。内置双语设置控制台、实时预览、个性化微调、JSON 配置备份、多窗口同步与无闪烁首屏；纯本地运行，不发起任何网络请求。

**Bean Green** is a workspace theme for long reading and coding sessions: a low-glare bean-paste green base, five styles × light/dark = **10 registered themes**, 165 design tokens, and all 15,120 text/background contrast pairs at **WCAG AA** (measured minimum 4.58:1). It ships a bilingual settings console, live preview, personalization controls, JSON backup, multi-window sync and a flash-free first paint — fully local, with zero network requests.

### 快速上手 / Quick start

1. 打开 **设置 → 豆沙绿**（左侧导航的叶子图标），本页即主题控制台。
2. 在 **风格** 画廊点选任意风格即可立即启用；顶部卡片显示当前状态与实时预览。
3. 在 **个性化** 中按需调整明暗模式、画布层次、描边力度、强调色、代码配色与代码字号。
4. 点 **切回内置外观** 停用；也可在内置 **设置 → 外观** 选择浅色 / 深色 / 跟随系统，豆沙绿会自动让位。
5. 在 **配置与备份** 导出 / 导入 JSON，或一键恢复默认。

> The settings page is fully localized (简体中文 / English) and follows the DSH UI language. Appearance preferences are saved in this browser's `localStorage`; the code font size is saved to the current profile by the DSH theme service. Removing the plugin restores the host defaults.

## 功能特性 / Features

| 能力 | 说明 |
| --- | --- |
| **5 套风格 × 2 种明暗 = 10 款注册主题** | `bean 豆沙绿` · `celadon 青瓷` · `slate 黛青` · `tea 茶白` · `mist 雾灰`。每款主题都通过 `ctx.theme.register()` 注册为宿主认得的真正主题，而非仅仅覆盖 CSS 变量。 |
| **实时切换** | 点击风格卡片或调整明暗模式，整个工作区立即重绘；在「设置 → 外观」里切换到内置浅色 / 深色 / 跟随系统时，豆沙绿自动让位并记住你的选择。 |
| **WCAG AA 对比度保证** | 165 个设计令牌。5 风格 × 3 层次 × 3 描边 × 7 强调色 × 2 明暗 × 24 组文字 / 背景对，共 **15,120 组**，全部 ≥ 4.5:1（实测最低 4.58:1）；风格色相旋转保持相对亮度，因此任意风格色相都不牺牲对比度。 |
| **完整个性化** | 明暗模式（跟随系统 / 浅色 / 深色）、画布层次（清浅 / 标准 / 幽深）、描边力度（柔和 / 标准 / 清晰）、7 个预设强调色 + 自定义任意强调色、4 套代码配色（默认 / 林间 / 鲜亮 / 墨韵）、代码字号 10–16 px。 |
| **专属设置页** | 在设置导航中新增「豆沙绿」页面：实时预览卡片、风格画廊、个性化控件、配置备份与恢复。支持中 / 英双语。 |
| **代码配色** | 在宿主 Shiki 默认配色之上提供三套经过对比度校验的语法着色（林间 / 鲜亮 / 墨韵），随主题明暗自动切换。 |
| **无闪烁首屏** | Host 半边通过 `webserver/index-inject` 注入一段极小的预绘制脚本，在页面第一帧就用已保存的豆沙绿底色绘制画布，避免刷新时先闪白/闪黑；客户端激活后自动解除。 |
| **配置导出 / 导入 / 恢复默认** | 一键导出 JSON，可在其他浏览器或设备导入；恢复默认会同时恢复风格、模式与代码字号。配置只保存在本机 `localStorage`，无任何网络请求、无遥测。 |
| **多窗口 / 跨标签页同步** | 通过 `storage` 事件实时同步其他窗口的偏好变更。 |
| **与第三方主题和平共处** | 当其他主题插件接管（成为当前激活主题）时自动让位，不与其争抢；用户可随时从设置页重新启用。 |
| **可卸载干净** | 所有注册、样式、事件监听都在 Cordis effect 中登记，卸载时移除全部主题与注入样式。 |

## 安装 / Install

本仓库已是本地链接插件（`link:` 依赖）并写入 `~/.dsh/profiles/desktop/package.json` 的 `dsh.profile.bundles`。修改代码后重启 DSH 应用（或重载插件）即可生效。

在其他 profile 中安装时，可在对应 profile 的 `package.json` 添加：

```json
{
  "dependencies": { "@local/bean-green-theme": "link:/Users/debris/Documents/deepseek-harness/theme" },
  "dsh": { "profile": { "bundles": ["...", "@local/bean-green-theme"] } }
}
```

## 使用 / Usage

设置页顶部的 **认识豆沙绿 / Meet Bean Green** 卡片会在中文与英文界面下分别介绍核心特性（可读性、10 款注册主题、代码配色、无闪烁与纯本地）和五步使用方式；页面其余控件的文案同样随 DSH 界面语言切换。

> 首次安装后默认启用「豆沙绿 · 跟随系统」。在「设置 → 外观」选择内置浅色 / 深色 / 跟随系统即可关闭它；再次点击「应用此主题」即可重新启用。

![Five styles — light and dark](docs/styles.svg)

## 发布 / Release

本地安装身份保持为私有链接包 `@local/bean-green-theme`（`private: true`，不会误发布，也不影响已链接的 desktop profile）。发布产物由脚本在 `dist/` 中单独生成，默认公共包名为 `better-green`（GitHub 仓库 `y-Adrian/better-green`）：

```bash
npm run release:check                      # 预检：元数据、双语 meta、详情单图规则、640×360 特性图、语法与全部测试
npm run release:pack
# → dist/better-green-0.3.1.tgz + dist/release-manifest.json（含文件清单与 sha256）

npm login                                  # 需要已登录 npm 且该包名 / scope 归你所有
npm publish ./dist/better-green-0.3.1.tgz --access public
npm view better-green version      # 确认已上架
```

发布脚本会为产物：移除 `private`、写入 `publishConfig.access = public`、注入 `repository / homepage / bugs` 与作者、剔除 `tests` 与 `scripts`、并把 `cordis.patch.yml` 中的插入名改写为公共包名，使生成的 tarball 可直接安装。完整检查清单（GitHub 仓库、npm 2FA、首次验证、GitHub Release、提交 `awesome-dsh-plugin` 收录）见 [RELEASE.md](RELEASE.md)，版本记录见 [CHANGELOG.md](CHANGELOG.md)。

> 发布说明：npm 发布启用了 2FA 时，`npm publish` 会在交互终端提示输入一次性验证码（或传 `--otp=<code>`）；请使用以 `./` 开头的 tarball 路径，避免 npm 把相对路径误解析为 git 地址。

## 兼容性 / Compatibility

- DSH Web GUI 0.4.0-rc.2 及使用相同 `ui-theme` 主题服务的版本（`package.json` 声明 `engines.dsh = ^0.4.0-rc.2`）。
- 依赖宿主公开的 `theme`、`slots`、`locale` 客户端服务与 `webserver/index-inject` Host 事件；不访问内部私有模块。
- 主题只负责界面配色；macOS Terminal.app / iTerm2 的配套主题仍位于 [`terminal/`](terminal/README.md)。

## 开发与测试 / Development & Tests

```bash
node --check client.js && node --check index.js
npm test        # node --test tests/*.test.mjs
```

- `tests/contrast.test.mjs`：全部风格 / 层次 / 描边 / 强调色（含自定义色）与 4 套代码配色的 WCAG AA 对比度、主题注册完整性、中英词条一致性。
- `tests/runtime.test.mjs`：使用 mock DSH 服务验证注册、恢复、切换、让位 / 重新接管、代码字号 adoption 重断言、跨窗口 storage、导入导出与恢复默认、卸载清理。
- `tests/host.test.mjs`：验证预绘制样式 / 脚本的正确注入与首屏绘制逻辑。

## 文件结构 / Layout

```
client.js          客户端主题包（主题注册、调色板、设置页、运行时）
index.js           Host 半边（首屏预绘制注入）
cordis.patch.yml   插件插入声明
locale/            插件元信息（en / zh）
docs/              插件详情页文档、单图特性图与预览图
scripts/           发布预检与 tarball 打包脚本
tests/             node:test 测试
terminal/          配套 macOS Terminal.app / iTerm2 主题与说明
RELEASE.md         发布流程与检查清单
CHANGELOG.md       版本记录
```

## License

MIT © 2026 Bean Green Theme contributors
