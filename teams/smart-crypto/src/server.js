// Entry point. PrimeCloud injects PORT and expects the app on 0.0.0.0.
//   node src/server.js              live Celina calls (needs CELINA_API_KEY)
//   node src/server.js --fixtures   saved responses, no credits used

import { createApp } from "./app.js";
import { usingFixtures } from "./celina.js";
import { aiEnabled, modelName } from "./summarize.js";

if (process.argv.includes("--fixtures")) process.env.USE_FIXTURES = "true";

const port = Number(process.env.PORT) || 8000;
const app = createApp();

const server = app.listen(port, "0.0.0.0", (error) => {
  if (error) {
    console.error(error);
    process.exit(1);
  }
  const celina = usingFixtures()
    ? "fixtures (no credits used)"
    : process.env.CELINA_API_KEY
      ? "live"
      : "live, but CELINA_API_KEY is not set!";
  console.log(`Smart Crypto listening on http://localhost:${port}`);
  console.log(`  Celina:       ${celina}`);
  console.log(`  AI summaries: ${aiEnabled() ? modelName() : "off (template sentences)"}`);
});

// PrimeCloud sends SIGTERM and waits 10 seconds before killing the container.
function shutdown(signal) {
  console.log(`${signal} received, shutting down`);
  server.close(() => process.exit(0));
  setTimeout(() => process.exit(0), 8000).unref();
}
process.on("SIGTERM", () => shutdown("SIGTERM"));
process.on("SIGINT", () => shutdown("SIGINT"));
