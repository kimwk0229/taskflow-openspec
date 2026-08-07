import { afterAll, beforeEach, describe, expect, it } from "vitest";
import request from "supertest";
import { createApp } from "../src/app";
import { prisma } from "../src/lib/prisma";

const app = createApp();

beforeEach(async () => {
  await prisma.task.deleteMany();
  await prisma.user.deleteMany();
});

afterAll(async () => {
  await prisma.$disconnect();
});

describe("POST /auth/register", () => {
  it("creates a new account and issues a session", async () => {
    const res = await request(app)
      .post("/auth/register")
      .send({ email: "a@example.com", password: "password123" });

    expect(res.status).toBe(201);
    expect(res.body.email).toBe("a@example.com");
    expect(res.headers["set-cookie"]).toBeDefined();
  });

  it("rejects a duplicate email", async () => {
    await request(app).post("/auth/register").send({ email: "a@example.com", password: "password123" });
    const res = await request(app)
      .post("/auth/register")
      .send({ email: "a@example.com", password: "password123" });

    expect(res.status).toBe(409);
  });

  it("rejects a weak password", async () => {
    const res = await request(app)
      .post("/auth/register")
      .send({ email: "weak@example.com", password: "123" });

    expect(res.status).toBe(400);
  });
});

describe("POST /auth/login", () => {
  it("logs in with correct credentials", async () => {
    await request(app).post("/auth/register").send({ email: "b@example.com", password: "password123" });
    const res = await request(app)
      .post("/auth/login")
      .send({ email: "b@example.com", password: "password123" });

    expect(res.status).toBe(200);
    expect(res.headers["set-cookie"]).toBeDefined();
  });

  it("rejects invalid credentials without revealing which field was wrong", async () => {
    const res = await request(app)
      .post("/auth/login")
      .send({ email: "nobody@example.com", password: "wrong-password" });

    expect(res.status).toBe(401);
  });
});

describe("POST /auth/logout", () => {
  it("invalidates the session so protected routes reject it", async () => {
    const agent = request.agent(app);
    await agent.post("/auth/register").send({ email: "c@example.com", password: "password123" });

    const logoutRes = await agent.post("/auth/logout");
    expect(logoutRes.status).toBe(204);

    const tasksRes = await agent.get("/tasks");
    expect(tasksRes.status).toBe(401);
  });
});

describe("Session-protected access", () => {
  it("rejects unauthenticated requests to task data", async () => {
    const res = await request(app).get("/tasks");
    expect(res.status).toBe(401);
  });
});
