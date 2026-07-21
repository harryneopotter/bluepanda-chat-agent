import { pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";

export const bootstrapChecks = pgTable("bootstrap_checks", {
  id: uuid("id").primaryKey().defaultRandom(),
  label: text("label").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow()
});
