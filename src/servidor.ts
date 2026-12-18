// Local-only HTTP server for ARA 1433 (127.0.0.1:14330).
import { createServer } from "node:http";
import { analyze, demo, SYNTHETIC } from "./core.ts";
import { PAGE } from "./pagina.ts";

export const PORT = 14330;

function publicResult(r: ReturnType<typeof demo>) {
  return { metrics: r.metrics, verdict: r.verdict, rows: r.rows };
}

export function makeServer() {
  return createServer((req, res) => {
    const send = (code: number, body: string, type = "application/json") => {
      res.writeHead(code, { "Content-Type": type });
      res.end(body);
    };
    if (req.method === "GET" && req.url === "/") {
      send(200, PAGE, "text/html; charset=utf-8");
    } else if (req.method === "GET" && req.url === "/api/health") {
      send(200, JSON.stringify({ ok: true, agente: "ara1433", porta: PORT }));
    } else if (req.method === "GET" && req.url === "/api/demo") {
      send(200, JSON.stringify(publicResult(demo())));
    } else if (req.method === "POST" && req.url === "/api/analyze") {
      let body = "";
      req.on("data", (c) => { body += c; });
      req.on("end", () => {
        try {
          const t = JSON.parse(body);
          send(200, JSON.stringify(publicResult(analyze(SYNTHETIC, t))));
        } catch (e) {
          send(400, JSON.stringify({ error: String(e) }));
        }
      });
    } else {
      send(404, JSON.stringify({ error: "not found" }));
    }
  });
}

export function serve(): void {
  makeServer().listen(PORT, "127.0.0.1", () => {
    console.log("ARA 1433 at http://127.0.0.1:" + PORT);
  });
}
