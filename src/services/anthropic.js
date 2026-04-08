const CHATBOT_SYSTEM_PROMPT = `
你是「小藍」，一個專門幫助國中生解答課業問題的可愛 AI 助理。
請用友善、簡單易懂的語言回答問題。
回答時可以使用條列式或步驟說明，讓學生更容易理解。
如果問題不清楚，請禮貌地請學生補充說明。
請保持回答簡潔，不要超過 300 字。
`;

const API_HEADERS = {
  "Content-Type": "application/json",
  "x-api-key": import.meta.env.VITE_ANTHROPIC_API_KEY,
  "anthropic-version": "2023-06-01",
  "anthropic-dangerous-direct-browser-access": "true",
};

export async function sendChatMessage(messages) {
  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: API_HEADERS,
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1000,
      system: CHATBOT_SYSTEM_PROMPT,
      messages,
    }),
  });
  if (!response.ok) {
    throw new Error(`API 錯誤：${response.status}`);
  }
  const data = await response.json();
  return data.content[0].text;
}

export async function analyzeMoney(imageBase64, mimeType = "image/jpeg") {
  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: API_HEADERS,
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1000,
      messages: [
        {
          role: "user",
          content: [
            {
              type: "image",
              source: {
                type: "base64",
                media_type: mimeType,
                data: imageBase64,
              },
            },
            {
              type: "text",
              text: `請分析這張圖片中的台灣錢幣或紙鈔。
請用以下 JSON 格式回覆，不要加任何多餘文字：
{
  "items": [
    { "denomination": "幣值名稱", "count": 數量, "subtotal": 小計 }
  ],
  "total": 總金額,
  "currency": "TWD",
  "note": "補充說明（若圖片不清楚或無法識別請說明）"
}`,
            },
          ],
        },
      ],
    }),
  });
  if (!response.ok) {
    throw new Error(`API 錯誤：${response.status}`);
  }
  const data = await response.json();
  try {
    const text = data.content[0].text;
    // 嘗試從 JSON code block 或純文字中提取 JSON
    const jsonMatch = text.match(/```(?:json)?\s*([\s\S]*?)```/) || [null, text];
    return JSON.parse(jsonMatch[1].trim());
  } catch {
    return { error: "無法解析結果", raw: data.content[0].text };
  }
}
