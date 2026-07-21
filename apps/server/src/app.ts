import Fastify, { type FastifyInstance } from "fastify";

export function buildApp(): FastifyInstance {
  const app = Fastify({ logger: false });

  app.get("/health/live", () => ({ status: "ok" as const }));
  app.get("/health/ready", () => ({ status: "ok" as const, phase: "bootstrap" as const }));

  return app;
}
