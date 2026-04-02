import OpenAI from "openai";

export interface TranslatorConfig {
  apiKey: string;
  baseURL: string;
  model: string;
  systemPrompt?: string;
}

export interface TranslateOptions {
  sourceLang?: string;
  targetLang: string;
}

const DEFAULT_SYSTEM_PROMPT = (sourceLang: string, targetLang: string) =>
  `You are a professional translator. Translate the following text from ${sourceLang} to ${targetLang}. Output only the translated text, without any explanation or additional content.`;

function buildClient(config: TranslatorConfig): OpenAI {
  return new OpenAI({
    apiKey: config.apiKey,
    baseURL: config.baseURL,
    dangerouslyAllowBrowser: true,
  });
}

function buildMessages(
  text: string,
  options: TranslateOptions,
  systemPrompt?: string,
): OpenAI.Chat.ChatCompletionMessageParam[] {
  const sourceLang = options.sourceLang ?? "auto";
  const prompt =
    systemPrompt ?? DEFAULT_SYSTEM_PROMPT(sourceLang, options.targetLang);
  return [
    { role: "system", content: prompt },
    { role: "user", content: text },
  ];
}

export async function translate(
  text: string,
  options: TranslateOptions,
  config: TranslatorConfig,
): Promise<string> {
  const client = buildClient(config);
  const messages = buildMessages(text, options, config.systemPrompt);

  const response = await client.chat.completions.create({
    model: config.model,
    messages,
    temperature: 0,
  });

  const result = response.choices[0]?.message?.content;
  if (!result) {
    throw new Error("No translation result returned");
  }
  return result;
}
