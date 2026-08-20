# 🌾 Our Valley · 我们的山谷

一个**星露谷风格的情侣纪念日网站**：把你们的回忆种成九块地、写进三封信、藏进宝石和星星鱼里。纯 HTML/CSS/JS，零依赖，免费部署到 Cloudflare Pages / GitHub Pages。

> 本项目最初是作者送给女友的七夕&三周年礼物，现开源为模板，供大家改成自己的故事。

## ✨ 功能

- 🌱 **九块回忆地**：每收一株作物翻开一张回忆卡
- 📮 **三封信**：收满 3 / 6 / 9 株，信箱依次解锁三封信（打字机效果）
- 🏠 **加密相册**：小屋里的照片用 AES-256-GCM 加密，输入纪念日数字解锁
- 📅 **山谷日历**：标记纪念日/节日，点开有故事
- 🎣 **钓鱼**：星星鱼小游戏，第 7 竿必中
- ⛏️ **挖矿**：三颗宝石对应三年，集齐有彩蛋
- 🏮 **孔明灯 & 烟花**：夜晚长按放灯、点天空放烟花
- 📋 **心愿清单**：想一起做的事，打勾会记住
- 🎵 **像素风小曲**：WebAudio 合成旋律，无需版权音乐

## 🚀 快速开始

```bash
# 本地预览（需要 HTTP，相册功能不能用 file:// 打开）
node serve.js   # 然后打开 http://localhost:8090

# 或者任意静态服务器
python -m http.server 8090
```

## ✍️ 改成你们的故事

所有文案都在 **`data.js`** 一个文件里：

| 字段 | 作用 |
|---|---|
| `meta.since` | 在一起的日期，标题页显示“已在一起 X 天” |
| `memories` | 9 条回忆（`phase` 阶段名 / `icon` / `text` 正文） |
| `letterDrafts` | 信件正文（`letterSign` 对应落款） |
| `wishlist` | 心愿清单 |
| `npc / fish / mining / calendar` | 村民台词、钓鱼/挖矿文案、日历事件 |

### 📸 照片墙

1. 把压缩好的照片（建议 ≤800px）放进 `photos_small/`
2. 编辑 `photos.captions.json` 写说明（文件名去掉扩展名作 key）
3. 运行：`node scripts/make-photos.mjs --password 你们的日子`
4. 生成 `photos.enc` 后，把 `data.js` 里 `photoWall.enabled` 改为 `true`

> ⚠️ **隐私提醒**：`photos.enc` 里是加密的私人照片，**不要提交到公开仓库**（已在 .gitignore 中排除）。

### 🎨 星露谷素材

本仓库**不包含**游戏素材（版权原因）。请到 [stardewvalleywiki.com](https://stardewvalleywiki.com) 自行下载以下文件放入 `assets/`：

```
assets/main-logo.png       标题徽标
assets/banner-left.png     标题左侧横幅
assets/banner-right.png    标题右侧横幅
assets/farmhouse.png       农场小屋
assets/parsnip.png         作物：防风草
assets/bluejazz.png        作物：蓝爵士花
assets/sweetgem.png        作物：甜宝石莓
assets/tex_stone.png       石砖纹理
assets/tex_grass_starter.png 草地纹理
assets/tex_wood_floor.png  木地板纹理
```

没有素材时站点也能跑，只是图片位显示空白；把素材补齐即为完整效果。

## ☁️ 部署

### Cloudflare Pages（推荐，支持自定义域名）

```bash
npx wrangler login
npx wrangler pages project create your-project --production-branch main
npx wrangler pages deploy . --project-name=your-project
```

### GitHub Pages

把仓库推到 GitHub 后，Settings → Pages → 选择分支根目录即可。

## 🛠️ 技术说明

- 零依赖：`index.html` + `style.css` + `data.js` + `main.js`
- 相册加密：PBKDF2-SHA256(100k) + AES-256-GCM，密钥是纪念日数字
- 进度保存：localStorage（长按标题徽标 3 秒可重置）
- 彩蛋：连续点 7 次标题徽标

## 📜 License

本仓库代码（HTML/CSS/JS/脚本/文档）采用 [MIT License](LICENSE)。

**素材版权声明**：星露谷物语（Stardew Valley）及相关素材版权归 ConcernedApe 所有；wiki 素材遵循 [CC BY-NC-SA 3.0](https://creativecommons.org/licenses/by-nc-sa/3.0/)。本项目不打包游戏素材，仅用于个人/非商业用途。请勿将游戏素材用于商业项目或公开再分发。
