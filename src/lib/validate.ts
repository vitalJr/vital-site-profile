import type { z } from "zod";

/**
 * Validates `data` against `schema` at runtime and returns it unchanged, keeping its literal types
 * (`const T`), so ids like "korber" stay typed for the dictionaries.
 * Called at module load, so invalid content fails `next build` and the tests.
 */
export function validate<const T>(schema: z.ZodType, data: T, label: string): T {
  const result = schema.safeParse(data);
  if (!result.success) {
    throw new Error(
      `Invalid ${label}:\n${result.error.issues.map((i) => `  • ${i.path.join(".")}: ${i.message}`).join("\n")}`,
    );
  }
  return data;
}
