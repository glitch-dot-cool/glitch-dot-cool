import * as v from "valibot";

export class CmsValidationError extends Error {
  readonly context: string;
  readonly issues: v.BaseIssue<unknown>[];

  constructor(context: string, issues: v.BaseIssue<unknown>[]) {
    const summary = issues
      .map((issue) => {
        const path =
          issue.path?.map((part) => String(part.key ?? part)).join(".") ||
          "(root)";
        return `${path}: ${issue.message}`;
      })
      .join("; ");
    super(`CMS validation failed (${context}): ${summary}`);
    this.name = "CmsValidationError";
    this.context = context;
    this.issues = issues;
  }
}

export function parseCms<const TSchema extends v.GenericSchema>(
  schema: TSchema,
  data: unknown,
  context: string,
): v.InferOutput<TSchema> {
  const result = v.safeParse(schema, data);
  if (!result.success) {
    throw new CmsValidationError(context, result.issues);
  }
  return result.output;
}
