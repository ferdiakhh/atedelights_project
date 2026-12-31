import { NextRequest, NextResponse } from "next/server";
import { isAdminRequest } from "@/lib/auth";
import { isSupabaseConfigured } from "@/lib/supabaseClient";

export async function GET(req: NextRequest) {
  const isAuthenticated = isAdminRequest(req);

  return NextResponse.json({
    authenticated: isAuthenticated,
    isSupabaseConfigured: isSupabaseConfigured(),
  });
}
