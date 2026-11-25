# Schema 冻结契约（小组宝 HistioPal · 组织细胞肿瘤工作台）

- 冻结日期：2026-11-25
- 初始迁移文件：`schema/0001_initial.sql`
- `0001_initial.sql` SHA-256：`ee6dc0b170545960b1764fa0700b26c7180eb57c4660ca7b90d37ac6e90bc30c`

## 冻结红线
1. 严禁修改已落库的 `0001_initial.sql`；后续变更一律新增 `0002_*.sql` 迁移文件。
2. 全库 0 判读类列、0 分期推算列、0 疗效/入选资格列；组织细胞肿瘤分型、MAPK 分子检测与受累器官分布仅存病历原话照录字段。
3. 私密字段 `is_private` 在看板摘要、复诊导出、AI 对话上下文三出口通过 `filterPublicRecords()` 强制过滤。
