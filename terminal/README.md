# 豆沙绿 · macOS Terminal 主题

跟随本仓库插件（`@local/bean-green-theme`，DSH 工作区主题）的豆沙绿配色，给 **macOS 自带 Terminal.app** 做的同款主题。浅色为默认（高对比度版），另附一套同色系深色版。

![预览](preview.png)

## 已完成的配置

- `豆沙绿.terminal` 已导入 Terminal.app，并设为 **Default Window Settings** 与 **Startup Window Settings**；
- 已把当前最前面的终端窗口切换到 `豆沙绿`；
- 描述文件里同时保留了旧版浅色配置 `豆沙绿旧版`，不需要时在 Terminal → 设置 → 描述文件里选中它点 `−` 删除即可。

## 文件

| 文件 | 用途 |
| --- | --- |
| `豆沙绿.terminal` | Terminal.app 浅色高对比度主题（已安装为默认） |
| `豆沙绿·暗.terminal` | Terminal.app 深色同款（可选，未导入） |
| `豆沙绿.itermcolors` | iTerm2 浅色预设 |
| `豆沙绿·暗.itermcolors` | iTerm2 深色预设 |
| `palette.json` | 唯一的配色来源（生成脚本都读它） |
| `preview.png` | 浅色 / 深色效果图 |
| `build_terminal_profiles.swift` | 由 `palette.json` 生成 `.terminal` |
| `gen_itermcolors.py` | 由 `palette.json` 生成 `.itermcolors` |
| `render_preview.py` | 生成 `preview.png` |
| `backup/Terminal-before-import.plist` | 第一次改动前的 Terminal 偏好备份（用于回滚） |

## 配色（高对比度版）

浅色 `豆沙绿`：背景 `#E9F1E0`、正文 `#1E2B19`、粗体 `#16210F`、光标 `#36622D`、选区 `#A9CC93`（选中文字 `#1B2716`）、字体 Menlo 14。
深色 `豆沙绿·暗`：背景 `#10150D`、正文 `#DCEAD3`、粗体 `#F0F7EB`、光标 `#A8C79B`、选区 `#2B3622`、字体 Menlo 14。

16 色 ANSI（浅色 / 深色）：

| 角色 | 浅色 | 对比度 | 深色 |
| --- | --- | --- | --- |
| black | `#26331F` | 11.5 | `#3A4533` |
| red | `#94403A` | 5.9 | `#D07A70` |
| green | `#3E6B33` | 5.4 | `#86B47A` |
| yellow | `#6B571B` | 6.0 | `#C9B97A` |
| blue | `#33576B` | 6.7 | `#7FA3AE` |
| magenta | `#653D52` | 7.7 | `#B08BA0` |
| cyan | `#31635A` | 5.9 | `#7FB3AA` |
| white | `#5A6A51` | 5.0 | `#D7E8CE` |
| brightBlack | `#4E5D46` | 6.1 | `#6C7A64` |
| brightRed | `#7E2F26` | 7.8 | `#E08A84` |
| brightGreen | `#2C5822` | 7.2 | `#A8C79B` |
| brightYellow | `#57470F` | 7.8 | `#DCCB8E` |
| brightBlue | `#264A5E` | 8.2 | `#9FBFCA` |
| brightMagenta | `#552F44` | 9.7 | `#C7A3B6` |
| brightCyan | `#24544B` | 7.4 | `#9ECCC3` |
| brightWhite | `#404E38` | 7.7 | `#F2F8ED` |

对比度（WCAG，相对各自背景）：浅色正文 12.8:1、粗体 14.4:1，全部 ANSI ≥ 5.0:1；深色正文 14.8:1，全部 ANSI ≥ 4.0:1。

与第一版的取舍：浅色背景不适合“更亮=强调”，所以 bright 系列改成了更饱和、更深的版本（仍与 normal 区分）；`white` / `brightWhite` 从接近背景的纸色改成了可读的灰绿（5.0 / 7.7），避免某些程序用白字时看不见；选中区加深（相对背景 1.54:1，但仍能一眼分辨），字号从 13 提到 14。

## 重新生成

```sh
cd terminal
swift build_terminal_profiles.swift palette.json .   # 两个 .terminal
python3 gen_itermcolors.py                            # 两个 .itermcolors
python3 render_preview.py                             # preview.png
```

`.terminal` 以 `~/Library/Preferences/com.apple.Terminal.plist` 里当前的默认描述文件为底稿，只替换名称、颜色与字体，窗口尺寸、Shell 行为等保持不变。字体大小与颜色都来自 `palette.json`（`fontSize` 字段）。

## 手动安装（换台机器 / 重装）

- Terminal.app：双击 `.terminal`，或 Terminal → 设置 → 描述文件 → 右下角“导入…”。随后选中 `豆沙绿`，点“默认”。
- 深色版：同样方式导入 `豆沙绿·暗.terminal` 即可，不影响当前默认。
- iTerm2：设置 → Profiles → Colors → Color Presets → Import，选 `.itermcolors`。

## 回滚

1. Terminal → 设置 → 描述文件，选中 `Dracula`（或原来用的），点“默认”；
2. 或者精确恢复第一次改动前的偏好：

```sh
defaults import com.apple.Terminal terminal/backup/Terminal-before-import.plist
```

注意：第 2 步会覆盖导入之后在 Terminal 里做的偏好调整。
若只想删掉本主题，在设置里选中 `豆沙绿` 和 `豆沙绿旧版` 点 `−` 即可。
