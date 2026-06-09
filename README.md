# 衡水旅游攻略平台

一个现代化的旅游攻略分享平台，专注于展示衡水地区的旅游景点和用户分享的旅行经验。

## 🛠 技术栈

- **前端**: React 18 + Vite + Tailwind CSS + Framer Motion
- **后端**: PHP 8.1 + Apache
- **数据库**: MySQL 8.0
- **容器化**: Docker + Docker Compose

## ✨ 主要功能

- 🏛️ **热门景点展示**: 浏览衡水湖、武强年画博物馆等热门景点
- 📝 **攻略发布**: 用户可以发布和分享旅游攻略
- 👤 **用户系统**: 注册登录功能（无需验证码）
- 💬 **评论互动**: 用户可以对攻略进行评论
- 📱 **响应式设计**: 完美适配桌面端和移动端
- 🎨 **现代化UI**: 使用玻璃态效果、渐变色和流畅动画

## 🚀 快速启动

### 前置要求

- Docker Desktop 已安装并运行
- 确保端口 3000（前端）、8871（后端）、3307（数据库）未被占用

### 启动步骤

1. 克隆或下载项目到本地

2. 在项目根目录执行：
```bash
docker compose up --build
```

3. 等待容器启动完成（首次启动需要约3-5分钟下载镜像和构建）

4. 启动成功后访问：
   - **前端页面**: http://localhost:3000
   - **后端API**: http://localhost:8871

## 🔗 服务地址

| 服务 | 地址 | 说明 |
|------|------|------|
| 前端应用 | http://localhost:3000 | React SPA应用 |
| 后端API | http://localhost:8871/api | PHP REST API |
| MySQL数据库 | localhost:3307 | 用户名: travel_user<br>密码: travel_pass<br>数据库: hengshui_travel |

## 🧪 测试账号

系统已预置测试数据，可直接使用以下账号登录：

| 用户名 | 密码 | 说明 |
|--------|------|------|
| admin | password | 管理员账号 |
| traveler1 | password | 旅行达人 |
| photographer | password | 摄影师 |

## 📂 项目结构

```
prompt-871/
├── backend/               # PHP后端
│   ├── api/              # API接口
│   │   ├── auth/         # 认证接口
│   │   ├── attractions/  # 景点接口
│   │   └── guides/       # 攻略接口
│   ├── config/           # 配置文件
│   ├── init.sql          # 数据库初始化脚本
│   └── Dockerfile        # 后端Docker配置
├── frontend/             # React前端
│   ├── src/
│   │   ├── api/          # API调用
│   │   ├── components/   # React组件
│   │   ├── pages/        # 页面组件
│   │   ├── context/      # React Context
│   │   └── App.jsx       # 应用入口
│   ├── Dockerfile        # 前端Docker配置
│   └── nginx.conf        # Nginx配置
└── docker-compose.yml    # Docker编排配置
```

## 🎯 功能特点

### 页面导航
- **首页**: 展示热门景点和最新攻略
- **热门景点**: 浏览所有景点信息
- **旅游攻略**: 查看用户分享的攻略
- **发布攻略**: 登录后可发布攻略（支持Markdown格式）
- **登录/注册**: 简洁的用户认证界面

### 技术亮点
- ✅ 100% 容器化部署
- ✅ 前后端分离架构
- ✅ RESTful API设计
- ✅ 响应式布局
- ✅ 现代化UI设计（玻璃态、渐变、动画）
- ✅ 数据库持久化
- ✅ 预置演示数据

## 🛡️ 数据库说明

数据库在容器首次启动时自动初始化，包含：

- **景点数据**: 8个衡水特色景点
- **用户数据**: 3个测试用户
- **攻略数据**: 5篇示例攻略
- **评论数据**: 多条评论示例

## 🔧 开发说明

### 本地开发（不使用Docker）

前端开发：
```bash
cd frontend
npm install
npm run dev
```

后端需要配置PHP环境和MySQL数据库。

### 停止服务

```bash
docker compose down
```

### 清理数据并重新开始

```bash
docker compose down -v
docker compose up --build
```

## 📝 注意事项

1. 首次启动需要下载Docker镜像，可能需要几分钟
2. 数据库数据通过Docker Volume持久化
3. 登录注册功能已实现，无需验证码
4. 发布攻略需要先登录
5. 攻略内容支持Markdown格式

## 🎨 UI设计特色

- **配色方案**: 蓝色系为主色调，清新现代
- **玻璃态效果**: backdrop-blur实现的玻璃态卡片
- **流畅动画**: Framer Motion提供的页面过渡和交互动画
- **响应式布局**: Tailwind CSS Grid系统，完美适配各种屏幕

## 📄 License

MIT License

---

Made with ❤️ for Hengshui Travel
