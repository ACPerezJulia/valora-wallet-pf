import { describe, expect, it } from "vitest";
import supertest from "supertest";
import { app } from "../src/app";

describe("GET /health", () => {
  it("responde 200", async () => {
    const response = await supertest(app).get("/health");
    expect(response.status).toBe(200);
  });
});
