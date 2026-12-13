# Listing Guard 2026 — 亚马逊 Listing 合规自检工作台

一个给亚马逊运营用的免费开源小工具：把标题、商品亮点、五点描述、商品描述和后台搜索词粘贴进去，实时检查是否符合亚马逊的 Listing 规则，提交前先自查一遍，少踩坑。

**在线使用：** https://geminifeverhere.github.io/amazon-listing-guard/

## 特点

- **纯本地运行**：所有检查都在你的浏览器里完成，Listing 内容不上传到任何服务器。页面零外部依赖，下载 `index.html` 后断网也能用。
- **10 个站点**：美国、加拿大、英国、德国、法国、意大利、西班牙、澳大利亚、日本、印度，后台搜索词按各站点的字节上限计算（日本站含时尚类目 249 字节开关，印度站 199 字节）。
- **2026 新规**：标题 75 字符、商品亮点 125 字符、五点总字节、描述 2,000 字符，实时计数和超限提醒。
- **违禁词分类检查**：EPA/抗菌、FDA/医疗、未认证环保宣称、促销保证、站外引流、跨 ASIN 引流、刷评、贬低同行、常见商标误用，并对 bamboo、mold、LED/USB 等易误报情况做了语境校准。
- **运营顺手功能**：一键清洗后台搜索词（去标点、去重、剔除前台重复词）、五点整段粘贴或 Excel 横向复制自动拆分、清理 Emoji/符号、去除 HTML、Excel 横向复制。
- **自定义黑名单**：把自己类目的敏感词加进去，自动保存，实时拦截。
- **疑似品牌词 + 官方商标库入口**：自动提取疑似品牌词，一键跳到对应站点的官方商标查询网站。
- **四种界面语言**：简体中文、繁体中文、英文、日文。

## 使用方法

1. 打开在线链接，或下载本仓库的 `index.html` 用浏览器打开。
2. 选择站点，把 Listing 各字段粘贴进去。
3. 看右侧诊断报告：红色是高危项，建议修改后再提交；黄色是语境/格式提醒，确认无误可忽略。
4. 发现漏网的违禁词或有建议，点页面里的「上报漏网词 / 提建议」，会打开 GitHub Issues 预填页面。

## 免责声明

亚马逊的规则会随时间和类目变化，本工具的检查结果仅供参考，不能保证 Listing 一定通过审核。提交前请以卖家平台（Seller Central）的最新要求为准。商标是否侵权请以各国官方商标库的查询结果为准。

## 参与贡献

欢迎通过 [Issues](https://github.com/geminifeverhere/amazon-listing-guard/issues) 上报漏网词、误报和新规则，也欢迎提交 Pull Request。改代码后请运行 `node tests/run-tests.js` 确认检查通过。

## 许可证

[MIT](LICENSE)

---

# Listing Guard 2026 — Amazon Listing Compliance Checker

A free, open-source tool for Amazon sellers and operators. Paste your title, item highlights, bullet points, product description, and backend search terms, and get a real-time compliance check before you submit.

**Live demo:** https://geminifeverhere.github.io/amazon-listing-guard/

- 100% client-side: your listing copy never leaves your browser. Zero external dependencies; works offline from a single `index.html`.
- 10 marketplaces (US, CA, UK, DE, FR, IT, ES, AU, JP, IN) with per-marketplace backend search-term byte limits.
- 2026 rules: 75-character title, 125-character item highlights, bullet byte totals, 2,000-character description.
- Violation categories: EPA/antimicrobial, FDA/medical claims, uncertified eco claims, promotions/guarantees, off-Amazon contact, cross-ASIN promotion, review manipulation, disparagement, and common trademark misuse — with context calibration to avoid false positives (e.g. bamboo, silicone mold, LED/USB).
- One-click backend search-term cleaning, smart bullet splitting from paste/Excel, custom blacklist, suspected-brand extraction with official trademark database links.
- UI in Simplified Chinese, Traditional Chinese, English, and Japanese.

Amazon's rules change over time and vary by category. Results are for reference only; always verify against the latest Seller Central requirements before submitting.

Licensed under [MIT](LICENSE).
