import autocannon from "autocannon";

const targetUrl = process.env.TARGET_URL ?? "http://localhost:3000";
const connections = Number(process.env.CONNECTIONS ?? 25);
const duration = Number(process.env.DURATION ?? 10);

console.log(
  `Running autocannon against ${targetUrl} (${connections} connections for ${duration}s)...`
);

const result = await autocannon({
  url: targetUrl,
  connections,
  duration,
});

console.log(autocannon.printResult(result));
console.log(
  `Summary: avg ${result.requests.average} req/s | p95 ${result.latency.p97_5} ms | p99 ${result.latency.p99} ms | errors ${result.errors} | 5xx ${result["5xx"]}`
);

if (result.errors > 0 || result["5xx"] > 0) {
  process.exitCode = 1;
}
