import app from "./app.js";
import { connectDatabase } from "./config/database.js";
import { config } from "./config/env.js";

async function startServer() {
  await connectDatabase();

  app.listen(config.port, () => {
    console.log(`Express backend listening on port ${config.port}`);
  });
}

startServer().catch((error) => {
  console.error("Failed to start Express backend:", error.message);
  process.exitCode = 1;
});
