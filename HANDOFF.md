# HANDOFF — 求职看板

## 项目一句话

本地 React 网页应用，管理实习求职的岗位、学习、简历、面试，数据存 localStorage，6 个页面全部可运行。

## 启动

```bash
cd E:/second_year/InternPilot
npm run dev      # http://localhost:5173
npm run test     # 83 tests, 17 files
npm run build    # tsc + vite build
npm run lint     # eslint
```

## 技术栈

React 19 + TypeScript 6 + Vite 8 + Tailwind CSS 4 + shadcn/ui v4 (Base UI) + Recharts + localStorage

关键差异：shadcn/ui v4 底层是 `@base-ui/react`，不是 Radix。DialogTrigger 用 `render` prop 而非 `asChild`。AlertDialog Action 是普通 Button。Sheet 做抽屉。

## 架构（三层）

```
页面层 (6 pages)  →  状态层 (4 Contexts + Hooks)  →  存储层 (storage/service.ts)
```

- **状态层**：每个实体一个 Context（Applications / Learning / Resumes / Interviews），各自有 Reducer + Provider + 自定义 hook
- **跨实体引用校验**：在页面层做（不是在 Reducer 里）。删除前读取关联 Context 的数据，有引用就拦截
- **存储层**：`storage/service.ts` 统一入口，含损坏恢复、配额保护、导入回滚
- **Provider 嵌套顺序**（App.tsx）：Applications → Learning → Resumes → Interviews

## 目录结构

```
src/
├── types/          # 4 个实体类型 + common
├── constants/      # 所有下拉选项
├── storage/        # keys.ts, service.ts, migration.ts(空)
├── contexts/       # 4 个 Context + Reducer + Provider
├── hooks/          # useApplications / useLearning / useResumes / useInterviews
├── lib/            # stats.ts, csv.ts, validation.ts, id.ts, utils.ts(shadcn)
├── components/
│   ├── layout/     # Sidebar, PageShell
│   ├── shared/     # StatusBadge, PriorityBadge, ConfirmDialog
│   ├── ui/         # shadcn 生成（button, dialog, table, select, sheet, card 等）
│   └── charts/     # FunnelChart (Recharts)
└── pages/          # 6 个页面 + ApplicationDetail 抽屉
```

## 设计上下文

- PRODUCT.md 定义了品牌方向：高级感、温润、克制、中文优先
- 配色是暖色调 OKLCH（hue ~84，微暖），不允许纯黑纯白纯灰
- 字体栈：PingFang SC → Microsoft YaHei → Hiragino Sans GB → Noto Sans SC → system-ui
- favicon 是 📄 emoji SVG
- 不需要移动端适配

## 已完成功能（5 个 Batch）

| Batch | 内容 |
|-------|------|
| 1 | 项目骨架 + Applications CRUD + 状态筛选 + localStorage |
| 2 | 岗位编辑 + 详情抽屉 + 完整筛选(5维) + 删除确认 + Dashboard 统计+漏斗 |
| 3 | Learning CRUD(表格+进度条) + Resumes CRUD(主版本切换) + Application→Resume 下拉关联 |
| 4 | Interviews CRUD(复盘模板) + 全部 3 条跨实体删除保护 |
| 5 | Settings(JSON导出导入/CSV导出/清空) + 今日待办 + Learning 看板视图 + 前端优化 |

## 关键设计决策（不要推翻）

1. **跨 Context 引用校验在页面层**，不在 Reducer。删 Resume → 页面层读 ApplicationsContext，有引用就拦截
2. **JSON 导入后 `window.location.reload()`**，不走 dispatch。暴力但可靠
3. **FilterBar 各自独立**，没有通用抽象。Applications 和 Learning 各自维护自己的筛选状态
4. **id 生成**：`crypto.randomUUID()`，前缀 `app_` / `learn_` / `resume_` / `interview_`
5. **localStorage key 前缀**：`jobtracker:`（不是旧的 `internpilot:`）

## 已知限制（不要修，除非用户要求）

- 无多标签页同步（`window.storage` 未监听）
- 无数据版本号/迁移逻辑（`storage/migration.ts` 预留为空）
- 无 URL 格式校验
- Dashboard 今日待办的 sourceId 只存了没用来跳转
- Recharts 在 jsdom 里会打 width/height warning（无害）

## 安全加固（已做）

- `loadAll`：JSON 损坏 → log + 清空 key + 返回 `[]`，不崩
- `saveAll`：配额满 → log + 静默失败，不崩
- `importJSON`：先验证全部 key → 快照 → 清空 → 写入；中途失败完整回滚
- 所有危险操作（删除、清空）有 ConfirmDialog 二次确认

## 如果要继续做

优先级从高到低：

1. **补集成测试**：JSON 导出导入闭环、跨实体删除保护、筛选逻辑、Dashboard 统计联动（见自检报告）
2. **今日待办跳转**：点击待办项跳转到对应实体页面（需要给 Dashboard 挂 Router 导航能力）
3. **Learning 分类视图**：PRD 提过但 backlog 了
4. **数据版本号**：在 `storage/migration.ts` 实现，给每个 key 加 `_version` 字段

## 验证过了再交

```bash
npm run test && npm run build && npm run lint
# 预期：83 passed, build 0 error, lint 0 warning
```

浏览器手动快速冒烟：
1. 新增一个岗位 → 刷新 → 数据还在
2. Dashboard 数字和 Applications 表格一致
3. 筛选下拉切换 → 表格内容变化
4. 删 Resume → 如果被 Application 引用 → 红色错误提示出现
5. Settings → 导出 JSON → 清空 → 导入刚导出的文件 → 数据恢复
