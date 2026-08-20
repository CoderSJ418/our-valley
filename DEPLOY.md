# DEPLOY.md · Cloudflare 直连部署（wrangler）

本机已确认：bash 网络可用、npx wrangler@4 可用（v4.124.0）。只差一次性授权。

## 第 1 步：一次性授权（只需一次，30 秒）

在这台电脑的任意终端（PowerShell 或 Git Bash）运行：

    npx wrangler login

会自动打开浏览器 → 登录 Cloudflare 账号 → 点 Allow 授权。完成后本地会保存登录态，之后部署不再需要登录。

> 如果 npx 拉包太慢，可先全局安装：npm i -g wrangler

## 第 2 步：创建 Pages 项目（首次）

    npx wrangler pages project create our-valley --production-branch main

## 第 3 步：部署 / 每次更新

    npx wrangler pages deploy deploy --project-name=our-valley

输出里会给出线上地址：https://our-valley.pages.dev

## 以后每次更新（我这边自动做）

1. 我同步最新代码到 deploy/
2. 跑第 3 步命令部署
3. 用浏览器核验线上版

## 绑定自定义域名 mengjing.ccwu.cc

部署成功、拿到 pages.dev 地址后，告诉我，我按以下之一完成：
- 用 wrangler/API 添加自定义域名（需要 account_id，wrangler whoami 可查）；
- 或你在 Dashboard：项目 → Custom domains → 添加 mengjing.ccwu.cc，Cloudflare 自动配 DNS。

## 兜底方案（不需要命令行）

Cloudflare Dashboard → Workers & Pages → Create → Pages → Direct Upload，把 deploy.zip（根目录即站点）拖进去。每次更新需要重新拖一次。

## 常见问题

- 提示未登录：先跑第 1 步。
- 项目已存在报错：跳过第 2 步直接第 3 步。
- 想换项目名：--project-name 换成别的，并把自定义域名指向新项目。