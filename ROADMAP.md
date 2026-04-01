# Taraxacum 开发路线图

> 现代化、模块化、可扩展的 Vue 全栈框架

## 项目愿景

Taraxacum 是一个基于 Vue 3.6+ 的全栈框架，采用 Vapor Mode 和 Alien Signals 等前沿技术，提供文件系统路由、响应式状态管理、SSR/SSG 服务端渲染及基于 Vite 的构建工具链。

---

## 整体架构

```
┌─────────┬─────────┬─────────┬─────────┬─────────┐
│  Core   │ Router  │  Store  │ Server  │  Build  │
│ Vue 3.6+│ 文件系统 │ 响应式   │ SSR/SSG │  Vite   │
│ Vapor   │ 路由解析 │ 状态管理 │ API路由  │ 构建链  │
└─────────┴─────────┴─────────┴─────────┴─────────┘
```

### 技术栈

| 模块     | 技术选型                    |
| -------- | --------------------------- |
| 运行时   | Vue 3.6+ with Vapor Mode   |
| 构建工具 | Vite 6 + Rolldown          |
| 路由系统 | 基于 unplugin-vue-router    |
| 状态管理 | 基于 Alien Signals          |
| 服务端   | Nitro（Nuxt 同款）          |

---

## 阶段规划

### Phase 0：项目基础设施（预计 2 周）

> 搭建开发环境与项目骨架

- [ ] 初始化 monorepo 结构（推荐 pnpm workspace）
- [ ] 配置 TypeScript、ESLint、Prettier
- [ ] 搭建 CI/CD 流水线（lint、test、build）
- [ ] 创建核心包结构：
  - `packages/core` — 运行时核心
  - `packages/router` — 路由系统
  - `packages/store` — 状态管理
  - `packages/server` — 服务端
  - `packages/build` — 构建工具链
  - `packages/taraxacum` — 上层整合包
- [ ] 编写基础开发文档与贡献指南

### Phase 1：核心层 — Core（预计 3 周）

> Vue 3.6+ 运行时集成，Vapor Mode 与 Alien Signals 支持

- [ ] 集成 Vue 3.6+ 运行时
- [ ] 启用 Vapor Mode 编译模式
- [ ] 集成 Alien Signals 作为响应式原语
- [ ] 实现应用创建入口 `createApp()` / `createSSRApp()`
- [ ] 定义各层之间的清晰接口（模块化解耦）
- [ ] 设计并实现插件扩展机制（`app.use(plugin)`）
- [ ] 编写核心层单元测试

### Phase 2：路由层 — Router（预计 4 周）

> 文件系统路由解析器，支持动态路由匹配

#### 2.1 文件系统路由约定

- [ ] 实现基于 `src/pages/` 的文件系统路由解析
- [ ] 支持静态路由（`index.vue` → `/`，`about.vue` → `/about`）
- [ ] 支持动态路由（`[id].vue` → `/:id`）
- [ ] 支持嵌套路由（`users/index.vue`、`users/[id].vue`）
- [ ] 支持分组路由（`(auth)/login.vue`，不影响 URL 路径）
- [ ] 支持 catch-all 路由（`[...slug].vue` → `/blog/*`）

#### 2.2 布局系统

- [ ] 实现默认布局（`layouts/default.vue`）
- [ ] 实现命名布局（`layouts/admin.vue`）
- [ ] 支持通过 `script setup` 中的 `layout` 属性指定页面布局

#### 2.3 路由元信息

- [ ] 实现 `defineRoute` 宏
- [ ] 支持中间件声明（`middleware: ['auth']`）
- [ ] 支持权限验证元信息
- [ ] 支持页面标题等元数据

#### 2.4 集成

- [ ] 基于 unplugin-vue-router 实现编译时路由生成
- [ ] 路由类型安全（自动生成类型定义）
- [ ] 编写路由层测试

### Phase 3：状态层 — Store（预计 3 周）

> 响应式状态管理，支持服务端状态同步

#### 3.1 核心概念

- [ ] 实现 `defineStore()` API（类似 Pinia 但更简洁）
- [ ] 支持 `ref()`、`computed()` 等组合式 API
- [ ] 深度集成 Alien Signals，实现更优性能

#### 3.2 基础示例目标

```ts
// stores/counter.ts
export const useCounterStore = defineStore(
  'counter',
  () => {
    const count = ref(0)
    const doubleCount = computed(() => count.value * 2)
    function increment() { count.value++ }
    return { count, doubleCount, increment }
  }
)
```

#### 3.3 服务端状态同步

- [ ] 支持从服务端获取初始状态
- [ ] 实现自动序列化和反序列化
- [ ] 支持状态水合（Hydration）

#### 3.4 插件系统

- [ ] 持久化插件（localStorage / sessionStorage）
- [ ] Vue DevTools 集成插件
- [ ] 插件 API 设计与文档

### Phase 4：服务端层 — Server（预计 4 周）

> SSR/SSG 引擎，API Routes 处理器

- [ ] 集成 Nitro 作为服务端引擎
- [ ] 实现 SSR（服务端渲染）
- [ ] 实现 SSG（静态站点生成）
- [ ] 实现 API Routes（`server/api/` 目录约定）
- [ ] 服务端中间件支持
- [ ] 状态层与服务端的数据桥接
- [ ] 编写服务端集成测试

### Phase 5：构建层 — Build（预计 3 周）

> 基于 Vite 的构建工具链

- [ ] 集成 Vite 6 作为开发服务器与构建工具
- [ ] 集成 Rolldown 作为生产构建打包器
- [ ] 实现开发模式 HMR（热模块替换）
- [ ] 配置生产构建优化（Tree-shaking、代码分割）
- [ ] 实现 CLI 工具（`taraxacum dev`、`taraxacum build`、`taraxacum preview`）
- [ ] 支持多种部署目标输出

### Phase 6：整合与开发者体验（预计 3 周）

> 将所有模块整合为完整框架

- [ ] 实现 `create-taraxacum` 脚手架工具
- [ ] 编写完整的入门文档
- [ ] 提供官方示例项目（starter template）
- [ ] 实现可插拔的功能模块系统
- [ ] 性能基准测试与优化
- [ ] 发布 Alpha 版本

### Phase 7：生态与稳定化（持续进行）

> 丰富生态，走向稳定

- [ ] 完善 API 参考文档
- [ ] 建设官方文档站点
- [ ] 社区反馈收集与迭代
- [ ] 安全审计
- [ ] 发布 Beta 版本
- [ ] 发布 1.0 正式版

---

## 模块依赖关系

```
taraxacum (整合包)
├── @taraxacum/core      ← Vue 3.6+ / Vapor Mode / Alien Signals
├── @taraxacum/router    ← 依赖 core，unplugin-vue-router
├── @taraxacum/store     ← 依赖 core，Alien Signals
├── @taraxacum/server    ← 依赖 core + router + store，Nitro
└── @taraxacum/build     ← 依赖以上所有，Vite 6 + Rolldown
```

## 设计原则

- **清晰接口解耦** — 各层之间通过清晰的接口解耦，可独立开发与测试
- **插件扩展机制** — 支持通过插件扩展框架功能
- **可插拔模块** — 各功能模块可按需引入，不强制全量依赖
- **类型安全** — 全链路 TypeScript 支持，提供完善的类型推导
- **性能优先** — 利用 Vapor Mode 和 Alien Signals 实现极致性能
