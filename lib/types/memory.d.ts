/**
 * 跨会话记忆：vault `.study/memory.json`，键值笔记 + 保留键 `lastSummary`
 * （上次会话小结）。与 progress.json（临时进度位置）相互独立——
 * "清空进度"不触碰记忆，彻底重来才 study_memory(clear)。
 * @module memory
 */
/** 单条记忆值的长度上限（字符） */
export declare const MAX_MEMORY_VALUE = 4000;
/** 记忆键名长度上限（字符） */
export declare const MAX_MEMORY_KEY = 64;
/** 保留键：上次会话小结（get 时置顶显示） */
export declare const SUMMARY_KEY = "lastSummary";
/** 保留控制键：自迭代记忆开关（on/off，缺省关闭）。「_」前缀键为控制键，不参与普通计数。 */
export declare const AUTO_PREFS_KEY = "_autoPrefs";
/** 自迭代开关的合法值 */
export declare const AUTO_PREFS_VALUES: readonly ["on", "off"];
/** 自迭代开关的缺省值（键不存在即视为该值） */
export declare const AUTO_PREFS_DEFAULT = "off";
export interface MemoryState {
    notes: Record<string, string>;
    updatedAt?: string;
}
export declare function readMemory(file: string): Promise<MemoryState>;
export declare function writeMemory(file: string, state: MemoryState): Promise<void>;
/** 校验并规范化记忆键名：trim 后非空、≤64 字符、不含控制字符、不是原型相关保留名 */
export declare function normalizeMemoryKey(key: string): string;
/** 是否以可疑指令性语句开头（SEC-5） */
export declare function hasImperativeMemory(value: string): boolean;
/** 校验记忆值：字符串且 ≤4000 字符 */
export declare function checkMemoryValue(value: string): string;
/** 判断记忆键是否属于仅操作 Vault 笔记时参考的偏好键 */
export declare function isVaultPrefKey(key: string): boolean;
/**
 * 把单条记忆值渲染为干净的原生 Markdown：
 * - 统一换行并去掉首尾空行；
 * - 已具备 Markdown 结构（列表/标题/引用/代码围栏等）的值原样保留层级；
 * - 纯多行无结构文本按行转为短条目列表，消除平铺缩进错乱。
 */
export declare function renderMemoryValue(value: string): string;
/**
 * 自迭代写入防退化软提示：检测 `prefs.*` 是否被压缩成密集分号长句或超长单行。
 * 不拒绝写入（避免误伤用户手动记录），只在 `study_memory(set)` 返回时给出一行改写提示。
 */
export declare function checkMemoryStyleHint(key: string, value: string): string | null;
export interface StaleProgressHit {
    key: string;
    snippet: string;
}
/**
 * 检测记忆中疑似过期的进度句（进度位置应单一来源 study_progress；
 * prefs.* 只存偏好/惯例）。返回命中键与片段（≤3 条）。
 */
export declare function findProgressSentences(notes: Record<string, string>): StaleProgressHit[];
/** 是否为保留控制键（「_」前缀）；控制键由插件维护，不计入普通记忆条数 */
export declare function isControlKey(key: string): boolean;
/** 校验自迭代开关值：trim 后必须为 on/off */
export declare function normalizeAutoPrefsValue(value: string): string;
/** 格式化开关状态行（供 get 单键与 formatMemory 复用） */
export declare function formatAutoPrefs(value: string | undefined): string;
/** 格式化整份记忆（供 `study_memory(get)` 全量查看）：分层原生 Markdown，排除内部控制键与 updatedAt */
export declare function formatMemory(state: MemoryState): string;
export interface InjectionMemoryResult {
    readonly markdown: string;
    readonly expandedKeys: string[];
    readonly foldedVaultKeys: string[];
    readonly imperativeKeys: string[];
    readonly autoPrefsOn: boolean;
}
/**
 * 面向首步 `agent/pre-step` 静默注入的原生 Markdown 序列化：
 * 1. 严格过滤 `_autoPrefs` 等 `_` 前缀控制键与 `updatedAt` 元数据；
 * 2. 将 Vault/笔记类 `prefs.*` 键折叠为一行键名索引（仅在归档/操作笔记库时再按需读取）；
 * 3. 保留结构化 Markdown 分节，无 JSON 转义噪声。
 */
export declare function formatMemoryForInjection(state: MemoryState): InjectionMemoryResult;
