// Example Cloudflare Worker backend. Keep OPENAI_API_KEY in Worker Secrets.
export default {
  async fetch(request, env) {
    const cors = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    };
    if (request.method === "OPTIONS") return new Response(null, { headers: cors });
    const headers = { ...cors, "Content-Type": "application/json" };
    if (request.method !== "POST") return new Response(JSON.stringify({ error: "Use POST." }), { status: 405, headers });
    if (!env.OPENAI_API_KEY) return new Response(JSON.stringify({ error: "Backend secret is not configured." }), { status: 503, headers });
    try {
      const body = await request.json();
      const message = typeof body.message === "string" ? body.message.trim() : "";
      if (!message) return new Response(JSON.stringify({ error: "Message is required." }), { status: 400, headers });
      if (message.length > 6000) return new Response(JSON.stringify({ error: "Message is too long." }), { status: 413, headers });
      const ai = await fetch("https://api.openai.com/v1/responses", {
        method: "POST",
        headers: { "Authorization": `Bearer ${env.OPENAI_API_KEY}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "gpt-4.1-mini",
          instructions: "You are JARVIS, a helpful, clear, safe personal assistant. Be concise, explain things simply, and never claim to control the user's device or apps unless a connected tool actually does so.",
          input: message,
          max_output_tokens: 700
        })
      });
      const data = await ai.json();
      if (!ai.ok) return new Response(JSON.stringify({ error: "AI service request failed." }), { status: 502, headers });
      const reply = (data.output || []).flatMap(item => item.content || []).filter(part => part.type === "output_text").map(part => part.text).join("\n").trim();
      return new Response(JSON.stringify({ reply: reply || "I did not receive a text response." }), { headers });
    } catch (e) {
      return new Response(JSON.stringify({ error: "Invalid request or backend error." }), { status: 500, headers });
    }
  }
};