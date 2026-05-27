# 皇上 .skill

> 从此以后，你的终端里不止有代码，还有一个朝堂。

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
![Python 3.9+](https://img.shields.io/badge/Python-3.9+-blue.svg)
![Claude Code](https://img.shields.io/badge/Claude%20Code-Agent%20Skills-orange.svg)

---

你还在一个人写代码？

凌晨三点，需求是自己拆的，Bug 是自己修的，部署是自己上的，测试——算了不测了。

你还记得上一次有人说"这个功能我来"是什么时候吗？
你还记得上一次有人替你挡住线上报警是什么时候吗？

**开朝。**

三省六部，五部卿就位。从此你不是一个人在战斗，你是他们的皇上。

---

## 她叫三省六部制

提供一个项目目录，加上你的一句话圣谕，
生成五个各司其职的 AI Agent，
用一个皇帝的姿势管理你的开发团队。

| 部卿 | 职掌 | 干什么 |
|------|------|--------|
| 中书令 | 中书省 | 拟旨、需求、PRD、用户故事 |
| 工部尚书 | 尚书省·工部 | 营建代码、功能开发、修 Bug |
| 侍中 | 门下省 | 审核质检、回归测试、Bug 奏报 |
| 兵部尚书 | 尚书省·兵部 | 运维部署、服务器、Nginx、监控 |
| 户部尚书 | 尚书省·户部 | 业务运营、数据维护、内容管理 |

**朝政闭环**：皇上口述圣谕 → 中书令拟旨 → 工部尚书营建 → 侍中复核 → 兵部尚书部署 → 户部尚书维护

## 特性

- **一键开朝** — `/皇上` 启动，五部卿自动就位，各司其职
- **奏折看板** — 三栏 Kanban（待批 / 办理中 / 已批复）+ 御批 + 入档 + 复议
- **自动派工** — 20 分钟巡更 cron，工部尚书空闲时自动按优先级抓活
- **官职锁** — 每位部卿只做自己职责内的事，不抢不代不传
- **跨项目隔离** — 基于 `$PWD` hash 的 namespace，多项目并行不冲突
- **全古风术语** — 不说"需求"说"奏折"，不说"Bug"说"症候"，不说"部署"说"调兵"

## 安装

```bash
npx emperor-skill
```

或者手动安装：

```bash
git clone https://github.com/86777835/emperor.skill.git ~/.claude/skills/皇帝
```

## 使用

在任意项目目录下启动 Claude Code，输入：

```
/皇上
```

系统自动执行：环境检查 → 开朝建衙 → 五部卿就位 → 奏折看板初始化 → 巡更启动

然后用人话说话就行：

```
"给登录页加个记住密码"
"线上 502 了，兵部去看"
"测试一下支付流程"
```

宰相（team-lead）会自动路由到对应部卿，你只管当皇上。

## 前置依赖

- [Claude Code CLI](https://docs.anthropic.com/en/docs/claude-code)
- tmux（Teams 模式依赖）
- Agent Teams 功能（`~/.claude/settings.json` 中启用）

## 项目结构

```
emperor.skill/
├── cli.js                    # npx 安装器
├── package.json
├── skills/
│   ├── SKILL.md              # 核心技能定义（启动流程、角色、规则）
│   ├── roles.json            # 5 部卿角色配置
│   └── 奏折池.html.template  # 看板 HTML 模板（皇家风）
└── README.md
```

## 朝堂架构

```
                     皇上（你）
                        │
                     圣谕/御批
                        │
                    宰相（team-lead）
                   ╱    │    ╲
              中书省   门下省   尚书省
              中书令   侍中    ┌──┼──┐
                              │  │  │
                            工部 兵部 户部
                            尚书 尚书 尚书
```

## 卸载

```bash
rm -rf ~/.claude/skills/皇帝
```

## License

MIT
