# 🍔 校园点餐微信小程序

一个基于微信小程序 + Node.js + SQLite 的校园点餐系统，适合学习全栈小程序开发。

## ✨ 功能特性

### 用户端
- 🏠 首页商家列表展示
- 📋 商家菜品分类浏览
- 🛒 购物车功能
- 📝 订单创建与管理
- 📍 收货地址管理
- 👤 个人中心

### 订单流程
```
浏览商家 → 选择菜品 → 加入购物车 → 选择地址 → 提交订单 → 支付(模拟) → 查看状态
```

## 🛠️ 技术栈

| 层级 | 技术 |
|------|------|
| 前端 | 微信小程序原生开发 |
| 后端 | Node.js + Express |
| 数据库 | SQLite (better-sqlite3) |
| 认证 | JWT |

## 📁 项目结构

```
campus-food/
├── miniapp/                # 微信小程序前端
│   ├── app.js             # 应用入口
│   ├── app.json           # 应用配置
│   ├── app.wxss           # 全局样式
│   ├── pages/
│   │   ├── index/         # 首页（商家列表）
│   │   ├── category/      # 分类点餐页
│   │   ├── detail/        # 菜品详情页
│   │   ├── cart/          # 购物车页
│   │   ├── order/         # 订单列表页
│   │   ├── order-detail/  # 订单详情页
│   │   ├── address/       # 地址管理页
│   │   ├── address-edit/  # 地址编辑页
│   │   └── profile/       # 个人中心页
│   └── utils/
│       └── util.js        # 工具函数
│
├── server/                 # Node.js 后端服务
│   ├── app.js             # 服务入口
│   ├── init-db.js         # 数据库初始化
│   ├── package.json       # 依赖配置
│   ├── config/
│   │   └── db.js          # 数据库配置
│   ├── controllers/       # 控制器
│   ├── routes/            # 路由定义
│   ├── middleware/         # 中间件
│   └── utils/             # 工具函数
│
└── README.md
```

## 🚀 快速开始

### 1. 后端服务

```bash
cd server

# 安装依赖
npm install

# 初始化数据库
npm run init-db

# 启动开发服务器
npm run dev
```

服务将在 `http://localhost:3000` 启动。

### 2. 小程序端

1. 使用 [微信开发者工具](https://developers.weixin.qq.com/miniprogram/dev/devtools/download.html) 打开 `miniapp` 目录
2. 在 `miniapp/app.js` 中配置 `baseUrl` 为后端服务地址
3. 编译运行

## 📡 API 接口

### 用户模块
| 方法 | 路径 | 说明 |
|------|------|------|
| POST | `/api/user/login` | 微信登录 |
| GET | `/api/user/profile` | 获取用户信息 |
| PUT | `/api/user/profile` | 更新用户信息 |

### 商家模块
| 方法 | 路径 | 说明 |
|------|------|------|
| GET | `/api/merchant` | 获取商家列表 |
| GET | `/api/merchant/:id` | 获取商家详情 |

### 菜品模块
| 方法 | 路径 | 说明 |
|------|------|------|
| GET | `/api/dish/categories/:merchantId` | 获取分类列表 |
| GET | `/api/dish/list/:merchantId` | 获取菜品列表 |
| GET | `/api/dish/detail/:id` | 获取菜品详情 |

### 订单模块
| 方法 | 路径 | 说明 |
|------|------|------|
| POST | `/api/order` | 创建订单 |
| GET | `/api/order` | 获取订单列表 |
| GET | `/api/order/:id` | 获取订单详情 |
| PUT | `/api/order/cancel/:id` | 取消订单 |
| PUT | `/api/order/pay/:id` | 支付订单 |

### 地址模块
| 方法 | 路径 | 说明 |
|------|------|------|
| GET | `/api/address` | 获取地址列表 |
| POST | `/api/address` | 添加地址 |
| PUT | `/api/address/:id` | 更新地址 |
| DELETE | `/api/address/:id` | 删除地址 |
| PUT | `/api/address/default/:id` | 设置默认地址 |

## ⚙️ 环境变量

在 `server/` 目录下创建 `.env` 文件：

```env
PORT=3000
JWT_SECRET=your_secret_key
```

## 📝 注意事项

1. 首次运行需执行 `npm run init-db` 初始化数据库
2. 微信小程序登录需要在微信公众平台配置 AppID 和 AppSecret
3. 支付功能为模拟实现，实际使用需接入微信支付
4. 小程序开发时需开启「不校验合法域名」选项

## 📄 License

[MIT](LICENSE)
