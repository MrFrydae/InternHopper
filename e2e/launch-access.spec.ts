import { expect, test } from "@playwright/test";

test("keeps the local launch status available", async ({ request }) => {
  const response = await request.get("/api/launch");
  expect(response.status()).toBe(200);
});

test("rejects launch status requests for an external hostname", async ({ request }) => {
  const response = await request.get("/api/launch", {
    headers: { Host: "example.invalid:1455" },
  });
  expect(response.status()).toBe(403);
});

test("rejects requests for an external hostname before proxying upstream", async ({ request }) => {
  const response = await request.get("/api/v1/openai/models", {
    headers: { Host: "example.invalid:1455" },
  });
  expect(response.status()).toBe(403);
});

test("rejects launch requests without a local browser origin", async ({ request }) => {
  const response = await request.post("/api/launch", { data: { tool: "invalid-test-tool" } });
  expect(response.status()).toBe(403);
});

test("rejects a launch request with a different origin", async ({ request }) => {
  const response = await request.post("/api/launch", {
    data: { tool: "invalid-test-tool" },
    headers: { Origin: "https://example.invalid" },
  });
  expect(response.status()).toBe(403);
});

test("accepts a local origin for normal tool validation without launching a process", async ({ request }) => {
  const response = await request.post("/api/launch", {
    data: { tool: "invalid-test-tool" },
    headers: { Origin: "http://127.0.0.1:1455" },
  });
  expect(response.status()).toBe(400);
});
