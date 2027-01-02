# Changelog

All notable changes to Bean Green (豆沙绿) are documented here. Version numbers follow [SemVer](https://semver.org/).

## [0.3.1] — 2027-01-02

### Fixed
- 发布包中的客户端模块 ID 现与公共包名一致（`better-green`），修复从 npm / 插件市场安装后被 DSH 拒绝加载的问题；本地开发链接仍使用私有身份 `@local/bean-green-theme`。
- 打包脚本会自动改写并校验客户端模块 ID，避免发布产物再次出现名称不匹配。

## [0.3.0] — 2026-12-31

### Added
- 设置页内置中英文「认识豆沙绿 / Meet Bean Green」介绍卡片：说明五大特性与五步使用方式，界面文案随 DSH 语言（简体中文 / English）切换。
- 完整的中英文 `meta.description`（能力 + 使用方法 + 存储位置与限制），可直接用于插件市场详情。
- `docs/feature.svg`：符合官方插件详情规范的 640×360 自包含、无文字特性图；`DETAIL.md` 与 `DETAIL.zh.md` 精简为各自一行图片。
- 发布流程：`scripts/release-check.mjs` 预检、`scripts/release-pack.mjs` 生成可发布 tarball 与 `release-manifest.json`（含文件清单、sha256），以及 [RELEASE.md](RELEASE.md) 检查清单。
- `engines.dsh = ^0.4.0-rc.2` 兼容性声明。

### Changed
- 本地私有包版本升级至 0.3.0；公共发布包名与仓库名确定为 `better-green`（仓库 `y-Adrian/better-green`，由打包脚本改写）。
- 设置页页脚版本标识更新为 v0.3.0。

## [0.2.0] — 2026-12-31

### Added
- 5 套风格（豆沙绿 / 青瓷 / 黛青 / 茶白 / 雾灰）× 浅深色 = 10 款经 `ctx.theme.register()` 注册的主题，自动让位 / 重新接管内置外观。
- 完整个性化：明暗模式、画布层次、描边力度、7 个强调色 + 自定义色、4 套语法配色、代码字号 10–16 px。
- 专属双语设置页（实时预览、风格画廊、备份 / 恢复默认）与 JSON 导出导入、多窗口同步。
- `index.js` Host 半边首屏预绘制注入，消除刷新闪白 / 闪黑。
- 自动化测试 21 项（对比度 15,120 组、运行时、Host 注入）。

## [0.1.0]

### Added
- 初始豆沙绿主题（浅色 / 深色令牌覆盖）、设置行入口与配套终端主题。
