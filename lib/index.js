import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "考拉兹序列";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "collatz",
    description: "生成 n 的考拉兹序列（遇偶除 2、遇奇乘 3 加 1，直到 1）。",
    parameters: {"n":{"type":"number","required":true,"description":"n"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => { let n = Math.abs(a.n) | 0, r = [n]; while (n !== 1) { n = n % 2 === 0 ? n / 2 : n * 3 + 1; r.push(n); if (r.length > 10000) break; } return { output: r }; })(args),
  }));
}

export { apply, inject, name };
