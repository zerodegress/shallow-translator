import type { TranslatorConfig } from "./translator";

interface SettingsPageProps {
  config: TranslatorConfig;
  onChange: (config: TranslatorConfig) => void;
}

const DEFAULT_SYSTEM_PROMPT =
  "You are a translation engine. Translate the user's text from {sourceLang} to {targetLang}. Return only the final translation and nothing else: no explanations, no notes, no quotes, no prefixes (such as 'Translation:'), and no markdown. Preserve the original meaning, tone, line breaks, and formatting. If the input is empty, return an empty string.";

export function SettingsPage({ config, onChange }: SettingsPageProps) {
  function update(patch: Partial<TranslatorConfig>) {
    onChange({ ...config, ...patch });
  }

  return (
    <main className="settings-main">
      <div className="settings-box">
        <h2 className="settings-title">翻译设置</h2>

        <div className="settings-group">
          <label className="settings-label">提供商 API 地址</label>
          <input
            className="settings-input"
            type="text"
            placeholder="https://api.openai.com/v1"
            value={config.baseURL}
            onChange={(e) => update({ baseURL: e.target.value })}
          />
        </div>

        <div className="settings-group">
          <label className="settings-label">API Key</label>
          <input
            className="settings-input"
            type="password"
            placeholder="sk-..."
            value={config.apiKey}
            onChange={(e) => update({ apiKey: e.target.value })}
          />
        </div>

        <div className="settings-group">
          <label className="settings-label">模型</label>
          <input
            className="settings-input"
            type="text"
            placeholder="gpt-4o"
            value={config.model}
            onChange={(e) => update({ model: e.target.value })}
          />
        </div>

        <div className="settings-group">
          <label className="settings-label">
            系统提示词
            <span className="settings-hint">（留空使用默认）</span>
          </label>
          <textarea
            className="settings-input settings-textarea"
            placeholder={DEFAULT_SYSTEM_PROMPT}
            value={config.systemPrompt ?? ""}
            onChange={(e) =>
              update({ systemPrompt: e.target.value || undefined })
            }
          />
        </div>
      </div>
    </main>
  );
}
