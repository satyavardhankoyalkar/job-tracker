import assert from "node:assert/strict";
import { before, test } from "node:test";
import request from "supertest";

process.env.MONGODB_URI ??= "mongodb://127.0.0.1:27017/job_tracker_test";

let app;
let clientOrigin;

before(async () => {
  ({ default: app } = await import("../src/app.js"));
  ({ config: { clientOrigin } } = await import("../src/config/env.js"));
});

test("health endpoint reports the service as healthy", async () => {
  const response = await request(app).get("/health");

  assert.equal(response.status, 200);
  assert.deepEqual(response.body, { status: "ok" });
});

test("unmatched routes use the centralized error response", async () => {
  const response = await request(app).get("/missing");

  assert.equal(response.status, 404);
  assert.deepEqual(response.body, { detail: "Route not found" });
});

test("CORS allows the configured React origin and excludes other origins", async () => {
  const allowed = await request(app)
    .get("/health")
    .set("Origin", clientOrigin);
  const blocked = await request(app)
    .get("/health")
    .set("Origin", "https://untrusted.example");

  assert.equal(allowed.headers["access-control-allow-origin"], clientOrigin);
  assert.equal(blocked.headers["access-control-allow-origin"], undefined);
});
