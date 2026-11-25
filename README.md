# 小组宝 HistioPal · 组织细胞肿瘤工作台

> **定位声明**：面向组织细胞肿瘤（Histiocytic Neoplasms: LCH / ECD / RDD · 小组宝 HistioPal · NCCN #33 · ICD-10: C96.0 / C96.6 / D76.3）患者与照护者的本机优先病程整理与就诊准备工具。**仅做客观数据整理与复诊准备，绝不作诊断、不推算分期或风险分层、不推荐处方用药；所有结论与解读归主诊医生。**（当前文档与合成示例均为 `0 患者访谈 · 0 临床审核`。）

---

## 疾病概要

### 1. 定义
组织细胞肿瘤是一组起源于单核-巨噬细胞或树突状细胞谱系的罕见克隆性血液系统肿瘤，临床主要包括朗格汉斯细胞组织细胞增生症（LCH）、Erdheim-Chester 病（ECD）与 Rosai-Dorfman 病（RDD），常累及骨骼、垂体/中枢神经系统、腹膜后肾周及心血管等多器官。本工作台仅客观照录活检病理、免疫组化（CD1a/Langerin/CD207/S100/CD68/CD163/Factor XIIIa）、BRAF V600E/MAP2K1/MAPK 分子检测与受累器官病历原话，绝不系统推算。

### 2. 医学资料规范和指南情况
对齐 NCCN #33 组织细胞肿瘤指南、国际成人 LCH/ECD 共识客观记录口径及 NCI CTCAE v5.0 客观分级对照（骨痛、低钠血症、光敏皮疹、QTc 延长、视网膜病变等），所有数值解读与方案决策均归主诊医生。

### 3. 目前治疗全景概要
覆盖 MAPK 通路靶向治疗（维莫非尼、达拉非尼、考比替尼、曲美替尼单药或双靶联合）、传统化疗与免疫调节（克拉屈滨、低剂量阿糖胞苷、来那度胺联合地塞米松）及去氨加压素（DDAVP）垂体尿崩症替代与肾保护支持；已通过 ClinicalTrials.gov API v2 实采去重 **44 条**组织细胞肿瘤相关活动登记研究（`research/histiocytic/`，快照日期 `2026-11-25`，其中招募中 25 条、含中国/港澳台中心 13 条），粗筛严格排除健康人群与预防性疫苗试验（判「硬性条件不满足」`pct: 0`）。

### 4. 发展趋势
面向 4 组 8 项核心指标（`PET_SUVMAX`、`CFDNA_VAF`、`CRP`、`HB`、`URINE_OSM`、`SERUM_NA`、`EGFR`、`HISTIO_BONE_PAIN`［离散节点］）与垂体尿崩水电解质专护、BRAF/MEK 靶向皮肤/心眼安全随访、骨骼与肾周心血管保护、去氨加压素与垂体前叶激素替代的长期管理，结合私密记录三出口隔离（看板摘要 / 复诊导出 / AI 对话草稿）保护患者隐私。

---

## 界面实渲截图墙（v0.1.0 · 1280×860 @2x）

| 1. 档案 A 看板（单系统骨/垂体 LCH 伴尿崩症） | 2. 4 组 8 项 194px 定高 3D 翻转指标卡 |
| :---: | :---: |
| ![档案 A 看板](docs/shots/v0.1/01-dashboard-overview.png) | ![3D 翻转指标卡](docs/shots/v0.1/02-metrics-cards-flip.png) |
| 3. 多指标一图秀（曲线 + 泳道 + 离散节点） | 4. 治疗历程与新增治疗事件弹窗 |
| ![病情一图秀](docs/shots/v0.1/03-timeline-chart.png) | ![新增治疗事件](docs/shots/v0.1/04-treatment-dialog.png) |
| 5. 病理、免疫组化与 BRAF/MAPK 原话 | 6. 专护：垂体尿崩症与水电解质平衡 |
| ![病理与MAPK原话](docs/shots/v0.1/05-histio-pathology-mapk.png) | ![垂体尿崩专护](docs/shots/v0.1/06-care-pituitary-di.png) |
| 7. 临床试验三要素与 35 号 `.tc-score` 方块 | 8. 资料库与分子病理/PET-CT 报告原文 |
| ![临床试验对账](docs/shots/v0.1/07-trials-match.png) | ![资料报告](docs/shots/v0.1/08-records-docs.png) |
| 9. 私密记录区（三出口代码级隔离） | 10. `? 疾病概要` 整页浮窗（36 号） |
| ![私密隔离区](docs/shots/v0.1/09-visits-private.png) | ![疾病概要浮窗](docs/shots/v0.1/10-disease-primer.png) |

---

## 开发顺序与架构

- **数据层（`schema/` & `lib/db.mjs`）**：25 张规范化 SQLite 表，0 判读列；`lib/privacy.mjs` 的 `filterPublicRecords()` 负责看板摘要 / 复诊导出 / AI 对话草稿三出口私密隔离；支持 A/B 演示档案（`is_demo=1`）与「＋ 新建档案」（`is_demo=0`）并存。
- **前端工作台（`prototypes/v0.1/` → `public/`）**：9 大一级菜单 × 26 条叶子路由、250px 侧边栏、温润琥珀珊瑚/绛紫赭石主题（`#8c3b4a` / `#662834` / `#fcf7f8`）、194px 3D 翻转指标卡、全期独立归一化一图秀、治疗事件 `<dialog id="dialog">` 表单真实 POST 落库。
- **DSH 宿主插件（`dsh/` & `src/client.js` → `lib/client.js`）**：`customFrame: true`（业务区 65% / 原生 AI 面板 35%），直接挂载宿主 `conversation` 元素（不使用 `h(conversation)`），`agent-draft` 草稿只填不自动发送。

## 本地验证与打包

```bash
npm test
npm run check
npm run audit
node scripts/probe-histiocytic-m2.mjs
npm pack
```

感谢小x宝社区与 DataElement 社区。
