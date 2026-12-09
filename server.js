import http from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL(".", import.meta.url));
const PUBLIC = join(ROOT, "public");
const PORT = Number(process.env.PORT || 3000);
const MIME = { ".html":"text/html; charset=utf-8", ".css":"text/css; charset=utf-8", ".js":"text/javascript; charset=utf-8", ".json":"application/json; charset=utf-8", ".svg":"image/svg+xml", ".png":"image/png", ".webmanifest":"application/manifest+json" };

function send(res, status, data, type="application/json; charset=utf-8") {
  res.writeHead(status, { "Content-Type": type, "X-Content-Type-Options":"nosniff", "Referrer-Policy":"strict-origin-when-cross-origin" });
  res.end(type.startsWith("application/json") ? JSON.stringify(data) : data);
}
async function readBody(req) {
  let raw=""; for await (const chunk of req) { raw += chunk; if (raw.length > 32_000) throw new Error("Request too large"); }
  return raw ? JSON.parse(raw) : {};
}
async function modelReply(message, history=[]) {
  const endpoint = process.env.AETHER_MODEL_URL;
  const key = process.env.AETHER_MODEL_API_KEY;
  const model = process.env.AETHER_MODEL_NAME || "gpt-4o-mini";
  if (endpoint && key) {
    const response = await fetch(endpoint, {
      method:"POST",
      headers:{ "Content-Type":"application/json", "Authorization":`Bearer ${key}` },
      body:JSON.stringify({ model, messages:[...history.slice(-12), { role:"user", content:message }] })
    });
    if (!response.ok) throw new Error(`Model provider returned HTTP ${response.status}`);
    const data = await response.json();
    const content = data.choices?.[0]?.message?.content ?? data.output_text;
    if (!content) throw new Error("The model provider returned no text.");
    return { reply:content, mode:"connected-model", model };
  }
  return {
    reply:`AETHER demo mode is active. I received: "${message}". The chat interface and backend are working, but no AI model is connected yet. Add an OpenAI-compatible endpoint and API key in the server environment to enable real model responses. What would you like to explore next?`,
    mode:"demo"
  };
}
const server = http.createServer(async (req,res) => {
  try {
    const url = new URL(req.url, `http://${req.headers.host || "localhost"}`);
    if (req.method==="GET" && url.pathname==="/api/health") return send(res,200,{ status:"ok", name:"AETHER", version:"0.1.0", modelConfigured:Boolean(process.env.AETHER_MODEL_URL && process.env.AETHER_MODEL_API_KEY), timestamp:new Date().toISOString() });
    if (req.method==="POST" && url.pathname==="/api/chat") {
      const body=await readBody(req);
      const message=String(body.message || "").trim();
      if (!message || message.length>8000) return send(res,400,{ error:"Message must contain 1–8000 characters." });
      try { return send(res,200,await modelReply(message,Array.isArray(body.history)?body.history:[])); }
      catch (error) { return send(res,502,{ error:"The configured AI provider could not respond.", detail:error.message }); }
    }
    if (req.method==="GET" && url.pathname.startsWith("/api/")) return send(res,404,{error:"API route not found"});
    if (req.method!=="GET" && req.method!=="HEAD") return send(res,405,{error:"Method not allowed"});
    const requested=url.pathname==="/" ? "index.html" : decodeURIComponent(url.pathname.slice(1));
    const path=normalize(join(PUBLIC,requested));
    if (!path.startsWith(PUBLIC)) return send(res,403,{error:"Forbidden"});
    try { const data=await readFile(path); return send(res,200,data,MIME[extname(path)] || "application/octet-stream"); }
    catch { return send(res,404,"Not found","text/plain; charset=utf-8"); }
  } catch (error) { return send(res,400,{error:"Invalid request",detail:error.message}); }
});
server.listen(PORT,"0.0.0.0",()=>console.log(`AETHER v0.1.0 running at http://localhost:${PORT}`));
