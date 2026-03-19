import OpenAI from "openai";

let _client: OpenAI | null = null;

export function getOpenAIClient(): OpenAI {
  if (!_client) {
    _client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });
  }
  return _client;
}

export async function generateWordContext(
  esWord: string,
  trTranslation: string
): Promise<{ explanation: string; examples: string[] }> {
  const client = getOpenAIClient();

  const response = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      {
        role: "system",
        content:
          "Sen bir İspanyolca öğretmenisin. Verilen İspanyolca kelime için kısa bir bağlam açıklaması ve 2 örnek cümle üret. JSON formatında yanıt ver: { explanation: string, examples: string[] }",
      },
      {
        role: "user",
        content: `Kelime: "${esWord}" (Türkçe: ${trTranslation})`,
      },
    ],
    response_format: { type: "json_object" },
    temperature: 0.7,
  });

  const content = response.choices[0].message.content;
  if (!content) throw new Error("OpenAI boş yanıt döndürdü.");
  return JSON.parse(content);
}
