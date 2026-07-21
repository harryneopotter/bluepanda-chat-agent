import { z } from "zod";

export const tenantIdSchema = z
  .string()
  .min(1)
  .regex(/^[a-z0-9-]+$/u);

export function parseTenantId(value: unknown): string {
  return tenantIdSchema.parse(value);
}
