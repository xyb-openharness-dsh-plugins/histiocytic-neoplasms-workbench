/* 36 号 · 疾病概要（组织细胞肿瘤 Histiocytic Neoplasms: LCH / ECD / RDD · 小组宝 HistioPal · NCCN #33）
 * 四段固定顺序：definition → evidence → landscape → trend
 * 仅陈述公开指南与实采事实，不作诊断或个体推荐。 */
window.DISEASE_PRIMER = {
  disease: '组织细胞肿瘤（Histiocytic Neoplasms: LCH / ECD / RDD · ICD-10: C96.0 / C96.6 / D76.3）',
  brand: '小组宝 HistioPal',
  updated: '2026-11-25',
  disclaimer: '本概要基于公开医学指南与本地整理资料撰写（当前 0 患者访谈 · 0 临床审核），仅供背景认知与复诊沟通准备，不构成诊断或个体化治疗选择。',
  sections: [
    {
      id: 'definition',
      title: '1. 定义',
      intro: '组织细胞肿瘤是一组起源于单核-巨噬细胞或树突状细胞谱系的罕见克隆性血液系统肿瘤，临床主要包括朗格汉斯细胞组织细胞增生症（LCH）、Erdheim-Chester 病（ECD）与 Rosai-Dorfman 病（RDD），常累及骨骼、垂体/中枢神经系统、腹膜后肾周、心血管及皮肤等多器官。',
      points: [
        '免疫组化与分子特征：LCH 典型表达 CD1a(+)、Langerin/CD207(+) 与 S100(+)；ECD 常见泡沫样组织细胞 CD68(+)、CD163(+)、Factor XIIIa(+) 而 CD1a(-)/Langerin(-)；RDD 典型表现 S100(+) 伴吞噬淋巴细胞现象（emperipolesis）。超过半数 LCH 与 ECD 携带 MAPK 通路驱动突变（以 BRAF V600E、MAP2K1、ARAF、KRAS/NRAS 为代表）。',
        '单系统与多系统受累口径：临床常由主诊医生根据全身 FDG PET-CT、脑/垂体 MRI 与骨髓/器官功能评估，区分单系统局部受累与多系统受累（含风险器官或中枢/心血管受累）；本工作台仅原话照录病历中的分型与受累器官清单，绝不系统推算。',
        '垂体尿崩症与多器官照护：垂体柄受累所致中枢性尿崩症（多饮、多尿、低晨尿渗透压）是 LCH 与 ECD 的常见早期表现，需长期配合去氨加压素（DDAVP）与血钠监测；ECD 患者常需同步关注肾周包绕（eGFR 与血压）及心血管随访。'
      ],
      sources: [
        {
          org: 'NCCN Clinical Practice Guidelines in Oncology',
          doc: 'Histiocytic Neoplasms (NCCN #33)',
          version: '公开指南条目',
          original: false,
          secondaryUrl: 'https://www.nccn.org/guidelines/guidelines-detail?category=1&id=1500',
          note: '官方入口（需注册访问原件）'
        },
        {
          org: 'Histiocyte Society / ECD Global Alliance',
          doc: 'Consensus Recommendations for Adult LCH, ECD & RDD',
          version: '国际共识',
          original: false,
          secondaryUrl: 'https://erdheim-chester.org/what-is-ecd/',
          note: '组织细胞学会与 ECD 全球联盟患者科普入口'
        }
      ]
    },
    {
      id: 'evidence',
      title: '2. 医学资料规范和指南情况',
      intro: '本工作台仅对照公开权威指南整理客观字段结构，明确标注来源与原件取得状态，所有数值解读与治疗决策均归主诊医生。',
      table: {
        head: ['机构', '文件', '版本 / 年份', '原件状态', '本台的用途'],
        rows: [
          ['NCCN', 'Histiocytic Neoplasms Guidelines (#33)', '公开条目', { url: 'https://www.nccn.org/guidelines/guidelines-detail?category=1&id=1500', kind: 'hub', text: '官方入口（需自行注册）↗', note: 'NCCN 临床版需在官网注册登录后阅读，本台未随包分发原件' }, '对齐 LCH/ECD/RDD 病理免疫组化、MAPK 分子检测、PET-CT 评估与靶向/化疗路径'],
          ['ECD Global Alliance / Blood', 'Adult LCH & ECD International Consensus', '国际共识', { nolink: true, text: '公开文献口径已核', note: '对齐全身 FDG PET-CT SUVmax、血浆 cfDNA BRAF VAF%、垂体尿崩与肾周随访口径' }, '明确 4 组 8 项监测指标与垂体尿崩/靶向安全专护字段，仅照录医生原话'],
          ['NCI CTCAE', 'Common Terminology Criteria for Adverse Events', 'v5.0', { url: 'https://ctep.cancer.gov/protocoldevelopment/electronic_applications/docs/CTCAE_v5_Quick_Reference_5x7.pdf', kind: 'pdf', text: '官方 PDF 原件 ↗' }, '光敏皮疹、关节痛、QTc 延长、视网膜病变、低钠血症与骨痛不良反应对照'],
          ['ClinicalTrials.gov', 'API v2 离线快照（44 条）', '2026-11-25', { url: 'https://clinicaltrials.gov/search?cond=Histiocytic%20Neoplasm', kind: 'hub', text: '官方检索入口 ↗', note: '官方检索入口，本台仅保存离线快照供粗筛对账' }, '展示研究三要素与粗筛符合度（登记状态未核实）']
        ]
      },
      sources: [
        {
          org: 'NCCN',
          doc: 'Histiocytic Neoplasms Guidelines (#33)',
          version: '官方入口',
          entry: true,
          url: 'https://www.nccn.org/guidelines/guidelines-detail?category=1&id=1500',
          note: 'NCCN 官网目录入口（需注册）'
        },
        {
          org: 'NCI CTCAE',
          doc: 'CTCAE v5.0 Quick Reference',
          version: 'v5.0',
          original: true,
          kind: 'pdf',
          url: 'https://ctep.cancer.gov/protocoldevelopment/electronic_applications/docs/CTCAE_v5_Quick_Reference_5x7.pdf',
          note: '公开 PDF 原件'
        }
      ]
    },
    {
      id: 'landscape',
      title: '3. 治疗版图与核心监测维度',
      ordering: {
        mode: 'source-order',
        sourceUrl: 'https://erdheim-chester.org/what-is-ecd/',
        rationale: '严格按照 NCCN #33 与国际组织细胞共识公开分类，依次呈现 MAPK 通路靶向治疗、传统化疗/免疫调节及内分泌器官支持治疗，不作个体排序推荐。'
      },
      intro: '组织细胞肿瘤治疗进入分子驱动的精准时代：BRAF/MEK 抑制剂显著改善了多系统与难治性 LCH/ECD 的代谢与症状控制，同时结合化疗、局部干预与长期垂体/肾脏保护管理。',
      points: [
        'MAPK 通路靶向治疗：对于 BRAF V600E 阳性 ECD/LCH 常采用 BRAF 抑制剂（维莫非尼、达拉非尼）单药或联合 MEK 抑制剂（考比替尼、曲美替尼）；对于非 BRAF V600E 突变（如 MAP2K1/KRAS/NRAS）或野生型病例，MEK 抑制剂（考比替尼、曲美替尼等）亦为指南常见路径。靶向期间需关注光敏皮疹/皮肤鳞癌筛查、关节痛、心电图 QTc、超声心动图 LVEF 与眼科视网膜随访。',
        '传统化疗与免疫调节：克拉屈滨（Cladribine）、低剂量阿糖胞苷（Ara-C）、长春花碱联合激素及来那度胺联合地塞米松（RDD 方案）仍在单系统多灶、初治成人 LCH 及特定亚型中具有重要地位。',
        '4 组 8 项核心监测：代谢与分子负荷（PET_SUVMAX、CFDNA_VAF）、炎症与血象（CRP、HB）、垂体尿崩与水电解质（URINE_OSM、SERUM_NA）及肾功与症状自评（EGFR、HISTIO_BONE_PAIN 离散节点）。',
        '以上仅为公开指南中的常见治疗路径与监测框架，不代表任何一项适合你；具体治疗方案、减量或停药调整需要问你的医生。'
      ],
      sources: [
        {
          org: 'ECD Global Alliance',
          doc: 'ECD & Histiocytic Disorders Treatment & Care Overview',
          version: '2025–2026',
          original: false,
          url: 'https://erdheim-chester.org/what-is-ecd/',
          secondaryUrl: 'https://erdheim-chester.org/what-is-ecd/',
          note: 'MAPK 靶向治疗、脏器受累监测与日常随访循证科普'
        }
      ]
    },
    {
      id: 'trend',
      title: '4. 临床研究趋势与长期随访照护',
      intro: '近年组织细胞肿瘤临床研究聚焦新一代泛 RAF/MEK/ERK 抑制剂、血浆 cfDNA 液体活检动态监测微小残留、低毒联合方案及长期停药复发规律探索。',
      points: [
        '液体活检与分子精准分层：血浆 cfDNA BRAF V600E VAF% 与全身 FDG PET-CT SUVmax 的双轨追踪，正越来越多用于辅助评估多系统 ECD/LCH 长期靶向维持与减量随访。',
        '多学科协作与慢病化照护：涉及血液科、内分泌科（尿崩症与垂体前叶激素替代）、肾内科（肾周纤维化与输尿管保护）、心内科及皮肤/眼科的协同随访，有助于提高长期生活质量。',
        '本台临床试验检索采用「研究目的 / 给药方式 / 用药方案与关键入排」三要素展示，并严格执行健康人群/预防性疫苗红线排除（直接判定「硬性条件不满足」pct: 0）。'
      ],
      sources: [
        {
          org: 'ClinicalTrials.gov',
          doc: 'Histiocytic Neoplasms Studies Snapshot (44 Studies)',
          version: 'API v2',
          entry: true,
          url: 'https://clinicaltrials.gov/search?cond=Histiocytic%20Neoplasm',
          note: '公开试验检索入口，具体入组资格以研究中心现场核实为准'
        }
      ]
    }
  ]
};
