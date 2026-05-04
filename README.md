# 求职看板

本地运行的实习求职进度管理网页。管理岗位投递、学习任务、简历版本、面试复盘，数据存浏览器 localStorage。

## 启动

```bash
npm install
npm run dev      # 打开 http://localhost:5173
```

## 三条命令验证

```bash
npm run test     # 83 tests，全通过
npm run build    # 生产构建，零错误
npm run lint     # ESLint，零 warning
```

## 页面结构（6 页）

| 页面 | 路由 | 功能 |
|------|------|------|
| 仪表盘 | `/` | 投递统计、漏斗图、今日待办、学习进度 |
| 岗位管理 | `/applications` | 表格 + 5 维筛选 + 新增/编辑/删除 + 详情抽屉 + 简历关联 |
| 学习进度 | `/learning` | 表格/看板双视图 + 4 维筛选 + 进度条 + CRUD |
| 简历版本 | `/resumes` | 版本管理 + 主版本标记 + 删除保护 |
| 面试复盘 | `/interviews` | 关联岗位 + 学习任务多选 + 复盘模板 |
| 设置 | `/settings` | JSON 导入导出、CSV 导出（岗位/学习）、清空数据 |

## 架构

```
页面层(6 pages) → 状态层(4 Contexts + Reducer + Hook) → 存储层(storage/service.ts)
```

- 每个实体一个 Context（Applications / Learning / Resumes / Interviews），各自管理 state 和 localStorage 同步
- 跨实体引用校验在页面层完成（如删简历前检查是否被岗位引用），Reducer 不跨 Context
- 存储层统一处理序列化、损坏恢复、配额保护、导入回滚

## 技术栈

React 19 · TypeScript 6 · Vite 8 · Tailwind CSS 4 · shadcn/ui v4 (Base UI) · Recharts · localStorage

## 测试覆盖

| 层级 | 测试数 | 覆盖内容 |
|------|--------|---------|
| 纯函数 (stats/csv/validation) | 19 | 统计口径、CSV 生成(含 BOM)、JSON 校验 |
| 存储层 (service) | 12 | 读写、损坏恢复、配额保护、导入原子性+回滚 |
| 状态层 (4 Contexts) | 20 | 每个实体：初始化、加载、新增、编辑、删除 |
| UI 组件 (Badge/ConfirmDialog) | 7 | 渲染、点击回调 |
| 页面层 (6 Pages + Detail) | 25 | 标题、空状态、按钮存在 |

**已知未覆盖：** 筛选逻辑、跨实体删除保护的端到端链路、JSON 导入导出闭环、编辑表单预填。当前通过手动验证。详见 `HANDOFF.md`。

## 风险与已知限制

| 风险 | 当前状态 | 为什么可接受 |
|------|---------|-------------|
| localStorage 数据损坏 | `loadAll` 已加固，损坏时自动清空降级 | 不会白屏 |
| 存储配额满 | `saveAll` 已加固，失败时 log 不崩 | 不会丢已有数据 |
| JSON 导入写入失败 | `importJSON` 有快照回滚 | 不会产生混合数据 |
| 无多标签页同步 | 未处理 `window.storage` 事件 | 单用户本地工具，概率极低 |
| 无数据版本号/迁移 | `migration.ts` 预留为空 | MVP 阶段，数据结构稳定 |
| 跨实体删除保护 | 页面层校验，无自动化测试 | 逻辑简单，手动可验证 |
| Recharts jsdom warning | 测试输出有 width/height 日志 | 纯 jsdom 问题，浏览器正常 |

## 演示顺序（3 分钟）

1. **仪表盘** — 先看到空状态，然后切到岗位管理
2. **岗位管理** — 新增一个岗位 → 表格出现 → 改状态为"一面" → 切回仪表盘看数字联动
3. **学习进度** — 新增一个学习任务 → 拖进度条 → 切到看板视图
4. **简历版本** — 新增简历 → 回到岗位管理编辑 → 下拉选择简历 → 回简历页尝试删除（被引用拦截）
5. **面试复盘** — 新增面试 → 选关联岗位 → 填复盘内容
6. **设置** — 导出 JSON → 清空 → 导入 → 刷新 → 数据恢复

## 设计说明

暖色调中性色（OKLCH hue 84），中文优先字体栈（PingFang SC → Microsoft YaHei → Noto Sans SC），16px 基准字号。详见 `PRODUCT.md`。

## 目录

```
src/
├── types/          # Application, LearningTask, Resume, Interview
├── constants/      # 所有下拉选项
├── storage/        # localStorage 读写 + 安全加固
├── contexts/       # 4 个 Context + Reducer + Provider
├── hooks/          # useApplications / useLearning / useResumes / useInterviews
├── lib/            # stats, csv, validation, id
├── components/     # layout(侧栏/页面壳) + shared(Badge/ConfirmDialog) + ui(shadcn) + charts(漏斗图)
└── pages/          # 6 个页面 + ApplicationDetail 抽屉
```

## 相关文档

- `PRODUCT.md` — 产品定位、品牌方向、设计原则
- `HANDOFF.md` — 交接文档（给后续开发者的详细说明）
- `问题定义.md` — 初始需求定义
- `系统骨架.md` — 架构设计决策
- `分批实现计划.md` — 5 个 Batch 的功能分解
