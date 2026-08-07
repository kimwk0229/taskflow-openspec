import { afterAll, beforeEach, describe, expect, it } from "vitest";
import request from "supertest";
import { createApp } from "../src/app";
import { prisma } from "../src/lib/prisma";

const app = createApp();

async function registerAgent(email: string) {
  const agent = request.agent(app);
  await agent.post("/auth/register").send({ email, password: "password123" });
  return agent;
}

beforeEach(async () => {
  await prisma.task.deleteMany();
  await prisma.user.deleteMany();
});

afterAll(async () => {
  await prisma.$disconnect();
});

describe("POST /tasks", () => {
  it("creates a task defaulting to todo status", async () => {
    const agent = await registerAgent("owner1@example.com");
    const res = await agent.post("/tasks").send({ title: "Write tests" });

    expect(res.status).toBe(201);
    expect(res.body.status).toBe("todo");
    expect(res.body.title).toBe("Write tests");
  });

  it("rejects a task without a title", async () => {
    const agent = await registerAgent("owner2@example.com");
    const res = await agent.post("/tasks").send({});

    expect(res.status).toBe(400);
  });
});

describe("GET /tasks", () => {
  it("lists only the caller's own tasks", async () => {
    const owner = await registerAgent("owner3@example.com");
    const other = await registerAgent("other3@example.com");

    await owner.post("/tasks").send({ title: "Owner task" });
    await other.post("/tasks").send({ title: "Other task" });

    const res = await owner.get("/tasks");
    expect(res.status).toBe(200);
    expect(res.body).toHaveLength(1);
    expect(res.body[0].title).toBe("Owner task");
  });

  it("filters by status", async () => {
    const agent = await registerAgent("owner4@example.com");
    const created = await agent.post("/tasks").send({ title: "In progress task" });
    await agent.patch(`/tasks/${created.body.id}/status`).send({ status: "in-progress" });
    await agent.post("/tasks").send({ title: "Still todo" });

    const res = await agent.get("/tasks").query({ status: "in-progress" });
    expect(res.status).toBe(200);
    expect(res.body).toHaveLength(1);
    expect(res.body[0].status).toBe("in-progress");
  });
});

describe("PATCH /tasks/:id", () => {
  it("updates title and description for the owner", async () => {
    const agent = await registerAgent("owner5@example.com");
    const created = await agent.post("/tasks").send({ title: "Old title" });

    const res = await agent.patch(`/tasks/${created.body.id}`).send({ title: "New title" });
    expect(res.status).toBe(200);
    expect(res.body.title).toBe("New title");
  });

  it("denies updating another user's task", async () => {
    const owner = await registerAgent("owner6@example.com");
    const other = await registerAgent("other6@example.com");
    const created = await owner.post("/tasks").send({ title: "Owner task" });

    const res = await other.patch(`/tasks/${created.body.id}`).send({ title: "Hacked" });
    expect(res.status).toBe(404);
  });
});

describe("PATCH /tasks/:id/status", () => {
  it("transitions to a valid status", async () => {
    const agent = await registerAgent("owner7@example.com");
    const created = await agent.post("/tasks").send({ title: "Task" });

    const res = await agent.patch(`/tasks/${created.body.id}/status`).send({ status: "done" });
    expect(res.status).toBe(200);
    expect(res.body.status).toBe("done");
  });

  it("rejects an invalid status value", async () => {
    const agent = await registerAgent("owner8@example.com");
    const created = await agent.post("/tasks").send({ title: "Task" });

    const res = await agent.patch(`/tasks/${created.body.id}/status`).send({ status: "archived" });
    expect(res.status).toBe(400);
  });
});

describe("DELETE /tasks/:id", () => {
  it("deletes the owner's task", async () => {
    const agent = await registerAgent("owner9@example.com");
    const created = await agent.post("/tasks").send({ title: "Task" });

    const res = await agent.delete(`/tasks/${created.body.id}`);
    expect(res.status).toBe(204);

    const list = await agent.get("/tasks");
    expect(list.body).toHaveLength(0);
  });

  it("denies deleting another user's task", async () => {
    const owner = await registerAgent("owner10@example.com");
    const other = await registerAgent("other10@example.com");
    const created = await owner.post("/tasks").send({ title: "Owner task" });

    const res = await other.delete(`/tasks/${created.body.id}`);
    expect(res.status).toBe(404);

    const list = await owner.get("/tasks");
    expect(list.body).toHaveLength(1);
  });
});
