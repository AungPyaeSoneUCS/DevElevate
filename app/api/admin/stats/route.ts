import { NextRequest, NextResponse } from "next/server";
import { getUserFromRequest } from "@/lib/auth";
import { apiError } from "@/lib/api";
import { getDashboardStats } from "@/lib/queries";

export async function GET(request: NextRequest) {
  const user = getUserFromRequest(request);
  if (!user || user.role !== "admin") return apiError("Admin access required", 403);
  return NextResponse.json({ stats: getDashboardStats(user.id) });
}
