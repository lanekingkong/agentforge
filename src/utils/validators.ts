/**
 * validators - AgentForge 表单验证工具
 */

/** 验证 AgentConfig 必填字段 */
export function validateAgentConfig(config: Record<string, any>): { valid: boolean; errors: Record<string, string> } {
  const errors: Record<string, string> = {};

  if (!config.name?.trim()) errors.name = '名称必填';
  else if (config.name.length > 64) errors.name = '名称不超过64字符';
  else if (!/^[a-zA-Z0-9_\-\u4e00-\u9fff ]+$/.test(config.name)) errors.name = '名称含非法字符';

  if (!config.description?.trim()) errors.description = '描述必填';
  if (!config.systemPrompt?.trim()) errors.systemPrompt = '系统提示词必填';

  if (config.temperature != null && (config.temperature < 0 || config.temperature > 2)) errors.temperature = 'Temperature 范围 0~2';
  if (config.maxTokens != null && (config.maxTokens < 256 || config.maxTokens > 131072)) errors.maxTokens = 'Max Tokens 范围 256~131072';

  return { valid: Object.keys(errors).length === 0, errors };
}

/** 验证项目名称 */
export function validateProjectName(name: string): { valid: boolean; error?: string } {
  if (!name.trim()) return { valid: false, error: '名称必填' };
  if (name.length > 128) return { valid: false, error: '名称不超过128字符' };
  if (!/^[a-zA-Z0-9_\-\u4e00-\u9fff .()+]+$/.test(name)) return { valid: false, error: '名称含非法字符' };
  return { valid: true };
}

/** 验证 API Key 格式 */
export function validateApiKey(provider: string, key: string): { valid: boolean; error?: string } {
  if (!key.trim()) return { valid: false, error: 'API Key 必填' };
  const patterns: Record<string, RegExp> = {
    openai: /^sk-[A-Za-z0-9]{32,}$/,
    anthropic: /^sk-ant-[A-Za-z0-9\-_]{32,}$/,
  };
  const pattern = patterns[provider];
  if (pattern && !pattern.test(key)) return { valid: false, error: `${provider} API Key 格式不正确` };
  return { valid: true };
}

/** 验证 URL */
export function isValidUrl(str: string): boolean {
  try { new URL(str); return true; } catch { return false; }
}

/** 验证 WebSocket URL */
export function isValidWsUrl(str: string): boolean {
  return /^wss?:\/\/.+/.test(str);
}
