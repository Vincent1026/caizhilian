# 材智链 - 一站式新材料推广服务平台

## 项目简介

材智链是一个专业的新材料行业服务平台，致力于通过数字化手段连接产业链上下游，推动新材料产业的创新发展。

## 功能特性

### 核心页面
- **首页**: 展示平台核心服务、最新资讯、即将开始的活动
- **关于我们**: 介绍平台使命、愿景、价值观和服务内容
- **行业资讯**: 提供行业动态、技术前沿、政策解读等资讯
- **智库服务**:
  - 行业报告: 权威的市场分析和行业洞察
  - 企业库: 汇聚新材料行业优秀企业
  - 成果库: 收录技术创新成果和专利
  - 专家库: 行业权威专家信息
- **需求对接**: 精准匹配供需双方，促进产业链协作
- **会议活动**: 行业会议、论坛、培训等活动信息
- **联系我们**: 在线留言和联系方式

### 交互功能
- 搜索功能: 支持全局搜索和页面内搜索
- 标签过滤: 灵活的内容筛选机制
- 会员系统: 支持免费用户、VIP用户、企业用户
- 登录注册: 完整的用户认证流程

## 技术栈

- **前端框架**: React 18
- **开发语言**: TypeScript
- **构建工具**: Vite 5
- **样式方案**: Tailwind CSS
- **UI组件**: shadcn/ui
- **图标库**: Lucide React
- **路由管理**: React Router DOM
- **状态管理**: React Hooks

## 项目结构

```
caizhilian/
├── public/                 # 静态资源
├── src/
│   ├── components/         # 组件
│   │   ├── layout/        # 布局组件
│   │   │   ├── Navbar.tsx
│   │   │   └── Footer.tsx
│   │   └── ui/            # UI组件
│   │       ├── button.tsx
│   │       ├── card.tsx
│   │       ├── dialog.tsx
│   │       ├── dropdown-menu.tsx
│   │       ├── input.tsx
│   │       ├── tabs.tsx
│   │       └── badge.tsx
│   ├── data/              # 数据文件
│   │   └── mockData.ts    # 模拟数据
│   ├── lib/               # 工具函数
│   │   └── utils.ts
│   ├── pages/             # 页面组件
│   │   ├── Home.tsx
│   │   ├── About.tsx
│   │   ├── News.tsx
│   │   ├── ThinkTank.tsx
│   │   ├── ThinkTankReports.tsx
│   │   ├── ThinkTankCompanies.tsx
│   │   ├── ThinkTankAchievements.tsx
│   │   ├── ThinkTankExperts.tsx
│   │   ├── Requirements.tsx
│   │   ├── Events.tsx
│   │   └── Contact.tsx
│   ├── types/             # 类型定义
│   │   └── index.ts
│   ├── App.tsx            # 应用主组件
│   ├── main.tsx           # 应用入口
│   ├── vite-env.d.ts      # Vite类型定义
│   └── index.css          # 全局样式
├── index.html             # HTML模板
├── package.json           # 项目配置
├── tsconfig.json          # TypeScript配置
├── vite.config.ts         # Vite配置
├── tailwind.config.js     # Tailwind配置
└── postcss.config.js      # PostCSS配置
```

## 设计系统

本项目采用**苹果简约风格**设计理念:

- **色彩方案**:
  - 主色调: 蓝色 (#2563EB, #3B82F6)
  - 强调色: 橙色 (#F97316)
  - 背景色: 浅灰 (#F8FAFC)
  - 文本色: 深灰 (#1E293B)

- **字体**: Inter (无衬线字体)

- **设计风格**: Glassmorphism (玻璃拟态)
  - 背景模糊效果
  - 半透明层叠
  - 细微边框
  - 柔和阴影

## 快速开始

### 环境要求
- Node.js 18+
- npm 或 yarn

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

### 构建生产版本

```bash
npm run build
```

### 预览生产构建

```bash
npm run preview
```

## 开发说明

### 添加新页面

1. 在 `src/pages/` 目录下创建新的页面组件
2. 在 `src/App.tsx` 中添加路由配置
3. 在 `src/components/layout/Navbar.tsx` 中添加导航链接

### 添加新UI组件

本项目使用 shadcn/ui 组件库。如需添加新组件:

```bash
npx shadcn@latest add [component-name]
```

### 添加新图标

使用 Lucide React 图标库:

```tsx
import { IconName } from 'lucide-react'

<IconName className="w-5 h-5" />
```

## 浏览器支持

- Chrome (推荐)
- Firefox
- Safari
- Edge

## 许可证

本项目仅供学习和演示使用。

## 联系方式

- 官网: https://www.caizhilian.com
- 邮箱: contact@caizhilian.com
- 电话: 400-888-8888

---

**材智链** - 连接材料智能，驱动产业未来
