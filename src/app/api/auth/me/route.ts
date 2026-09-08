import { NextRequest, NextResponse } from "next/server";
import { isSupabaseConfigured } from "@/lib/supabaseClient";

export async function GET(req: NextRequest) {
  const session = req.cookies.get("admin_session");
  const isAuthenticated = session?.value === "authenticated";

  return NextResponse.json({
    authenticated: isAuthenticated,
    isSupabaseConfigured: isSupabaseConfigured(),
  });
}
