# 途见

发现目的地、收藏想去的地方，并把景点、美食和住宿排进日程。行程保存在浏览器本地，无需登录。

## 本地运行

```bash
npm install
npm run dev
```

打开终端提示的本地地址（默认 `http://localhost:5173`）。

```bash
npm test    # 行程与搜索单测
npm run build
```

## 能做什么

- 按主题浏览京都、丽江、巴厘岛、张家界等目的地
- 查看景点、吃饭和住宿建议
- 生成 1–14 天行程，按天加入或移动项目
- 收藏目的地

## 技术

Vite + React + TypeScript。数据在 `src/data/destinations.ts`，行程状态在 `src/lib/trips.ts`。
