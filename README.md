# Sparse Control Paper Radar

Daily research digest for sparse control and optimization.

面向稀疏与结构化控制、网络化系统、输出反馈与测量预算、增益约束与非凸优化的公开论文归档。

## 公开网页版

根目录的 `index.html`、`app.js`、`style.css` 和 `data.js` 构成 GitHub Pages 网页。启用 Pages（Deploy from a branch，main，/(root)）后，可从项目主页访问。网页直接读取 `data/papers.json`；每日公开归档同步后页面可加载最新文献。公开版仅提供文献浏览、筛选、收藏和导出，不具备私人版的后台检索权限。

## 数据

- [完整公开文献索引](data/papers.json)：去重后的公开元数据与通用导读。
- [每日归档索引](data/index.json)：按北京时间收录日（而非出版日）组织。
- `data/YYYY/MM/YYYY-MM-DD.json`：每日新增条目，可使用 Git 历史查看变更。

来源：Crossref 期刊元数据、DataCite 的 arXiv DOI 元数据及人工精选。检索结果中的自动条目仅为关键词匹配，尚未人工精读，文献真实性与引用信息以出版社或预印本原文为准。DataCite 注册时间可能滞后于 arXiv 提交时间；检索覆盖也可能因限流而不完整。

## 源码

`source/` 保存网站核心前端、Worker 后端、D1 数据库迁移与构建脚本的可公开版本；不含私有站点 ID、服务凭据、个人研究笔记和收藏。此目录并非直接可在 GitHub Pages 运行的完整托管版本：克隆后须配置自己的 Worker/D1 或等价服务。

`scripts/export_public.py` 是公开备份的字段白名单与去敏工具：从本人的完整文献 API 备份中生成公开索引。请勿把原始私有数据或原始抽象全文提交到本仓库。

## 历史文献初始化

首次建库按约 3 个月的时间窗口回溯 2024-12-16 至 2026-12-16，分别检索 Crossref 期刊元数据与 DataCite arXiv DOI 元数据；按研究关键词筛选并按 DOI/arXiv ID 去重。历史候选条目仍按实际收录日归档，发表日期单独显示。搜索结果受查询上限、来源覆盖及限流影响，不保证穷尽所有相关论文。

## 更新方式

主文献库由后台任务检索，计划每天北京时间 08:00 运行；公开仓库作为同步后的归档。公开备份仅同步公开文献记录，不直接接管原站的数据库或私人访问设置。

本仓库只提供文献索引和导读，不提供论文 PDF 全文。所有文献版权归各权利人所有。
