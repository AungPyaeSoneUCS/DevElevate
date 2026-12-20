import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { apiError, parseBody } from "@/lib/api";
import { getUserFromRequest } from "@/lib/auth";
import { db } from "@/lib/db";
import { getSettingsRows } from "@/lib/queries";

const schema = z.object({
  site_name: z.string().trim().min(2).max(60).optional(),
  site_tagline: z.string().trim().min(2).max(120).optional(),
  allow_registration: z.boolean().optional(),
  maintenance_mode: z.boolean().optional(),
  weekly_goal: z.coerce.number().int().min(1).max(100).optional(),
  contact_email: z.string().trim().email().optional(),
});

export async function GET(request: NextRequest) {
  const user = getUserFromRequest(request);
  if (!user || user.role !== "admin") return apiError("Admin access required", 403);
  return NextResponse.json({ settings: getSettingsRows() });
}

export async function PUT(request: NextRequest) {
  const user = getUserFromRequest(request);
  if (!user || user.role !== "admin") return apiError("Admin access required", 403);

  const parsed = await parseBody(request, schema);
  if (parsed.error) return parsed.error;

  const upsert = db.prepare(
    "INSERT INTO settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value",
  );
  const update = db.transaction(() => {
    for (const [key, value] of Object.entries(parsed.data)) {
      if (value !== undefined) upsert.run(key, String(value));
    }
  });
  update();

  return NextResponse.json({ settings: getSettingsRows() });
}
