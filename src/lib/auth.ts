import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";

export const SESSION_COOKIE_NAME = "admin_session";
export const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 7; // 7 days

const TOKEN_VERSION = "v1";
const FALLBACK_PASSWORD = "atedelights2026";
const FALLBACK_SALT = "ate-cake-delights-hmac-session-secret-v1";

function getAdminPassword(): string {
  return process.env.ADMIN_PASSWORD || FALLBACK_PASSWORD;
}

function getSessionSecret(): string {
  const envSecret = process.env.SESSION_SECRET?.trim();
  if (envSecret && envSecret.length > 0) {
    return envSecret;
  }
  return crypto
    .createHash("sha256")
    .update(`${getAdminPassword()}::${FALLBACK_SALT}`)
    .digest("hex");
}

function signPayload(payload: string): string {
  return crypto
    .createHmac("sha256", getSessionSecret())
    .update(payload)
    .digest("base64url");
}

/**
 * Timing-safe password verification against ADMIN_PASSWORD.
 * Uses SHA-256 digests so Buffer lengths are always identical (32 bytes).
 */
export function verifyAdminPassword(input: string): boolean {
  if (typeof input !== "string" || input.length === 0) {
    return false;
  }
  const inputHash = crypto.createHash("sha256").update(input, "utf8").digest();
  const expectedHash = crypto
    .createHash("sha256")
    .update(getAdminPassword(), "utf8")
    .digest();
  return crypto.timingSafeEqual(inputHash, expectedHash);
}

/**
 * Creates a signed HMAC-SHA256 session token: v1.<iat>.<exp>.<sig>
 */
export function createSessionToken(nowSeconds?: number): string {
  const iat = nowSeconds ?? Math.floor(Date.now() / 1000);
  const exp = iat + SESSION_MAX_AGE_SECONDS;
  const payload = `${TOKEN_VERSION}.${iat}.${exp}`;
  const sig = signPayload(payload);
  return `${payload}.${sig}`;
}

/**
 * Verifies an HMAC-SHA256 session token using timing-safe comparison.
 * Rejects malformed, unsigned, expired, or forged tokens (e.g. "authenticated").
 */
export function verifySessionToken(token: string | undefined | null): boolean {
  if (!token || typeof token !== "string") {
    return false;
  }

  const parts = token.split(".");
  if (parts.length !== 4) {
    return false;
  }

  const [version, iatStr, expStr, providedSig] = parts;
  if (version !== TOKEN_VERSION) {
    return false;
  }

  if (!/^\d+$/.test(iatStr) || !/^\d+$/.test(expStr)) {
    return false;
  }

  const iat = Number.parseInt(iatStr, 10);
  const exp = Number.parseInt(expStr, 10);
  const now = Math.floor(Date.now() / 1000);

  if (!Number.isFinite(iat) || !Number.isFinite(exp) || exp < iat) {
    return false;
  }

  if (now >= exp) {
    return false;
  }

  const payload = `${version}.${iatStr}.${expStr}`;
  const expectedSig = signPayload(payload);

  const providedBuf = Buffer.from(providedSig, "utf8");
  const expectedBuf = Buffer.from(expectedSig, "utf8");

  if (providedBuf.length !== expectedBuf.length) {
    return false;
  }

  return crypto.timingSafeEqual(providedBuf, expectedBuf);
}

export function isAdminRequest(req: NextRequest): boolean {
  const token = req.cookies.get(SESSION_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}

export function requireAdminAuth(req: NextRequest): NextResponse | null {
  if (isAdminRequest(req)) {
    return null;
  }
  return NextResponse.json(
    {
      success: false,
      message: "Unauthorized. Silakan login sebagai admin terlebih dahulu.",
    },
    { status: 401 }
  );
}
