# 🛡️ Listing Guard 2026 — Amazon Listing 合规与全字段自检工作台

![License](https://img.shields.io/badge/License-MIT-blue.svg)
![Pure Frontend](https://img.shields.io/badge/100%25_Offline-Privacy_Safe-brightgreen)
![Languages](https://img.shields.io/badge/Languages-简_%7C_繁_%7C_EN_%7C_日-orange)
![Marketplaces](https://img.shields.io/badge/Amazon_Sites-10_Countries-blueviolet)

专为亚马逊卖家打造的 **2026 新规 Listing 全字段实时合规自检工具**。纯前端单文件运行，无需注册安装，**所有检测均在本地浏览器完成，绝不上传任何店铺文案或关键词数据**。

> A lightweight, 100% client-side Amazon Listing compliance & byte-limit checker built for the 2026 Amazon listing rules (75-char Title + 125-char Highlights). Zero server upload, privacy-first.

---

## 🚀 在线体验 (Live Demo)

👉 **[点击这里直接打开工具](https://geminifeverhere.github.io/amazon-listing-guard/)**

*(小提示：也可以直接下载仓库中的 `index.html` 文件到电脑桌面，双击即可断网离线永久使用)*

---

## ✨ 核心功能 (Features)

* **📋 2026 五大字段完整合规体检**：
  * **商品标题 (Item Name)**：75 字符硬红线监控、重复词 (>2 次) 拦截、联动检测 `Error 100476` 风险；media 类目（图书/音乐/影视）不受 75 字符上限约束，勾选「media 类目」后超限只提示、不报红。
  * **商品亮点 (Item Highlights)**：125 字符上限、逗号短语格式提醒及标题重复词去重。
  * **五点描述 (Bullet Points)**：255 字符最佳阅读线 / 500 字符上限预警、前 1,000 字节核心索引窗口进度条。
  * **商品描述 (Product Description)**：2,000 字符上限与违规 HTML 标签扫描。
  * **后台关键词 (Generic Keywords)**：按 UTF-8 真实字节精确计算，支持一键清洗标点与**跨字段智能去重**（自动剔除前台已出现的词）。
* **⚡ 五点一键粘贴自动拆分**：直接从 Word / Excel / 亚马逊前台复制整段五点粘贴进第 1 个框，自动识别换行与制表符拆分到 5 个独立框，并支持按文本或 Excel 格式反向一键复制。
* **🚨 9 大类违规词与红线语句扫描**：实时拦截 EPA 抗菌/农药词、FDA 医疗词、环保绝对化宣称、联系方式/邮箱/URL、跨 ASIN 交叉引流、诱导好评、贬低竞品以及 Emoji / 禁用符号，并给出合规替代词建议。
* **🌍 10 大站点 + 4 种界面语言**：支持 US / CA / UK / DE / FR / IT / ES / AU / JP（含日本站 499B 及服装类目 249B 切换）/ IN；界面支持 **简体中文 / 繁體中文 / English / 日本語** 一键切换。
* **🔍 专属黑名单 + 官方商标库快捷核查**：支持自定义保存类目竞品词库，一键直达美/澳/日/欧/WIPO 官方商标局查标。

---

## 📢 反馈与共建 (Feedback & Contributing)

亚马逊违禁词与品牌词库持续动态变化，如果你在使用中遇到**漏网的侵权品牌词、最新触发审核的敏感词**，或有新功能建议：
1. 可直接点击工具右上角的 **「上报漏网词 / 反馈」** 提交；
2. 或直接在本仓库的 **[Issues](https://github.com/geminifeverhere/amazon-listing-guard/issues)** 区留言。

如果这个小工具帮到了你的日常运营，欢迎点个右上角的 **⭐ Star** 支持一下！

---

## 📄 开源协议 (License)

本项目采用 [MIT License](LICENSE) 开源协议。工具检测结果仅供运营自查参考，具体合规要求请以亚马逊卖家平台最新官方政策为准。
