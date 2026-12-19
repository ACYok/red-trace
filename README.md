# 红踪英迹（red-trace）

“红踪英迹”是一款面向烈士纪念与红色文化传播的微信小程序平台，采用微信小程序原生前端与 Spring Boot 后端的前后端分离架构。小程序包含 15 个页面与 4 个 tabBar 入口（首页、英雄地图、社区、我的），后端按用户、AI 对话、社区话题、评论、烈士陵园、烈士信息、祭奠记录、英雄地图 8 个业务模块提供 REST 接口，支持烈士与陵园展示、线上祭奠、社区交流，并接入 DeepSeek Chat API 打造“红色记忆”AI 对话助手。

## 项目结构

```text
red-trace/
├── red_backend/          # Spring Boot 后端服务
│   ├── src/main/java/com/example/hzyj/
│   │   ├── HzyjApplication.java
│   │   └── demos/web/
│   │       ├── Controller/   # REST 接口
│   │       ├── Mapper/       # MyBatis Mapper
│   │       ├── config/       # Web MVC 与静态资源映射
│   │       └── st/           # 实体与 VO
│   └── src/main/resources/
│       └── application.properties
└── red_frontend/         # 微信小程序前端
    ├── pages/            # 页面
    ├── image/            # 图片资源
    ├── utils/
    ├── app.js / app.json / app.wxss
    └── project.config.json
```

## 技术栈

- 后端：Java 8、Spring Boot 2.6.13、MyBatis、MySQL、Maven
- 前端：微信小程序原生框架（WXML / WXSS / JavaScript）
- AI 对话：DeepSeek Chat API

## 功能模块

小程序包含 15 个页面与 4 个 tabBar 入口，后端划分为以下 8 个业务模块：

- 用户注册、登录与个人信息管理（含头像上传）
- 烈士与烈士陵园信息展示、搜索
- 英雄地图：按省份浏览与查询英雄地图数据
- 线上祭奠：支持献花、敬酒、敬礼、点烛 4 种纪念方式，记录祭奠数据、各方式互动次数与点赞
- 社区话题发布、图片上传、点赞、点击与热度统计、评论与回复
- 红色记忆 AI 对话助手（DeepSeek Chat API，`deepseek-chat` 模型）

## 后端启动

### 1. 准备环境

- JDK 8
- Maven 3.6+
- MySQL 5.7+ / 8.x

### 2. 创建数据库

创建名为 `red_test` 的数据库，并按 `Mapper` 中的 SQL 约定创建对应数据表。数据库连接地址可在 `red_backend/src/main/resources/application.properties` 中调整。

### 3. 配置环境变量

项目不会在代码中保存任何真实密钥，启动前请设置以下环境变量：

| 环境变量 | 说明 |
| --- | --- |
| `DEEPSEEK_API_KEY` | DeepSeek API Key |
| `DB_USERNAME` | MySQL 用户名，默认 `root` |
| `DB_PASSWORD` | MySQL 密码 |
| `AVATAR_UPLOAD_PATH` | 头像上传目录，默认 `./uploads/avatar/` |
| `HUATI_IMAGE_UPLOAD_PATH` | 话题图片上传目录，默认 `./uploads/huati_images/` |

PowerShell 示例：

```powershell
$env:DEEPSEEK_API_KEY="your-deepseek-api-key"
$env:DB_USERNAME="root"
$env:DB_PASSWORD="your-db-password"
```

### 4. 启动服务

```powershell
cd red_backend
mvn spring-boot:run
```

服务默认运行在 `http://localhost:8080`。

## 前端运行

1. 使用微信开发者工具导入 `red_frontend` 目录。
2. 在本地 `project.config.json` 或 `project.private.config.json` 中填写自己的小程序 AppID（仓库中默认使用占位符 `touristappid`）。
3. 前端接口默认请求 `http://localhost:8080`；若后端地址不同，请修改各页面中对应的请求地址或 `pages/mine/mine.js` 中的 `baseServerUrl`。
4. 本地调试时可在微信开发者工具中关闭“校验合法域名、web-view（业务域名）、TLS 版本以及 HTTPS 证书”。

`project.private.config.json` 属于本地私有配置，已加入 `.gitignore`，请勿提交。

## 后端接口前缀

| 前缀 | 模块 |
| --- | --- |
| `/api/user` | 用户登录、注册、信息与头像 |
| `/api/red-memory` | 红色记忆 AI 对话 |
| `/huati` | 社区话题与图片上传 |
| `/comments` | 评论与回复 |
| `/lsml` | 烈士陵园 |
| `/lsly` | 烈士信息 |
| `/note` | 祭奠记录 |
| `/sdkm` | 英雄地图相关数据 |

## 安全说明

- 请勿在代码或配置文件中提交任何 API Key、数据库密码、个人路径或私有 AppID。
- 所有敏感配置通过环境变量注入。
- 上传目录 `uploads/` 已加入 `.gitignore`，避免本地生成文件被提交。
