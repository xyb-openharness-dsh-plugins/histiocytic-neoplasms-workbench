/**
 * 身份常量：插件 id、API 前缀、数据根目录名、UI 入口（组织细胞肿瘤 · 小组宝 HistioPal · NCCN #33）。
 * `PLUGIN_ID` 必须与 cordis.patch.yml 的 insert id 一致（histio-main）。
 * `API_PREFIX` 必须为包名 slug（histiocytic-neoplasms-workbench）子串，保证路由同源不碰撞。
 */
export const PLUGIN_ID = 'histio-main'
export const PACKAGE_NAME = '@xyb-community/histiocytic-neoplasms-workbench'
export const API_PREFIX = 'histiocytic'
export const HOME_DIR = 'histiocytic'
export const DB_FILE = 'histiocytic_workbench.sqlite'
export const UI_ENTRY = 'index.html'
export const DEV_PORT = 7872
