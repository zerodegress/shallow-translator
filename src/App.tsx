import { useState } from "react";
import "./App.css";
import { SettingsPage } from "./SettingsPage";
import { translate, type TranslatorConfig } from "./translator";

const LANGUAGES = ["中文", "English"];

const STORAGE_KEY = "shallow_translator_config";

const DEFAULT_CONFIG: TranslatorConfig = {
  apiKey: "",
  baseURL: "https://api.openai.com/v1",
  model: "gpt-4o",
};

function loadConfig(): TranslatorConfig {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return { ...DEFAULT_CONFIG, ...JSON.parse(saved) };
  } catch {} // eslint-disable-line
  return DEFAULT_CONFIG;
}

type Page = "translator" | "settings";

function App() {
  const [page, setPage] = useState<Page>("translator");
  const [config, setConfig] = useState<TranslatorConfig>(loadConfig);
  const [sourceLang, setSourceLang] = useState<string | undefined>(undefined);
  const [targetLang, setTargetLang] = useState("English");
  const [inputText, setInputText] = useState("");
  const [outputText, setOutputText] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function handleConfigChange(next: TranslatorConfig) {
    setConfig(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  }

  async function handleTranslate() {
    if (!inputText.trim()) return;
    if (!config.apiKey || !config.baseURL || !config.model) {
      setError("请先在设置页面填写 API Key、提供商地址和模型");
      return;
    }
    setError(null);
    setLoading(true);
    try {
      const result = await translate(
        inputText,
        { sourceLang, targetLang },
        config,
      );
      setOutputText(result);
    } catch (e) {
      setError(e instanceof Error ? e.message : "翻译失败");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="translator-app">
      <header className="translator-header">
        <div className="logo">Shallow Translator</div>
        <nav className="header-nav">
          <a
            href="#"
            className={page === "translator" ? "active" : ""}
            onClick={(e) => {
              e.preventDefault();
              setPage("translator");
            }}
          >
            翻译器
          </a>
          <a
            href="#"
            className={page === "settings" ? "active" : ""}
            onClick={(e) => {
              e.preventDefault();
              setPage("settings");
            }}
          >
            设置
          </a>
        </nav>
        <div className="header-actions"></div>
      </header>

      {page === "settings" ? (
        <SettingsPage config={config} onChange={handleConfigChange} />
      ) : (
        <main className="translator-main">
          <div className="translator-box">
            <div className="panels">
              <div className="panel source-panel">
                <div className="lang-bar">
                  <div className="lang-list">
                    <button
                      className={`lang-btn ${sourceLang === undefined ? "active" : ""}`}
                      onClick={() => setSourceLang(undefined)}
                    >
                      检测语言
                    </button>
                    {LANGUAGES.map((lang) => (
                      <button
                        key={lang}
                        className={`lang-btn ${sourceLang === lang ? "active" : ""}`}
                        onClick={() => setSourceLang(lang)}
                      >
                        {lang}
                      </button>
                    ))}
                  </div>
                </div>
                <textarea
                  className="translation-input"
                  placeholder="输入要翻译的文本..."
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                />
                <div className="panel-footer">
                  <span className="char-count">{inputText.length} / 5000</span>
                  <div className="panel-actions">
                    <button
                      className="icon-btn"
                      onClick={() => navigator.clipboard.writeText(inputText)}
                      disabled={!inputText}
                    >
                      复制
                    </button>
                    <button
                      className="icon-btn"
                      onClick={() => {
                        setInputText("");
                        setOutputText("");
                        setError(null);
                      }}
                      disabled={!inputText}
                    >
                      清除
                    </button>
                  </div>
                </div>
              </div>

              <div className="swap-btn-wrapper">
                <button className="swap-btn" disabled>
                  ⇄
                </button>
              </div>

              <div className="panel target-panel">
                <div className="lang-bar">
                  <div className="lang-list">
                    {LANGUAGES.map((lang) => (
                      <button
                        key={lang}
                        className={`lang-btn ${targetLang === lang ? "active" : ""}`}
                        onClick={() => setTargetLang(lang)}
                      >
                        {lang}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="translation-output">
                  {error ? (
                    <span className="error-text">{error}</span>
                  ) : loading ? (
                    <span className="placeholder-text">翻译中...</span>
                  ) : outputText ? (
                    outputText
                  ) : (
                    <span className="placeholder-text">
                      翻译结果将显示在此处...
                    </span>
                  )}
                </div>
                <div className="panel-footer">
                  <span className="char-count"></span>
                  <div className="panel-actions">
                    <button
                      className="icon-btn"
                      onClick={() => navigator.clipboard.writeText(outputText)}
                      disabled={!outputText}
                    >
                      复制
                    </button>
                    <button className="icon-btn" disabled>
                      朗读
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="translate-btn-wrapper">
            <button
              className="translate-btn"
              onClick={handleTranslate}
              disabled={loading || !inputText.trim()}
            >
              {loading ? "翻译中..." : "翻译"}
            </button>
          </div>
        </main>
      )}
    </div>
  );
}

export default App;
