# 临床参考数据与试验快照说明（CLINICAL-DATA）

- **项目**：小组宝 HistioPal · 组织细胞肿瘤工作台（Histiocytic Neoplasms: LCH / ECD / RDD / JXG / HS · NCCN #33）
- **快照日期**：`2026-11-25`
- **研究与临床核实声明**：**0 患者访谈 / 0 临床审核**。本文档记录的指南索引、临床指标口径与临床试验快照均来自公开渠道，尚未经血液科/内分泌科/骨科临床医师审校，所有数据均为「未核实」静态参考，一切以主治医生及官方登记页为准。

---

## 1. 权威医学规范与指南参考索引（公开目录）

| 机构 | 文件名称 | 版本 / 年份 | 原件获取状态 | 本台用途 |
|---|---|---|---|---|
| NCCN | NCCN Clinical Practice Guidelines in Oncology: Histiocytic Neoplasms | 公开目录条目（#33，涵盖 LCH / ECD / RDD，具体最新版页码待核） | 未取得完整原件（据公开框架整理） | 亚型分类范围、受累器官评估结构、MAPK 靶向与全身化疗类别清单 |
| WHO | WHO Classification of Tumours of Haematopoietic and Lymphoid Tissues（第 5 版：组织细胞与树突状细胞肿瘤章节） | 2022 / 2024 第 5 版框架 | 未取得原件（据公开目录整理） | 现行标准亚型命名（LCH、ECD、RDD、JXG、HS）与克隆性髓系肿瘤定义 |
| Histiocyte Society | Consensus Recommendations for the Diagnosis and Clinical Management of LCH / ECD / RDD | 2013–2020 国际组织细胞协会系列公开共识（Blood 等发表） | 据公开文献摘要整理 | `CD1a/Langerin/S100/CD68/OCT2` 免疫组化面板、`BRAF V600E/MAP2K1` 检测与 PET-CT 代谢评估口径 |
| 中国罕见病联盟 / 中华医学会血液学分会 | 朗格汉斯细胞组织细胞增生症 / Erdheim-Chester 病相关专家共识与罕见病诊疗指南 | 公开临床文献与罕见病诊疗规范 | 公开可查 | 国内多学科随访路径（血液科+内分泌科中枢性尿崩症+骨科+肾内科）背景说明 |

> 说明：未取得原件的指南仅用于字段结构设计与术语命名对齐，不在工作台内引用具体条文、剂量或推荐等级。

---

## 2. 4 组 8 项核心指标临床数据口径

| 分组 | 字段键 | 显示名称 | 常见单位 | 数据来源 | 边界说明 |
|---|---|---|---|---|---|
| 代谢影像与分子负荷 | `PET_SUVMAX` | 全身 PET-CT 病灶 SUVmax | SUV | 核医学科 18F-FDG PET-CT 报告 | 原样记录报告中主病灶 SUVmax，不自动判定缓解等级 |
| 代谢影像与分子负荷 | `CFDNA_VAF` | 血浆 cfDNA BRAF VAF% | % | 外周血游离 DNA ddPCR / NGS 报告 | 记录突变等位基因频率与检测下限，不自动推导停药时机 |
| 炎症与造血监测 | `CRP` | C 反应蛋白 (CRP) | mg/L | 血清炎症生化检验单 | 记录原始值与实验室参考上限，辅助回顾全身炎症状态 |
| 炎症与造血监测 | `HB` | 血红蛋白 (HB) | g/L | 血常规检验单 | 常规造血功能与慢性病贫血随访项 |
| 垂体尿崩与水盐 | `URINE_OSM` | 晨尿渗透压 | mOsm/kg | 尿渗透压检验单 | 中枢性尿崩症与 DDAVP 替代治疗期间尿浓缩能力客观记录 |
| 垂体尿崩与水盐 | `SERUM_NA` | 血清钠 | mmol/L | 血清电解质检验单 | DDAVP 用药期间监测低钠/高钠风险，不做调药建议 |
| 肾脏器官功能 | `EGFR` | 估算肾小球滤过率 (eGFR) | mL/min/1.73m² | 肾功能生化检验单 | ECD 肾周受累或靶向/化疗期间肾功能保护监测项 |
| 症状与生活质量自评 | `HISTIO_BONE_PAIN` | 骨痛与多饮疲乏自评 | 0–10 分（离散节点） | 患者每日/每次自评 | 主观感受评分（一图秀离散节点呈现），与客观化验分区展示 |

---

## 3. 临床试验快照实测报告（M4 · 2026-11-25）

### 3.1 抓取方法与产出物
- **抓取脚本**：[fetch-histiocytic-trials-2026.mjs](file:///Users/qinxiaoqiang/Downloads/histiocytic-neoplasms-workbench/scripts/fetch-histiocytic-trials-2026.mjs)
- **数据源**：ClinicalTrials.gov API v2（`https://clinicaltrials.gov/api/v2/studies`）
- **快照日期**：`2026-11-25`
- **活动状态过滤**：`RECRUITING`、`NOT_YET_RECRUITING`、`ACTIVE_NOT_RECRUITING`、`ENROLLING_BY_INVITATION`
- **排除规则**：排除健康受试者专收、预防性疫苗、非组织细胞肿瘤适应症及单纯噬血细胞性淋巴组织细胞增多症（HLH）。
- **产出文件**：
  - [manifest.json](file:///Users/qinxiaoqiang/Downloads/histiocytic-neoplasms-workbench/research/histiocytic/manifest.json)（SHA-256 校验清单与统计元数据）
  - [trials.jsonl](file:///Users/qinxiaoqiang/Downloads/histiocytic-neoplasms-workbench/research/histiocytic/trials.jsonl)（44 条标准化 JSONL 记录）
  - [trials.sqlite](file:///Users/qinxiaoqiang/Downloads/histiocytic-neoplasms-workbench/research/histiocytic/trials.sqlite)（`trials` 表 44 行 + `source_statuses` 表 4 行，已通过 `node scripts/check-trial-snapshot.mjs .` 校验）
  - [SUMMARY.md](file:///Users/qinxiaoqiang/Downloads/histiocytic-neoplasms-workbench/research/histiocytic/SUMMARY.md)（统计汇总）
  - [trials-snapshot.json](file:///Users/qinxiaoqiang/Downloads/histiocytic-neoplasms-workbench/research/trials-snapshot.json)（前端/后端直接读取的离线聚合包）

### 3.2 实测统计数据（共 44 条活动研究）
- **检索式召回**：
  - `Langerhans Cell Histiocytosis`：101 条
  - `Erdheim-Chester Disease`：13 条
  - `Rosai-Dorfman Disease`：9 条
  - `Histiocytic Neoplasm`：100 条
  - 合并去重后活动研究 186 条 → 过滤排除 142 条 → **有效入库 44 条**。
- **招募状态**：`RECRUITING` 25 条 / `ACTIVE_NOT_RECRUITING` 16 条 / `ENROLLING_BY_INVITATION` 2 条 / `NOT_YET_RECRUITING` 1 条。
- **研究类型**：干预性（`INTERVENTIONAL`）35 条 / 观察性（`OBSERVATIONAL`）9 条。
- **临床分期（可跨多期）**：`PHASE2` 28 条 / `NA` 11 条 / `PHASE1` 5 条 / `PHASE3` 5 条 / `EARLY_PHASE1` 1 条。
- **亚型覆盖（关键词粗标）**：LCH 37 条 / ECD 12 条 / RDD 9 条 / Histiocytic Sarcoma 5 条 / JXG 4 条 / Histiocytic Neoplasm 3 条。
- **通路/靶点标签（关键词粗标）**：`ALK/NTRK/CSF1R` 13 条 / `MEK/MAP2K1` 13 条 / `克拉屈滨/阿糖胞苷/长春花碱` 10 条 / `BRAF/V600E` 10 条。
- **中国/港澳台研究中心**：**13 条**（涵盖中国医学科学院肿瘤医院/国家癌症中心、北京儿童医院、首都儿科研究所、上海儿童医学中心、上海交通大学医学院附属第九人民医院、上海长征医院、北京大学肿瘤医院、复旦大学附属中山医院、四川大学华西第二医院、重庆医科大学附属儿童医院、温州医科大学附属第二医院、安徽医科大学第二附属医院等），涉及芦沃美替尼（Luvometinib / FCN-159）单药或联合方案、达拉非尼/曲美替尼、阿糖胞苷联合沙利度胺治疗初治成人 LCH、来那度胺联合地塞米松（RD 方案）治疗 RDD、塞利尼索联合沙利度胺与地塞米松（XTD 方案）治疗复发难治成人 LCH 等。

### 3.3 刷新与核实策略
- 本快照为离线静态快照，前端与设置页固定显示 `快照日期：2026-11-25 · 未核实`。
- 如需更新，可再次运行 `node scripts/fetch-histiocytic-trials-2026.mjs` 并执行 `node scripts/check-trial-snapshot.mjs .` 校验一致性；拉取成功不等于医学核实，所有入排条件与招募状态仍须以官方登记页及研究医生确认为准。
