<div align="center">

# 🎮 GameSkill — AI 游戏手感与多引擎工程 Agent Skills

**告别 AI 写游戏“像砍空气、像 PPT、立绘一动就崩”——给 Claude Code、Codex、Cursor、Antigravity 装上真正的 2D 角色管线、3A 手感与多引擎工程规范。**

[**English**](./README.md) · [**简体中文**](./README.zh-CN.md) · [**🥊 角色动画 1.3（10 种画风试玩）**](https://gameskill.dev/zh/game-character-skill?utm_source=github&utm_medium=character_hero_zh&utm_campaign=awesome-game-skill) · [**🧠 GameBrain 60 审计**](https://gameskill.dev/zh/game-brain?utm_source=github&utm_medium=readme&utm_campaign=awesome-game-skill) · [**🎨 GameStyle 着色器**](https://gameskill.dev/zh/styles?utm_source=github&utm_medium=readme&utm_campaign=awesome-game-skill) · [**🕹️ 40 个 60fps/3D 实验台**](https://gameskill.dev/zh/labs?utm_source=github&utm_medium=readme&utm_campaign=awesome-game-skill)

[![免费 Skills](https://img.shields.io/badge/免费开源_Skills-49-10b981?style=flat-square)](#仓库内全部-49-个免费-skill-一览)
[![角色训练场](https://img.shields.io/badge/Game_Character_1.3-10_画风实时试玩-b6f23b?style=flat-square)](https://gameskill.dev/zh/game-character-skill?utm_source=github&utm_medium=character_hero_zh&utm_campaign=awesome-game-skill)
[![60fps 在线实验台](https://img.shields.io/badge/60fps_&_3D_交互实验台-40-f59e0b?style=flat-square)](https://gameskill.dev/zh/labs?utm_source=github&utm_medium=readme&utm_campaign=awesome-game-skill)
[![支持引擎](https://img.shields.io/badge/支持引擎-Godot_4_%7C_Unity_C%23_%7C_Web_TS-6366f1?style=flat-square)](https://gameskill.dev/zh/game-feel-skill?utm_source=github&utm_medium=readme&utm_campaign=awesome-game-skill)
[![MIT 协议](https://img.shields.io/badge/开源协议-MIT-22c55e?style=flat-square)](./LICENSE)
[![HOL Guard](https://img.shields.io/endpoint?url=https%3A%2F%2Fhol.org%2Fapi%2Fregistry%2Fbadges%2Fplugin%3Fslug%3Dgdfsdjj145%252Fawesome-game-skill%26metric%3Drelease)](https://hol.org/registry/plugins/gdfsdjj145%2Fawesome-game-skill?utm_source=hol_marketplace&utm_medium=plugins_badge&utm_campaign=plugins&utm_content=gdfsdjj145%2Fawesome-game-skill&ref=plugin-author-16cf633d)

</div>

---

## 🔥 旗舰新王牌：Game Character Skill 1.3（1 张透明 PNG → 6 姿态 Web & Godot 4 战斗角色）

不需要 Spine 绑骨，也不是云端 SaaS——纯本地运行。只给编程 Agent **一张 8-bit 透明 RGBA PNG 立绘 + 一句话**，自动输出零脚底滑步、带 Playwright + Godot 4 自动化验收报告的可玩角色工程。

<p align="center">
  <a href="https://gameskill.dev/zh/game-character-skill?utm_source=github&utm_medium=character_hero_zh&utm_campaign=awesome-game-skill">
    <img src="assets/game-character-10-fighters.png" alt="Game Character Skill 1.3 — 10 种独立游戏画风实时试玩" width="100%">
  </a>
</p>

<table>
  <tr>
    <td align="center" width="50%">
      <a href="https://gameskill.dev/zh/game-character-skill?utm_source=github&utm_medium=character_hero_zh&utm_campaign=awesome-game-skill">
        <img src="assets/game-character-ronin-6poses.jpg" alt="水墨浪客 1 转 6 姿态审核板" width="100%">
      </a>
      <br><b>1 张原画 → 6 个对齐姿态（共基线 + 解剖计数硬门禁）</b><br>
      <sub>Pro 逐帧放大查肢体与每只手的手指数，数量不符强制拦截导出并定点自动返工</sub>
    </td>
    <td align="center" width="50%">
      <a href="https://gameskill.dev/zh/game-character-skill?utm_source=github&utm_medium=character_hero_zh&utm_campaign=awesome-game-skill">
        <img src="assets/game-character-spark-impact.jpg" alt="双钳机甲 Spark 蓄力施法实机画面" width="100%">
      </a>
      <br><b>6×14 弹簧网格 + 长按蓄力施法（Web &amp; Godot 4）</b><br>
      <sub>蓄满射程 +30%、手掌施法点校准，附带 Playwright + Godot 4 Headless 自动验收</sub>
    </td>
  </tr>
</table>

**交付物与硬约束（不画大饼，真实工程边界）：**
- **Free MIT 底座**（[`skills/game-character/`](./skills/game-character/SKILL.md)）：单张 PNG 本地 0px 零滑步形变（`paper` / `slime`）、Web + Godot 4 一键导出与验真脚本，以及全部 **10 位展示角色的待机原画**。
- **Pro 扩展**（[`sprite-asset-pipeline` v1.2.0](https://gameskill.dev/zh/pro/sprite-asset-pipeline?utm_source=github&utm_medium=character_hero_zh&utm_campaign=awesome-game-skill)）：独家提供 **1→6 姿态补全管线（`poses.mjs`）+ 肢体/手指数硬门禁自动返工**、面向 Claude Code / Cursor 的 **零依赖 BYOK 生图脚本（`generate-poses.mjs`，用户自备 `OPENAI_API_KEY` 或 `GEMINI_API_KEY`，模型费自付）**、**6×14 弹簧网格三预设（`knight` / `wuxia` / `mage` 蓄力施法）**，以及 **10 角色全套 50 张 Pro 动作图**。
- **明确约束**：输入仅限 8-bit 非交错透明 RGBA PNG（≤ 4096 px、≤ 16 MiB）；网页端绝不上传原画；一键工程导出面向 **Web 与 Godot 4**（Unity 仅作为独立 `SpringMeshFighter.cs` 源码附带在 Pro 包内）；只做视觉表现层，不侵入宿主游戏逻辑。
- 👉 **[在线零登录试玩全部 10 种画风（Free vs Pro 分屏对比）→](https://gameskill.dev/zh/game-character-skill?utm_source=github&utm_medium=character_hero_zh&utm_campaign=awesome-game-skill)**

### 🧠 同期开源新旗舰（均在本仓库 `skills/` 目录）
- **[`game-brain-60`](./skills/game-brain-60/SKILL.md)**：10 条核心 3A 隐形设计法则 + 零依赖静态工程审计 CLI（`node scripts/audit-game.mjs` 给 Godot/Unity/Web 工程打 0–100 分），完整 60 条五卷工程圣经在 Pro 解锁（[在线体验](https://gameskill.dev/zh/game-brain?utm_source=github&utm_medium=readme&utm_campaign=awesome-game-skill)）。
- **[`game-style-balatro-crt`](./skills/game-style-balatro-crt/SKILL.md)**：小丑牌风格 CRT 着色器 5 件套（WebGL2 `.glsl` + Godot 4 `.gdshader` + Unity `.hlsl` + CSS Token），水墨武侠与赛博 HUD 着色器在 Pro 解锁（[WebGL2 实机台](https://gameskill.dev/zh/styles?utm_source=github&utm_medium=readme&utm_campaign=awesome-game-skill)）。
- **按工具与引擎直达**：[Codex 游戏开发 Skills](https://gameskill.dev/zh/agents/codex) · [Claude Code 游戏开发 Skills](https://gameskill.dev/zh/agents/claude-code) · [Cursor 游戏开发 Skills](https://gameskill.dev/zh/agents/cursor) · [游戏引擎 MCP Server 横评](https://gameskill.dev/zh/mcp) · [两个月 5.9 万行独立肉鸽实战复盘](https://gameskill.dev/zh/blog/2-month-roguelike-deckbuilder-postmortem)。

---

## 为什么要做 GameSkill？

AI 编程助手 3 分钟就能写出能跑的玩法逻辑，但 **95% 的 AI 原型手感僵硬得没法玩**：
- 攻击只有 `hp -= 24`，没有 **65ms 打击顿帧（Hit-Stop）**、受击闪白、创伤震屏与音高微抖音效；
- 跳跃只写 `if (isOnFloor) jump()`，没有 **110ms 土狼时间 + 120ms 跳跃预输入**，悬崖边一半按跳直接被吞；
- 翻滚只改位移不关 **Hurtbox 受击碰撞盒**，迎面滚过 Boss 巨剑照样被空气刀擦死；
- 3D 开放世界不做 **6 平面视锥剔除（Frustum Culling）** 帧率暴跌，肉鸽发牌纯随机连黑 4 把逼退玩家。

本仓库内所有 Skill 全部提炼自真实在研武侠肉鸽《招式武林》工程实践，并在 [**gameskill.dev**](https://gameskill.dev/zh/game-feel-skill?utm_source=github&utm_medium=readme&utm_campaign=awesome-game-skill) 配备 **60fps / 3D 浏览器实时对比沙盒**——**先动手试玩验货，满意再一行命令装进你的仓库。**

---

## ⚡ 一行命令安装（支持所有主流编程 Agent）

### 方式 A — 使用 `skills` CLI 一键拉取（适配 Claude Code / Codex / Cursor / Windsurf / Antigravity）

```bash
# 一键安装全部 49 个免费游戏开发与手感 Skill
npx skills add gdfsdjj145/awesome-game-skill

# 或按需安装旗舰与最新爆款 Skill
npx skills add gdfsdjj145/awesome-game-skill --skill game-character
npx skills add gdfsdjj145/awesome-game-skill --skill game-brain-60
npx skills add gdfsdjj145/awesome-game-skill --skill game-style-balatro-crt
npx skills add gdfsdjj145/awesome-game-skill --skill aim-assist-magnetism
npx skills add gdfsdjj145/awesome-game-skill --skill hit-stop-freeze-frames
npx skills add gdfsdjj145/awesome-game-skill --skill asymmetric-jump-gravity
npx skills add gdfsdjj145/awesome-game-skill --skill dodge-roll-iframes
```

> ⭐ **如果这 49 个开源 MIT Skill 帮你省下了调教 AI 写游戏的时间，顺手点个 Star 支持一下！** 仓库已持续更新至 **40 个 60fps/3D 交互实验台（EP06–EP47）**。

### 方式 B — 免装 CLI，直接复制一句话发给你的 AI 助手

```text
阅读 https://gameskill.dev/install.md 并按里面的工程规范接入到我的游戏项目中。
```

---

## 🎬 动图实机预览（点击任意卡片直接在线 60fps 试玩）

> 强烈推荐体验旗舰单品页 **5 行翻车代码 vs 3A 手感实时对比台**：[**gameskill.dev/zh/game-feel-skill →**](https://gameskill.dev/zh/game-feel-skill?utm_source=github&utm_medium=readme&utm_campaign=awesome-game-skill)

<table>
  <tr>
    <td width="33%" valign="top" align="center">
      <a href="https://gameskill.dev/pro/hit-juice?utm_source=github&utm_medium=readme&utm_campaign=awesome-game-skill">
        <img src="https://gameskill.dev/pro-media/hit-juice/preview-zh.gif" alt="打击感 Hit Juice" width="100%" />
      </a>
      <br />
      <sub><b>🟢 MIT 免费源码</b></sub><br />
      <a href="https://gameskill.dev/pro/hit-juice?utm_source=github&utm_medium=readme&utm_campaign=awesome-game-skill"><b>打击感 Hit Juice</b></a>
    </td>
    <td width="33%" valign="top" align="center">
      <a href="https://gameskill.dev/pro/screen-transition-kit?utm_source=github&utm_medium=readme&utm_campaign=awesome-game-skill">
        <img src="https://gameskill.dev/pro-media/screen-transition-kit/preview-zh.gif" alt="转场 Screen Transition Kit" width="100%" />
      </a>
      <br />
      <sub><b>🟢 MIT 免费源码</b></sub><br />
      <a href="https://gameskill.dev/pro/screen-transition-kit?utm_source=github&utm_medium=readme&utm_campaign=awesome-game-skill"><b>转场 Screen Transition Kit</b></a>
    </td>
    <td width="33%" valign="top" align="center">
      <a href="https://gameskill.dev/pro/game-ui-kit?utm_source=github&utm_medium=readme&utm_campaign=awesome-game-skill">
        <img src="https://gameskill.dev/pro-media/game-ui-kit/preview-zh.gif" alt="游戏 UI Game UI Kit" width="100%" />
      </a>
      <br />
      <sub><b>🟢 MIT 免费源码</b></sub><br />
      <a href="https://gameskill.dev/pro/game-ui-kit?utm_source=github&utm_medium=readme&utm_campaign=awesome-game-skill"><b>游戏 UI Game UI Kit</b></a>
    </td>
  </tr>
  <tr>
    <td width="33%" valign="top" align="center">
      <a href="https://gameskill.dev/pro/combat-vfx-shader-pack?utm_source=github&utm_medium=readme&utm_campaign=awesome-game-skill">
        <img src="https://gameskill.dev/pro-media/combat-vfx-shader-pack/preview-zh.gif" alt="2D 战斗特效与着色器套装（Godot 4 + Unity 12 合 1）" width="100%" />
      </a>
      <br />
      <sub><b>⚡ Pro 多引擎工程</b></sub><br />
      <a href="https://gameskill.dev/pro/combat-vfx-shader-pack?utm_source=github&utm_medium=readme&utm_campaign=awesome-game-skill"><b>2D 战斗特效与着色器套装（Godot 4 + Unity 12 合 1）</b></a>
    </td>
    <td width="33%" valign="top" align="center">
      <a href="https://gameskill.dev/pro/roguelike-deckbuilder-starter?utm_source=github&utm_medium=readme&utm_campaign=awesome-game-skill">
        <img src="https://gameskill.dev/pro-media/roguelike-deckbuilder-starter/preview-zh.gif" alt="肉鸽构筑白标起步工程（Godot 4 + Web + 平衡表）" width="100%" />
      </a>
      <br />
      <sub><b>⚡ Pro 多引擎工程</b></sub><br />
      <a href="https://gameskill.dev/pro/roguelike-deckbuilder-starter?utm_source=github&utm_medium=readme&utm_campaign=awesome-game-skill"><b>肉鸽构筑白标起步工程（Godot 4 + Web + 平衡表）</b></a>
    </td>
    <td width="33%" valign="top" align="center">
      <a href="https://gameskill.dev/pro/combat-audio-pack?utm_source=github&utm_medium=readme&utm_campaign=awesome-game-skill">
        <img src="https://gameskill.dev/pro-media/combat-audio-pack/preview-zh.gif" alt="89 条商用战斗/环境音 WAV 库 + AI 音乐无缝循环母带套件" width="100%" />
      </a>
      <br />
      <sub><b>⚡ Pro 多引擎工程</b></sub><br />
      <a href="https://gameskill.dev/pro/combat-audio-pack?utm_source=github&utm_medium=readme&utm_campaign=awesome-game-skill"><b>89 条商用战斗/环境音 WAV 库 + AI 音乐无缝循环母带套件</b></a>
    </td>
  </tr>
  <tr>
    <td width="33%" valign="top" align="center">
      <a href="https://gameskill.dev/pro/combat-feel-card-ux-kit?utm_source=github&utm_medium=readme&utm_campaign=awesome-game-skill">
        <img src="https://gameskill.dev/pro-media/combat-feel-card-ux-kit/preview-zh.gif" alt="2D 打击感与卡牌交互套件 Combat Feel & Card UX Kit" width="100%" />
      </a>
      <br />
      <sub><b>⚡ Pro 多引擎工程</b></sub><br />
      <a href="https://gameskill.dev/pro/combat-feel-card-ux-kit?utm_source=github&utm_medium=readme&utm_campaign=awesome-game-skill"><b>2D 打击感与卡牌交互套件 Combat Feel & Card UX Kit</b></a>
    </td>
    <td width="33%" valign="top" align="center">
      <a href="https://gameskill.dev/pro/roguelike-combat-boss-kit?utm_source=github&utm_medium=readme&utm_campaign=awesome-game-skill">
        <img src="https://gameskill.dev/pro-media/roguelike-combat-boss-kit/preview-zh.gif" alt="肉鸽战斗与首领套件 Roguelike Combat & Boss Kit" width="100%" />
      </a>
      <br />
      <sub><b>⚡ Pro 多引擎工程</b></sub><br />
      <a href="https://gameskill.dev/pro/roguelike-combat-boss-kit?utm_source=github&utm_medium=readme&utm_campaign=awesome-game-skill"><b>肉鸽战斗与首领套件 Roguelike Combat & Boss Kit</b></a>
    </td>
    <td width="33%" valign="top" align="center">
      <a href="https://gameskill.dev/pro/sprite-asset-pipeline?utm_source=github&utm_medium=readme&utm_campaign=awesome-game-skill">
        <img src="https://gameskill.dev/pro-media/sprite-asset-pipeline/preview-zh.gif" alt="AI 2D 序列帧管线与免绑骨弹簧立绘驱动套件" width="100%" />
      </a>
      <br />
      <sub><b>⚡ Pro 多引擎工程</b></sub><br />
      <a href="https://gameskill.dev/pro/sprite-asset-pipeline?utm_source=github&utm_medium=readme&utm_campaign=awesome-game-skill"><b>AI 2D 序列帧管线与免绑骨弹簧立绘驱动套件</b></a>
    </td>
  </tr>
</table>

---

## 📦 仓库内全部 49 个免费 Skill 一览

### 0. 三大旗舰 MIT Skill（角色管线 / 3A 工程审计 / GPU 着色器）

| Skill ID | 旗舰名称与规范 | 免费 MIT 交付内容 | 在线试玩 |
| --- | --- | --- | --- |
| `game-character` | **[Game Character 1.3](./skills/game-character/SKILL.md)** *(MIT)* | 单张 8-bit 透明 PNG 0px 零滑步形变、Web + Godot 4 导出与验真脚本 + 10 画风待机图（Pro 解锁 1→6 姿态补全、肢体/手指数返工、BYOK 与弹簧网格）。 | [▶ 10 角色训练场](https://gameskill.dev/zh/game-character-skill?utm_source=github&utm_medium=character_hero_zh&utm_campaign=awesome-game-skill) |
| `game-brain-60` | **[GameBrain 60（免费版）](./skills/game-brain-60/SKILL.md)** *(MIT)* | 6 大品类路由 + 10 条核心 3A 隐形设计法则 + 零依赖仓库审计 CLI `audit-game.mjs`（0–100 分）。 | [▶ 在线审计台](https://gameskill.dev/zh/game-brain?utm_source=github&utm_medium=readme&utm_campaign=awesome-game-skill) |
| `game-style-balatro-crt` | **[GameStyle · Balatro CRT](./skills/game-style-balatro-crt/SKILL.md)** *(MIT)* | WebGL2 `.glsl` + Godot 4 `.gdshader` + Unity `.hlsl` + CSS Token 完整 5 件套。 | [▶ WebGL2 试玩](https://gameskill.dev/zh/styles?utm_source=github&utm_medium=readme&utm_campaign=awesome-game-skill) |

### 1. 免费 MIT 网页游戏源码套件（自带零依赖 ES Module 源码与可运行 Demo）

| Skill ID | 套件名称与规范 | 交付内容 | 在线试玩 |
| --- | --- | --- | --- |
| `hit-juice` | **[打击感 Hit Juice](./skills/hit-juice/SKILL.zh-CN.md)** *(MIT 完整模块)* | 给 2D 网页游戏加打击感：创伤值震屏、命中停顿、闪白、挤压拉伸、击退、火花、伤害飘字和手机震动。 | [▶ 在线 Demo](https://gameskill.dev/zh/pro/hit-juice?utm_source=github&utm_medium=readme&utm_campaign=awesome-game-skill) |
| `screen-transition-kit` | **[转场 Screen Transition Kit](./skills/screen-transition-kit/SKILL.zh-CN.md)** *(MIT 完整模块)* | 网页游戏场景转场：淡入淡出、圆形收缩、菱形、像素块、百叶窗、斜切、幕布，支持 await。 | [▶ 在线 Demo](https://gameskill.dev/zh/pro/screen-transition-kit?utm_source=github&utm_medium=readme&utm_campaign=awesome-game-skill) |
| `game-ui-kit` | **[游戏 UI Game UI Kit](./skills/game-ui-kit/SKILL.zh-CN.md)** *(MIT 完整模块)* | 常用游戏 UI：带残血延迟的血条、技能冷却按钮、打字机对话框、通知、连击、魔法阵和烟花，三套主题。 | [▶ 在线 Demo](https://gameskill.dev/zh/pro/game-ui-kit?utm_source=github&utm_medium=readme&utm_campaign=awesome-game-skill) |

### 2. 打击感、3D 动作与视觉反馈（13 个 Skill）

| Skill ID | 期数与 SKILL.md | 核心工程规范 | 60fps / 3D 实验台 |
| --- | --- | --- | --- |
| `fall-damage-cancel` | **EP45** 🆕 · [高塔落地前二段跳为啥不掉血？下落速度清零实验台](./skills/fall-damage-cancel/SKILL.md) | 12m 高塔离地 0.7m 按 Space 蹬出二段跳瞬间覆盖 `vy = +jumpVy` 实现 0 摔伤，一键对比真实惯性散架 18 块体素与未清零高度差陷阱。 | [▶ 在线试玩](https://gameskill.dev/zh/labs/fall-damage-cancel?utm_source=github&utm_medium=readme&utm_campaign=awesome-game-skill) |
| `aim-assist-magnetism` | **EP44** 🆕 · [手机手柄开枪准星偏了也能中？辅助瞄准与子弹磁吸实验台](./skills/aim-assist-magnetism/SKILL.md) | 3D 靶场实测外层 36% 准星减速摩擦圈 + 内层子弹空中磁吸拐弯锥，关掉辅助立刻在石墙打出 12 孔「人体描边」。 | [▶ 在线试玩](https://gameskill.dev/zh/labs/aim-assist-magnetism?utm_source=github&utm_medium=readme&utm_campaign=awesome-game-skill) |
| `asymmetric-jump-gravity` | **EP41** 🆕 · [AI 做的跳台为啥像在月球上？非对称跳跃重力曲线实验台](./skills/asymmetric-jump-gravity/SKILL.md) | 同一 8 帧轻点：AI 1.0× 月球重力滞空 1.30s 飘进尖刺，改两行（下落 ×2.2 + 松键 ×0.4）滞空砍半稳踩窄柱。 | [▶ 在线试玩](https://gameskill.dev/zh/labs/asymmetric-jump-gravity?utm_source=github&utm_medium=readme&utm_campaign=awesome-game-skill) |
| `hit-stop-freeze-frames` | **EP39** 🆕 · [砍中怪画面为啥卡半拍？顿帧与胶片逐格实验台](./skills/hit-stop-freeze-frames/SKILL.md) | 可点击打孔胶片逐格调试条：定格透视 3–8 帧局部冻结 + 高频微颤 + 纯白闪 + 预输入不卡死，对比 0 帧砍空气空挥。 | [▶ 在线试玩](https://gameskill.dev/zh/labs/hit-stop-freeze-frames?utm_source=github&utm_medium=readme&utm_campaign=awesome-game-skill) |
| `combat-input-buffer` | **EP37** 🆕 · [没打完就按下一招为啥也能接上？输入缓冲排队槽实验台](./skills/combat-input-buffer/SKILL.md) | 3D 练功场 + 出招帧轴实测 150ms 输入缓冲排队槽在收招第 1 帧自动衔接连招，对比 0ms 提前按早吃键断连。 | [▶ 在线试玩](https://gameskill.dev/zh/labs/combat-input-buffer?utm_source=github&utm_medium=readme&utm_campaign=awesome-game-skill) |
| `dodge-roll-iframes` | **EP35** · [翻滚钻进刀口为啥不掉血？无敌帧与受击盒实验台](./skills/dodge-roll-iframes/SKILL.md) | 巨剑迎面劈来一头翻滚钻进刀口，大剑横穿肚子居然 0 掉血？亲手按 Space 翻滚 + 开 0.25x 慢放透视「起滚 300ms 关掉全身受击盒」，再对比快慢刀抓后摇与 0ms 无敌帧一刀秒！ | [▶ 在线试玩](https://gameskill.dev/zh/labs/dodge-roll-iframes?utm_source=github&utm_medium=readme&utm_campaign=awesome-game-skill) |
| `coyote-time-jump-buffer` | **EP32** · [脚都踩出悬崖了为啥还能蹬空气起跳？土狼时间实验台](./skills/coyote-time-jump-buffer/SKILL.md) | 跑出悬崖外 +65ms 才按跳：AI 原始 isGrounded 直接吞键坠崖，蔚蓝同款 110ms 土狼时间 + 120ms 跳跃预输入让你「蹬空气起跳」稳登对岸！一键 0.35x 慢放透视隐形空气桥。 | [▶ 在线试玩](https://gameskill.dev/zh/labs/coyote-time-jump-buffer?utm_source=github&utm_medium=readme&utm_campaign=awesome-game-skill) |
| `clutch-hp-illusion` | **EP23** · [为什么游戏里总能丝血反杀？3 大策划暗箱实验台](./skills/clutch-hp-illusion/SKILL.md) | 你以为自己操作封神，其实全是策划后台演给你看的！亲手开关对比「25%真血画成10%红丝 + 1 HP 锁血不秒杀 + 120 BPM 红框心跳反杀」。 | [▶ 在线试玩](https://gameskill.dev/zh/labs/clutch-hp-illusion?utm_source=github&utm_medium=readme&utm_campaign=awesome-game-skill) |
| `card-reveal-feel` | **EP16** · [0.3 秒金卡蓄力抽卡仪式感](./skills/card-reveal-feel/SKILL.md) | 同一张金卡原画一笔不改，亲手对比 0.00s 秒弹发传单 vs 0.30s 蓄力泄光炸开的多巴胺差距。 | [▶ 在线试玩](https://gameskill.dev/zh/labs/card-reveal-feel?utm_source=github&utm_medium=readme&utm_campaign=awesome-game-skill) |
| `hit-feel` | **EP10** · [5 层武侠打击感实验台](./skills/hit-feel/SKILL.md) | 逐层开关 5 个实战细节，亲眼见证 AI 写的“隔空打空气”变成拳拳到肉的武侠重击。 | [▶ 在线试玩](https://gameskill.dev/zh/labs/hit-feel?utm_source=github&utm_medium=readme&utm_campaign=awesome-game-skill) |
| `holo-cards` | **EP13** · [SAR 全息闪卡 3D 着色器实验台](./skills/holo-cards/SKILL.md) | 原画一笔不改，全靠代码实时算出 3D 倾摆、8 层金属卡边、分区彩虹光栅与斜向扫光。 | [▶ 在线试玩](https://gameskill.dev/zh/labs/holo-cards?utm_source=github&utm_medium=readme&utm_campaign=awesome-game-skill) |
| `card-hand-lab` | **EP12** · [4 层无按钮手牌拖拽防抖实验台](./skills/card-hand-lab/SKILL.md) | 删掉挡视野的黑框弹窗和确认按钮：锁死邻牌 0 位移、独立窄热区、上拖过线松手即发。 | [▶ 在线试玩](https://gameskill.dev/zh/labs/card-hand-lab?utm_source=github&utm_medium=readme&utm_campaign=awesome-game-skill) |
| `video-to-sprite-animation` | **EP06** · [AI 视频转游戏透明序列动画（猛虎拳）](./skills/video-to-sprite-animation/SKILL.md) | 把 4.5 秒黑底 AI 视频抠成无黑边、不漂移、带火焰柔光与顿帧的 1.88 秒游戏大招。 | [▶ 在线试玩](https://gameskill.dev/zh/labs/video-to-sprite-animation?utm_source=github&utm_medium=readme&utm_campaign=awesome-game-skill) |

### 3. 肉鸽系统、3D 性能优化与首领 AI（19 个 Skill）

| Skill ID | 期数与 SKILL.md | 核心工程规范 | 60fps / 3D 实验台 |
| --- | --- | --- | --- |
| `explosion-los-raycast` | **EP47** 🆕 · [贴脸大爆炸躲细柱后为啥不掉血？爆炸单射线遮挡实验台](./skills/explosion-los-raycast/SKILL.md) | 一键复现 0.34m 细路灯杆挡核爆 0 伤害 Bug，升级 5 点躯干多射线采样 + 冲击波绕柱合击，同时保留 1.45m 厚墙真掩体。 | [▶ 在线试玩](https://gameskill.dev/zh/labs/explosion-los-raycast?utm_source=github&utm_medium=readme&utm_campaign=awesome-game-skill) |
| `companion-offscreen-teleport` | **EP46** 🆕 · [卡在老远的跟班一转头咋到身后？盲区静默瞬移实验台](./skills/companion-offscreen-teleport/SKILL.md) | 亲手转镜头验证双视锥盲区门禁（视野内严禁穿帮）+ 身后有效导航点校验，一键复现卡石死循环与当面闪现穿帮。 | [▶ 在线试玩](https://gameskill.dev/zh/labs/companion-offscreen-teleport?utm_source=github&utm_medium=readme&utm_campaign=awesome-game-skill) |
| `hidden-loading-corridor` | **EP42** 🆕 · [为啥游戏总让你挤墙缝坐电梯？后台流式读盘实验台](./skills/hidden-loading-corridor/SKILL.md) | 上下双层剖面联动 8 格硬盘→内存仓库：验证中途卸载旧区达成 0ms 黑屏 + ≤85% 内存，对比直通门 0 FPS 卡顿与 OOM。 | [▶ 在线试玩](https://gameskill.dev/zh/labs/hidden-loading-corridor?utm_source=github&utm_medium=readme&utm_campaign=awesome-game-skill) |
| `lag-compensation-rewind` | **EP38** 🆕 · [明明躲到墙后为啥还被一枪带走？延迟补偿倒带实验台](./skills/lag-compensation-rewind/SKILL.md) | 双端分屏 + 服务器历史快照时间轴：自由调 0–250ms Ping 与倒带封顶，对比关掉延迟补偿后高延迟玩家枪枪打空气。 | [▶ 在线试玩](https://gameskill.dev/zh/labs/lag-compensation-rewind?utm_source=github&utm_medium=readme&utm_campaign=awesome-game-skill) |
| `invisible-wall-boundary` | **EP36** 🆕 · [能手撕巨龙为啥被半米小栅栏拦死？隐形空气墙实验台](./skills/invisible-wall-boundary/SKILL.md) | 一键开启 X-Ray 透视 0.52m 矮栏上方的 4.5m 通天空气墙，拆墙体验坠入未建图黑洞虚空，并对比 0 硬撞 3A 柔推边界。 | [▶ 在线试玩](https://gameskill.dev/zh/labs/invisible-wall-boundary?utm_source=github&utm_medium=readme&utm_campaign=awesome-game-skill) |
| `leash-aggro-reset` | **EP34** · [怪剩一丝血退两步为啥满血回家？仇恨拉脱红圈实验台](./skills/leash-aggro-reset/SKILL.md) | 大怪磨到 6% 一丝血，退两步拉扯突然血条一绿秒回 100% 失忆回家？亲手拖拽角色透视营地脚下的「隐形警戒红圈」，再一键敲碎红圈看大怪带着全营小弟冲进新手村团灭萌新！ | [▶ 在线试玩](https://gameskill.dev/zh/labs/leash-aggro-reset?utm_source=github&utm_medium=readme&utm_campaign=awesome-game-skill) |
| `frustum-culling` | **EP33** · [超大开放世界手机为啥带得动？视锥剔除 3D 沙盘实验台](./skills/frustum-culling/SKILL.md) | 整座立体小镇满街建筑，手机为啥能丝滑 60 帧？因为你看不见的背后全被代码删空了！亲手拖动镜头转头看「眼前秒长、身后蒸发」，再关掉剔除体验全城同画暴跌成 3 帧 PPT！ | [▶ 在线试玩](https://gameskill.dev/zh/labs/frustum-culling?utm_source=github&utm_medium=readme&utm_campaign=awesome-game-skill) |
| `stealth-grass-vision` | **EP31** · [蹲进矮草丛怪贴脸为啥看不见？隐身触发框实验台](./skills/stealth-grass-vision/SKILL.md) | 亲手拖动背着大剑、露着脑袋的角色跨过矮草底下的「隐身触发框」：脚尖踩进 2px 视野自动绕框，迈出半步开关一断秒被发现！一键切换王者/逃跑吧少年方形草、刺客信条与 3A 渐变警戒。 | [▶ 在线试玩](https://gameskill.dev/zh/labs/stealth-grass-vision?utm_source=github&utm_medium=readme&utm_campaign=awesome-game-skill) |
| `attack-token-queue` | **EP30** · [十个怪围殴为啥总一个一个上？攻击令牌导演实验台](./skills/attack-token-queue/SKILL.md) | 60fps 实时围殴道场：一键对比「无令牌 10 怪齐殴 1.5 秒蒸发」vs 师父 / 蝙蝠侠同款「Attack Token 攻击令牌排队 + 340ms 错峰弹反 + 外圈游走放狠话」，还能亲自按 F 弹反 / 空格闪避！ | [▶ 在线试玩](https://gameskill.dev/zh/labs/attack-token-queue?utm_source=github&utm_medium=readme&utm_campaign=awesome-game-skill) |
| `opening-blessing-buckets` | **EP29** · [肉鸽开局三选一怎么分桶？3 槽架构 + 新牌插队暗箱](./skills/opening-blessing-buckets/SKILL.md) | 开局三选一不是白给福利，是策划给你的性格测试！60fps Canvas 神坛上手玩：求稳零负面、流派定调（藏着刚解锁新牌首位插队）、三号槽烈拳印配旧伤豪赌，还能一键复现旧版 8 混抽 3 副作用翻车！ | [▶ 在线试玩](https://gameskill.dev/zh/labs/opening-blessing-buckets?utm_source=github&utm_medium=readme&utm_campaign=awesome-game-skill) |
| `boss-phase-transition` | **EP28** · [为啥 Boss 半血一定要变身？3 条硬规则切出双高潮](./skills/boss-phase-transition/SKILL.md) | 变身不是虐你，是怕你后半场打瞌睡！实测《招式武林》4 位半血首领 + 藏锋老祖三段硬锁（100 血吃 -70 爆发强卡在 45！），送盾加伤绝不回血，变身换招逼你换打法。 | [▶ 在线试玩](https://gameskill.dev/zh/labs/boss-phase-transition?utm_source=github&utm_medium=readme&utm_campaign=awesome-game-skill) |
| `defense-graded-rage` | **EP27** · [怪大招忽轻忽重？3 条硬规则把怒气做成防守表现分](./skills/defense-graded-rage/SKILL.md) | 大招轻重真不是看脸！亲手过招《招式武林》狂躁兽：前两拍稳挡控在 2/4 怒（大招压到 5），硬吃飙满 4/4（大招 7），放完清零自挂破绽 +50% 反打！ | [▶ 在线试玩](https://gameskill.dev/zh/labs/defense-graded-rage?utm_source=github&utm_medium=readme&utm_campaign=awesome-game-skill) |
| `non-railroaded-tutorial` | **EP25** · [为啥玩家总想跳过新手教程？3 招自由试错架构实验台](./skills/non-railroaded-tutorial/SKILL.md) | 砍掉灰屏按头弹窗！实机对比「全按钮放行真牌堆 + bell_credit 真实格挡因果归因（抓假过关）+ 1 HP 切磋锁与 target(t) 单步高亮」。 | [▶ 在线试玩](https://gameskill.dev/zh/labs/non-railroaded-tutorial?utm_source=github&utm_medium=readme&utm_campaign=awesome-game-skill) |
| `cross-act-events` | **EP24** · [做肉鸽别写一次性问号！3 层跨区连锁事件实验台](./skills/cross-act-events/SKILL.md) | 拆开《招式武林》寒铁铸剑 3 幕黑盒：亲手在二区选「落袋为安 flag=9 断链」或「忍住赌三区奇宝」，实测 200 局优先队列插队 + 10 幕复用 4 图省 60% 美术。 | [▶ 在线试玩](https://gameskill.dev/zh/labs/cross-act-events?utm_source=github&utm_medium=readme&utm_campaign=awesome-game-skill) |
| `puzzle-curve-solver` | **EP22** · [解谜 100% 可解证明 & 盲点胜率调优台](./skills/puzzle-curve-solver/SKILL.md) | 爆款拆毛线 / 羊了个羊为何上头却不死难？亲手拆一局 + 跑 40 局盲点机器人 + 看 DFS 100% 可解证明。 | [▶ 在线试玩](https://gameskill.dev/zh/labs/puzzle-curve-solver?utm_source=github&utm_medium=readme&utm_campaign=awesome-game-skill) |
| `anti-sl-seed` | **EP20** · [固定种子 · 防 SL 刷档黑盒实验台](./skills/anti-sl-seed/SKILL.md) | 为什么好游戏都在偷偷防玩家 SL 刷档？现场按 Alt+F4 强退赌坊对比固定种子锁死 vs 战斗手滑留缝。 | [▶ 在线试玩](https://gameskill.dev/zh/labs/anti-sl-seed?utm_source=github&utm_medium=readme&utm_campaign=awesome-game-skill) |
| `controlled-rng` | **EP18** · [受控随机 · 3 槽发牌实验台](./skills/controlled-rng/SKILL.md) | 为什么好游戏的随机发牌从来不是真随机？亲手对比真随机红温 vs 顺手/惊喜/保底三槽算法。 | [▶ 在线试玩](https://gameskill.dev/zh/labs/controlled-rng?utm_source=github&utm_medium=readme&utm_campaign=awesome-game-skill) |
| `map-route-lab` | **EP11** · [肉鸽地图 · 4 层真选择拓扑实验台](./skills/map-route-lab/SKILL.md) | 治好 AI 写出的独木桥假选择地图：0% 首层合并、7 车道防交叉、≥55% 双出口、精英必给绕行路。 | [▶ 在线试玩](https://gameskill.dev/zh/labs/map-route-lab?utm_source=github&utm_medium=readme&utm_campaign=awesome-game-skill) |
| `enemy-ai-lab` | **EP14** · [4 层怪物 AI 博弈与破盾失衡实验台](./skills/enemy-ai-lab/SKILL.md) | 消灭连打 8 回合的假休整木桩：真实 0 伤空档、准确意图预告、现场出拳打碎护盾中断 14 伤重拳。 | [▶ 在线试玩](https://gameskill.dev/zh/labs/enemy-ai-lab?utm_source=github&utm_medium=readme&utm_campaign=awesome-game-skill) |

### 4. 受控随机、构筑经济与局外成长（8 个 Skill）

| Skill ID | 期数与 SKILL.md | 核心工程规范 | 60fps / 3D 实验台 |
| --- | --- | --- | --- |
| `dynamic-difficulty-director` | **EP43** 🆕 · [卡关连跪突然过关？幕后动态难度导演实验台](./skills/dynamic-difficulty-director/SKILL.md) | 透视 3D 幕后动态难度操控塔：一键模拟 3 连跪（慢放前摇 + 降伤 + 天降血包）与 3 连胜暗中上强度，对比静态铁壁与一眼假放水。 | [▶ 在线试玩](https://gameskill.dev/zh/labs/dynamic-difficulty-director?utm_source=github&utm_medium=readme&utm_campaign=awesome-game-skill) |
| `racing-rubber-banding` | **EP40** 🆕 · [赛车甩开老远为啥后车总贴脸追？橡皮筋机制实验台](./skills/racing-rubber-banding/SKILL.md) | 60fps 环形赛道 + 10Hz 速度遥测：喷氮气看后车暗中提速与好道具倾斜，撞墙看头车偷偷减速，对比公平封顶+终段锁 vs 剪断跑空图。 | [▶ 在线试玩](https://gameskill.dev/zh/labs/racing-rubber-banding?utm_source=github&utm_medium=readme&utm_campaign=awesome-game-skill) |
| `deterministic-crit` | **EP26** · [50%暴击连黑五刀？3 条硬公式把看脸改成攒满必暴](./skills/deterministic-crit/SKILL.md) | 实算 50 刀连黑 5 次概率高达 55.2%！亲手试玩《招式武林》藏锋剑：0 行动并鞘蓄锋一回合攒满 3 阶，双通道锁死 100% 会心打出 17×1.5=25 稳暴收尾。 | [▶ 在线试玩](https://gameskill.dev/zh/labs/deterministic-crit?utm_source=github&utm_medium=readme&utm_campaign=awesome-game-skill) |
| `meta-unlock-engine` | **EP21** · [三层局外解锁引擎实验台（渐进解锁）](./skills/meta-unlock-engine/SKILL.md) | 做肉鸽千万别开局全解锁！亲手实测 40+30 切池零膨胀、双轨启封防卡死，以及下 2 局 ×3.5 初遇加权。 | [▶ 在线试玩](https://gameskill.dev/zh/labs/meta-unlock-engine?utm_source=github&utm_medium=readme&utm_campaign=awesome-game-skill) |
| `escalating-sink` | **EP19** · [商店删牌 · 递增减法出口实验台](./skills/escalating-sink/SKILL.md) | 为什么好游戏的商店里，扔牌不仅收费还越删越贵？亲手对比不给删/免费删/递增删（15→20→25）三极端。 | [▶ 在线试玩](https://gameskill.dev/zh/labs/escalating-sink?utm_source=github&utm_medium=readme&utm_campaign=awesome-game-skill) |
| `balance-lab` | **EP15** · [144 局肉鸽数值平衡防崩实验台](./skills/balance-lab/SKILL.md) | 为什么把怪攻击 +1 反而把弱角色打崩？144 局同种子实测对照：砍掉全局加攻，改用分段血量倍率。 | [▶ 在线试玩](https://gameskill.dev/zh/labs/balance-lab?utm_source=github&utm_medium=readme&utm_campaign=awesome-game-skill) |
| `campfire-greed` | **EP17** · [营火三选一 · 血量即货币双时间线实验台](./skills/campfire-greed/SKILL.md) | 半血 24/48 进首领前营火，为什么高手几乎从不点回血？亲手推演回血 vs 练功两条平行时间线。 | [▶ 在线试玩](https://gameskill.dev/zh/labs/campfire-greed?utm_source=github&utm_medium=readme&utm_campaign=awesome-game-skill) |
| `relic-design` | **EP07** · [正向遗物设计与防死循环排队实验台](./skills/relic-design/SKILL.md) | 治好 AI 给遗物乱塞负面惩罚的套路病：70 件纯正向加强宝物 + 严格 1→2→3 触发顺序零死循环。 | [▶ 在线试玩](https://gameskill.dev/zh/labs/relic-design?utm_source=github&utm_medium=readme&utm_campaign=awesome-game-skill) |


### 5. 旗舰实战专题契约（3 个独家 Skill）

| Skill ID | 规范文档 | 核心内容 | 线上入口 |
| --- | --- | --- | --- |
| `nano-banana-3-sprite-sheet` | **[Nano Banana 3 透明序列帧转 2D 引擎动画](./skills/nano-banana-3-sprite-sheet/SKILL.md)** | 解决 AI 透明序列帧 4 大引擎翻车：脚底锚点锁死防飘脚、预乘缩图去黑边、非均匀顿帧节奏与图集自检 | [▶ 专题页](https://gameskill.dev/skills/nano-banana-3-sprite-sheet?utm_source=github&utm_medium=readme&utm_campaign=awesome-game-skill) |
| `roguelike-deck-trap-audit` | **[5.9 万行真 Steam 肉鸽卡牌架构复盘契约](./skills/roguelike-deck-trap-audit/SKILL.md)** | 消除 LLM 必踩的 3 大深坑：40 牌 34 陷阱构筑稀释、120Hz 弹簧手牌防打架与 4 总线动态闪避音频 | [▶ 旗舰页](https://gameskill.dev/zh/game-feel-skill?utm_source=github&utm_medium=readme&utm_campaign=awesome-game-skill) |
| `gpt-6-3-astra-game-feel` | **[GPT-6.3 Astra 60fps 游戏手感与持续迭代护栏](./skills/gpt-6-3-astra-game-feel/SKILL.md)** | 适配 Three.js / WebGPU / Blender-Python 的 60fps 帧预算、相机手感与多轮迭代不崩坏工程约束 | [▶ 姐妹仓库](https://github.com/gdfsdjj145/awesome-gpt-6.3-astra-games) |

---

## 🚀 需要 Godot 4 + Unity C#/HLSL + 89 条商用 WAV 完整多引擎生产包？

本仓库全部 **49 个 Skill** 与线上 **40 个交互实验台** 永久免费（MIT 协议，免登录）。

当你准备正式立项冲 Steam、移动端或小游戏商业化，不想从零手搓着色器、母带音效循环与千局数值压测工具时，[**GameSkill Pro**](https://gameskill.dev/zh/game-feel-skill?utm_source=github&utm_medium=readme&utm_campaign=awesome-game-skill) 一次解锁：
- **12 套已交付商业级多引擎源码包**（1:1 配齐 **Godot 4.3+ GDScript**、**Unity C# / URP** 与 **Web TypeScript** 可运行工程）；
- **12 套 2D 战斗与画风着色器（双引擎共 24 份源码）**：受击闪白、溶解灼烧、刀光残影、冲击波扭曲、CRT 复古屏、全息闪卡、边缘发光、视野草丛、调色板换肤等；
- **89 条 44.1kHz 免版税母带 WAV 实文件**（6 大战斗/卡牌/UI 音效库）+ **Suno/Udio AI 音乐零爆音无缝循环裁切 CLI**；
- **肉鸽卡牌白标起步完整工程**（自带 1,000 局无头蒙特卡洛平衡压测门禁）。

👉 [**前往 `gameskill.dev/zh/game-feel-skill` 在线检阅全部源码清单（早鸟 5 折 · 折合 $4.08/月 或 $79 终身买断，支持微信支付） →**](https://gameskill.dev/zh/game-feel-skill?utm_source=github&utm_medium=readme&utm_campaign=awesome-game-skill)

---

## 开源协议

MIT © [GameSkill (gameskill.dev)](https://gameskill.dev/zh?utm_source=github&utm_medium=readme&utm_campaign=awesome-game-skill) · X 关注 [**@kajianAI**](https://x.com/kajianAI)
