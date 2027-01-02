# 发布流程 / Release Guide

> 当前状态：`0.5.0` 已在本地完成验证并发布到 GitHub（`v0.5.0` 标签与 Release），GitHub Pages 已同步更新；npm 上 latest 仍为 `0.3.1`（`0.4.0` 与 `0.5.0` 发布需交互输入 OTP），待发布后补记。社区目录 `awesome-dsh-plugin` 的收录 PR 正在审阅。本地源码包的 `package.json` 仍是 `@local/bean-green-theme` 且 `private: true`，保证已链接的 desktop profile 不受影响，也不会被误发布。

## 发布前状态

1. **包名**：`better-green`（npm latest 为 `0.3.1`，待发布 `0.5.0`，发布账号 `adrian-tobar`）。
2. **仓库**：`y-Adrian/better-green`（公开仓库，已推送 `main` 与 `v0.5.0` 标签并创建 Release）。
3. **作者**：`Adrian <zhaoxu7263@163.com>`（git 全局配置，已设为打包默认值）。
4. **npm 登录**：本机 `npm whoami` 返回 `adrian-tobar`；发布需在交互终端输入一次性验证码（OTP）。

## 一键预检 + 打包

```bash
cd /Users/debris/Documents/deepseek-harness/theme
npm run release:check
npm run release:pack   # 默认 better-green / y-Adrian/better-green / Adrian <zhaoxu7263@163.com>
```

`release:check` 会检查：

- 必需文件（`client.js`、`index.js`、`cordis.patch.yml`、LICENSE、README、中英文 locale、详情文档与图片）齐全，MIT 许可、`engines.dsh = ^0.4.0-rc.2`、`dsh.bundle.patch`、`exports` 与 `files` 声明正确；
- 中英文 `meta.title` / `meta.description`（纯文本、长度合理、含特性与用法）与 `meta.detail` 指向正确；
- 按官方 `plugin-details.md` 规则校验 `docs/DETAIL*.md`：**恰好一行图片**；特性图 `docs/feature.svg` 为 640×360 `viewBox`、≤1 MiB、无文字 / 字体 / 脚本 / 外链；
- `node --check` 语法检查与全部自动化测试通过。

`release:pack` 会先自动重跑预检，然后在 `dist/.stage/` 生成一份发布副本：移除 `private`、`scripts` 与 `tests`，写入 `publishConfig: { access: public }`、`author`、`repository`、`homepage`、`bugs`，并把 `cordis.patch.yml` 的插入名从 `'@local/bean-green-theme'` 改写为公共包名；随后调用 `npm pack` 输出 `dist/<name>-<version>.tgz` 以及 `dist/release-manifest.json`（文件名、大小、文件清单、sha256、下一步命令）。本步骤**不会发布**。

## 发布到 npm

```bash
npm login
npm whoami   # 应返回 npm 账号名 adrian-tobar
npm publish ./dist/better-green-0.5.0.tgz --access public
npm view better-green version
npm view better-green dist.shasum dist.integrity
```

- 首次发布若 npm 账号未开启 2FA，按提示完成一次性密码验证；若需要，先在 npm 网站为账号开启 2FA。
- 发布 tarball 已包含全部运行所需文件；不要直接把本地目录 `npm publish`（会被 `private` 拦住，也缺少公共元数据）。
- 验证 tarball 内容：`tar -tzf dist/better-green-0.5.0.tgz`，应包含 `package/index.js`、`package/client.js`、`package/cordis.patch.yml`、`package/locale/*.json`、`package/docs/*`、`package/icon.svg`、`package/README.md`、`package/LICENSE`，且不包含 `tests/`、`scripts/`。

## 发布后验证

1. 在一个干净的 DSH profile 中从市场安装（或按官方插件安装方式安装 `better-green`），确认插件出现在「设置 → 插件」，且设置页出现「豆沙绿 / Bean Green」。
2. 切换 5 套风格的浅 / 深色，确认 10 款主题均在「设置 → 外观」中可见、可切换，且刷新后保持、无首屏闪烁。
3. 核对中英文界面（分别将 DSH 语言设为中文 / English）下的介绍卡片、按钮与提示均为对应语言。
4. 验证 JSON 导出 / 导入、恢复默认、多窗口同步、切换内置外观后自动让位与重新启用。
5. 打开浏览器开发者工具 Network 面板确认无外部网络请求；卸载插件确认恢复宿主默认外观。

## 仓库与 Release

```bash
git init && git add -A && git commit -m "release: bean green theme v0.5.0"
git branch -M main && git remote add origin git@github.com:y-Adrian/better-green.git
git push -u origin main
git tag -a v0.5.0 -m "Better Green v0.5.0" && git push origin v0.5.0
```

在 GitHub 创建 Release（选 `v0.5.0`，附上 `dist/release-manifest.json` 与 tarball，或仅说明 npm 版本）。`README.md` 中的预览图会随仓库公开展示。

## 提交到社区市场（dsh-market / awesome-dsh-plugin）

dsh-market 使用社区目录 `awesome-dsh-plugin` 作为插件注册表，市场会定期同步。发布 npm 并公开 GitHub 仓库后：

1. Fork `https://github.com/awesome-dsh-plugin/awesome-dsh-plugin`。
2. 在仓库的插件列表中按现有格式新增一条（`name` 使用公共 npm 包名 `better-green`，`repository` 指向公开 GitHub 仓库，描述可参考本包英文 `meta.description`，分类选择主题 `theme`）。
3. 提交 PR，说明：豆沙绿主题，5 套风格 × 浅深色 10 款注册主题，165 令牌，WCAG AA 对比度校验，中英文设置页与介绍，纯本地、无闪烁首屏。
4. 合并后等待市场同步（通常约一天），在 dsh-market 的「主题」分类即可搜索「Bean Green」或「豆沙绿」安装。

## 版本升级（后续）

1. 更新 `package.json` 的 `version`、`CHANGELOG.md`，必要时同步 `client.js` 页脚版本与 `docs/preview.svg` 版本标注。
2. `npm test` → `npm run release:pack ...` → `npm publish ./dist/<name>-<new>.tgz --access public`。
3. `git commit`、打 tag `v<version>`、推送并创建 GitHub Release。

## 回滚 / 撤销

- npm 发布后 72 小时内可 `npm unpublish better-green@0.5.0`（或对具体版本 `npm deprecate` 提示升级）；无法直接重发相同版本号，修复后请升级 patch 版本。
- 本地开发链接不受发布影响；`dist/` 为生成产物，可安全删除后重新打包。
