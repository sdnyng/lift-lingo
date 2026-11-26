# Lift Lexicon · 电梯行业专业英语

面向接待外国客户的电梯行业高频中英专业词汇表。按硬件、安全、安装、维保、商务等分类，支持中英检索与一键复制。

## 分类

- 整机与系统类型
- 井道与土建
- 轿厢与门系统
- 驱动与主机（含变频器 VFD / VVVF）
- 控制系统
- 安全装置
- 导轨与悬挂
- 机房与井道设备
- 扶梯与自动人行道
- 安装与调试
- 维保与故障
- 商务与接待用语

## 本地运行

```bash
npm install
npm run dev
```

浏览器打开 [http://localhost:3847](http://localhost:3847)。

## 固定公网访问（不依赖 Cloud Agent）

本项目已配置静态导出（`output: "export"`），可部署到 Vercel 或 GitHub Pages。

### 方案 A：Vercel（推荐）

1. 在 [vercel.com/account/tokens](https://vercel.com/account/tokens) 创建 Token  
2. 将 Token 以 `VERCEL_TOKEN` 名称加入 Cursor Cloud Agent Secrets（不要发到聊天里）  
3. 告知 Agent「已添加」，即可部署得到 `*.vercel.app` 固定地址  

或在本机：

```bash
npx vercel --prod
```

### 方案 B：GitHub Pages

1. 在 GitHub 新建公开仓库（例如 `sdnyng/lift-lingo`）并推送本仓库  
2. 仓库 Settings → Pages → Source 选 **GitHub Actions**  
3. 推送 `main` 后自动部署，地址形如 `https://sdnyng.github.io/lift-lingo/`

## 技术栈

Next.js · TypeScript · Tailwind CSS
