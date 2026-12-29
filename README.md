# 风铃物语 · 林间回响

[**开始冒险**](https://azzinoths0905.github.io/windbell-rpg/)

村口的风铃不见了。跟村长松伯打个招呼，过木桥，穿过萤光林，找回熟悉的铃声。

这是一款中文像素风单人 RPG。地图上能看到魔物，接触后进入第一人称回合制战斗。敌人蓄力时可以防御，下一回合的攻击或咒术也会增强。

![风铃村](preview/village.png)

## 怎么玩

点击地面移动，点击人物对话。点击任务栏可以自动前往当前目标。手机上也可以使用屏幕方向键和 A 键。

| 按键 | 作用 |
| --- | --- |
| WASD 或方向键 | 移动、选择指令 |
| 空格、Z 或 Enter | 交互、确认 |
| Esc 或 X | 菜单、返回 |
| Q | 前往任务目标 |
| B | 打开行囊 |
| M | 开关声音 |
| F | 切换全屏 |

进度自动保存在当前浏览器中。网页版与离线文件分别存档。

![荆冠鹿王战斗](preview/boss.png)

## 本地运行与发布

直接用浏览器打开 `docs/index.html` 即可离线游玩。

游戏逻辑和像素绘制代码放在 `src/`，配乐和字体放在 `assets/`。修改后在仓库根目录运行以下命令，使用 Node.js 生成单文件版本，无需安装额外依赖。

```sh
node build.mjs
```

将源码和更新后的 `docs/index.html` 一起提交到 `main` 分支。GitHub Pages 从该分支的 `/docs` 目录发布。

## 素材

场景、角色和战斗特效使用 Canvas 绘制。探索和战斗配乐由 OpenAI Sound 生成。中文字体使用 [Fusion Pixel Font](https://github.com/TakWolf/fusion-pixel-font) 12px 简体中文比例版，遵循 [SIL Open Font License 1.1](assets/fonts/LICENSE)。
