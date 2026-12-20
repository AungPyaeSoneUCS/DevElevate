import { NextResponse } from "next/server";
import type { ZodSchema } from "zod";

export function apiError(message: string, status = 400) {
  return NextResponse.json({ error: message }, { status });
}

export async function parseBody<T>(
  request: Request,
  schema: ZodSchema<T>,
): Promise<{ data: T; error?: undefined } | { data?: undefined; error: NextResponse }> {
  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return { error: apiError("Invalid JSON body") };
  }

  const result = schema.safeParse(raw);
  if (!result.success) {
    return { error: apiError(result.error.issues[0]?.message ?? "Invalid input") };
  }
  return { data: result.data };
}
