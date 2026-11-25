# 开发实施计划（DEV-PLAN）

- **项目**：小组宝 HistioPal · 组织细胞肿瘤工作台（`@xyb-community/histiocytic-neoplasms-workbench`）
- **日期**：`2026-11-25`
- **研究与临床核实声明**：**0 患者访谈 / 0 临床审核**。本计划按 M0–M6 阶段拆分交付物、文件边界与验收门禁。

---

## 1. 里程碑与分工矩阵

| 里程碑 | 目标与交付物 | 负责角色 | 文件边界 | 验收门禁 |
|---|---|---|---|---|
| **M0–M1 规格与临床研究文档** | 补全 10 份本病种原创文档（`SPEC`、`DEV-REQUIREMENTS`、`DEV-REQUIREMENTS-2026-11-25`、`DIFF-MATRIX`、`PATIENT-FLOW`、`SCENARIOS`、`USER-RESEARCH`、`INTERACTION-DESIGN`、`CLINICAL-DATA`、`DEV-PLAN`），注明 0 患者访谈/0 临床审核，零他病种残留 | `hn-analyst` | `docs/*.md` | `check-conformance.mjs` 文档项全绿；全局 grep 无他病种残留词 |
| **M4 临床试验快照库** | 编写 `scripts/fetch-histiocytic-trials-2026.mjs`，从 ClinicalTrials.gov API v2 抓取真实活动研究，产出 `research/histiocytic/` 四件套（`manifest.json`, `trials.jsonl`, `trials.sqlite`, `SUMMARY.md`）与 `research/trials-snapshot.json`（实测 **44 条**，含 13 条中国/港澳台站点） | `hn-analyst` | `scripts/fetch-histiocytic-trials-2026.mjs`, `research/histiocytic/*`, `research/trials-snapshot.json` | `node scripts/check-trial-snapshot.mjs .` 返回 `PASS` |
| **M2 原型基线（v0.1）** | 交付可交互 `prototypes/v0.1/`：温润琥珀珊瑚/绛紫赭石主题（`#8c3b4a` / `#662834` / `#fcf7f8`）、9 大一级菜单、26 条叶子路由、A/B 双档案+新建档案、4 组 8 项 194px 3D 翻转卡与一图秀、顶/底 `add-treatment` + `<dialog>`、垂体尿崩肾保护专护、35 号四段临床试验匹配、唯一源 `primer-data.js` | `hn-builder` | `prototypes/v0.1/*` | `probe-histiocytic-m2.mjs`、`probe-disease-primer.mjs`、`probe-page-view.mjs`、`check-css-classes.mjs` |
| **M3 生产装配与后端契约** | 将原型同步提升至 `public/`（全局名 `window.HISTIOCYTIC_APP` 与 `[histiopal]`），完善 `dsh/index.js`（API + UI 静态路由）、`src/client.js`（原生直挂 `conversation`）、`lib/trial-match.js`（三态匹配纯函数）及 `README.md` 四段疾病概要与 10 张截图墙 | `hn-builder` | `public/*`, `dsh/*`, `lib/*`, `src/*`, `README.md` | `check-ui-parity.mjs`、`check-trial-chain.mjs`、`check-trial-matching.mjs`、`check-agent-pane-contract.mjs` |
| **M5 测试与全量门禁** | 编写 `test/*.test.mjs` 覆盖档案 CRUD、8 项指标归一化、三态试验匹配（健康人群排除 `pct: 0` 与 `<2` 守卫）、私密感受三出口零泄漏、API 路由与 UI 静态服务 | `hn-builder` / `hn-auditor` | `test/*.test.mjs` | `npm run check` + `npm run audit` 全绿 |
| **M6 视觉截图、打包与独立审计** | 运行 `capture-shots.mjs` 生成 10 张 `docs/shots/v0.1/` 截图，`npm pack` 打出 `xyb-community-histiocytic-neoplasms-workbench-0.1.0.tgz`，由 `hn-auditor` 完成 5 项独立只读验收 | `hn-builder` / `hn-auditor` | `docs/shots/v0.1/*`, `*.tgz` | 三套探针全过、截图实看无缺陷、0 他病种残留 |

---

## 2. 关键风险与缓解措施

1. **多学科指标与分型混用风险**：组织细胞肿瘤涵盖 LCH、ECD、RDD 等不同亚型，既有血液肿瘤领域的 `PET_SUVMAX` 和 `cfDNA BRAF VAF%`，又有内分泌科中枢性尿崩症的 `URINE_OSM` 与 `SERUM_NA`。
   - **缓解**：所有亚型、免疫组化（`CD1a/Langerin/S100/CD68`）、分子突变与受累器官均采用「医生原话录入 + 确认状态」双字段，工作台绝不代医生做分型推导或 DDAVP 调量建议。
2. **试验匹配误导风险**：44 条活动研究中含 9 条观察性登记研究，且干预性试验对年龄段（儿童 vs 成人 LCH/ECD/RDD）及 MAPK 通路突变有严格限制。
   - **缓解**：严格执行 35 号三态匹配契约，健康人群专收/预防性疫苗硬性排除（`pct: 0`），药物靶点单列展示不进分母，可对照项 `< 2` 不输出百分数，固定展示「不是入组资格」与快照日期 `2026-11-25`。
3. **跨仓底本残留风险**：借鉴家族工程教训，所有新建文档与代码均以 `check-derivative-leftovers.mjs` 与跨病种禁用词表做硬门禁扫描，确保零命中。
