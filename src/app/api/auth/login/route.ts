import { NextRequest, NextResponse } from "next/server";

const DEFAULT_PASSWORD = process.env.ADMIN_PASSWORD || "atedelights2026";

export async function POST(req: NextRequest) {
  try {
    const { password } = await req.json();

    if (!password || password !== DEFAULT_PASSWORD) {
      return NextResponse.json(
        { success: false, message: "Password atau PIN admin salah." },
        { status: 401 }
      );
    }

    const response = NextResponse.json({
      success: true,
      message: "Login berhasil.",
    });

    // Set secure cookie
    response.cookies.set("admin_session", "authenticated", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7, // 7 days
      path: "/",
    });

    return response;
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Terjadi kesalahan pada server." },
      { status: 500 }
    );
  }
}
