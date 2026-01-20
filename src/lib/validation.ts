import { ZodError, type ZodSchema } from "zod";

type ValidationResult<T> =
  | { success: true; data: T; errors: null }
  | { success: false; data: null; errors: Record<string, string> };

export function validateWithSchema<T>(schema: ZodSchema<T>, values: T): ValidationResult<T> {
  try {
    const data = schema.parse(values);
    return { success: true, data, errors: null };
  } catch (error) {
    if (error instanceof ZodError) {
      const errors = error.issues.reduce<Record<string, string>>((acc, issue) => {
        const key = issue.path.join(".") || "form";
        acc[key] = issue.message;
        return acc;
      }, {});
      return { success: false, data: null, errors };
    }
    return { success: false, data: null, errors: { form: "Unexpected validation error." } };
  }
}
