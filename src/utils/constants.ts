/**
 * constants - AgentForge 全局常量与枚举映射
 */
import type { AgentRole, AgentCapability } from '../types/agent';
import type { CollaborationMode } from '../types/forge';

// ===================== 应用常量 =====================

export const APP_NAME = 'AgentForge';
export const APP_VERSION = '0.1.0';
export const APP_DESCRIPTION = '多Agent聚合协作GUI平台';

// API
export const API_BASE_URL = 'http://localhost:8899/api/v1';
export const WS_BASE_URL = 'ws://localhost:8899/ws';

// 存储 Key
export const STORAGE_KEYS = {
  PROJECTS: 'agentforge_projects',
  AGENTS: 'agentforge_agents',
  SETTINGS: 'agentforge_settings',
  THEME: 'agentforge_theme',
  RECENT_PROJECTS: 'agentforge_recent_projects',
};

// ===================== Agent 常量 =====================

export const AGENT_ROLES: { value: AgentRole; label: string; desc: string }[] = [
  { value: 'orchestrator', label: '编排器', desc: '负责任务分解与流程编排' },
  { value: 'assistant', label: '助手', desc: '通用问答与辅助型Agent' },
  { value: 'executor', label: '执行器', desc: '执行具体任务操作' },
  { value: 'reviewer', label: '审查器', desc: '审核输出质量与安全性' },
  { value: 'custom', label: '自定义', desc: '自由定义角色行为' },
];

export const AGENT_CAPABILITIES: { value: AgentCapability; label: string; desc: string }[] = [
  { value: 'code_generation', label: '代码生成', desc: '生成各类编程语言代码' },
  { value: 'code_review', label: '代码审查', desc: '审查代码质量与安全性' },
  { value: 'web_search', label: '网页搜索', desc: '网络信息检索' },
  { value: 'file_operation', label: '文件操作', desc: '读写本地文件系统' },
  { value: 'data_analysis', label: '数据分析', desc: '处理和分析数据集' },
  { value: 'image_understanding', label: '图像理解', desc: '分析理解图像内容' },
  { value: 'tool_calling', label: '工具调用', desc: '调用外部API和工具' },
  { value: 'planning', label: '任务规划', desc: '分解和规划复杂任务' },
];

export const MODEL_OPTIONS = [
  { value: 'gpt-4o', label: 'GPT-4o' },
  { value: 'gpt-4-turbo', label: 'GPT-4 Turbo' },
  { value: 'claude-3.5-sonnet', label: 'Claude 3.5 Sonnet' },
  { value: 'claude-3-opus', label: 'Claude 3 Opus' },
  { value: 'gemini-1.5-pro', label: 'Gemini 1.5 Pro' },
  { value: 'deepseek-v3', label: 'DeepSeek V3' },
  { value: 'qwen-max', label: 'Qwen Max' },
];

// ===================== 流水线常量 =====================

export const COLLABORATION_MODES: { value: CollaborationMode; label: string; desc: string; icon: string }[] = [
  { value: 'sequential', label: '顺序执行', desc: '按拓扑顺序依次执行', icon: '→' },
  { value: 'parallel', label: '并行执行', desc: '所有Agent同时启动', icon: '⇉' },
  { value: 'conditional', label: '条件分支', desc: '根据输出动态路由', icon: '◇' },
  { value: 'iterative', label: '循环迭代', desc: '重复执行直到满足终止条件', icon: '↻' },
];

export const PIPELINE_TEMPLATES = [
  { id: 'code-review', name: '代码审查', description: '生成 → 审查 → 修复 → 测试', mode: 'sequential' as CollaborationMode },
  { id: 'research', name: '深度调研', description: '搜索 → 分析 → 总结 → 审查', mode: 'sequential' as CollaborationMode },
  { id: 'content-gen', name: '内容创作', description: '规划 → 草拟 → 润色 → 审查', mode: 'sequential' as CollaborationMode },
  { id: 'debate', name: '多角度辩论', description: '多个Agent并行论证，汇总最佳方案', mode: 'parallel' as CollaborationMode },
  { id: 'qa-workflow', name: 'QA 工作流', description: '生成用例 → 执行测试 → 报告', mode: 'sequential' as CollaborationMode },
];

// ===================== UI 常量 =====================

export const THEME = {
  colors: {
    primary: '#f59e0b',       // amber-400
    background: '#0f172a',    // slate-900
    surface: '#1e293b',       // slate-800
    surfaceHover: '#334155',  // slate-700
    text: '#f1f5f9',          // slate-100
    textSecondary: '#94a3b8', // slate-400
    border: 'rgba(255,255,255,0.06)',
    success: '#34d399',       // emerald-400
    warning: '#f59e0b',       // amber-400
    error: '#f87171',         // red-400
    info: '#60a5fa',          // blue-400
  },
  radius: 8,
  nodeWidth: 220,
  nodeHeight: 100,
};

export const DEFAULT_AGENT_TEMPLATE = {
  name: '',
  description: '',
  role: 'assistant' as AgentRole,
  model: 'gpt-4o',
  temperature: 0.7,
  maxTokens: 4096,
  systemPrompt: '',
  capabilities: [] as AgentCapability[],
  retryConfig: { maxRetries: 2, backoffFactor: 1.5 },
};
