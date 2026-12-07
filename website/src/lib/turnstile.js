const TURNSTILE_VERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify";

/**
 * Detects requests originating from the native mobile app (Expo / React Native)
 * so they are not blocked by a browser-only Turnstile widget.
 * Web browser requests always send browser metadata (Origin/Sec-Fetch-Site or Mozilla UA)
 * and/or `deviceType: "website"`, so they are never bypassed.
 */
export function isMobileClientRequest(req, body = {}) {
  const clientPlatform = req.headers.get("x-client-platform")?.toLowerCase();
  if (clientPlatform === "mobile") {
    return true;
  }

  const deviceType = typeof body?.deviceType === "string" ? body.deviceType.toLowerCase() : "";
  if (deviceType === "ios" || deviceType === "android") {
    return true;
  }

  if (deviceType === "website") {
    return false;
  }

  // Browser requests include Origin / Sec-Fetch-Site or a standard browser User-Agent.
  const hasOrigin = Boolean(req.headers.get("origin"));
  const hasFetchSite = Boolean(req.headers.get("sec-fetch-site"));
  const userAgent = req.headers.get("user-agent") || "";
  const isBrowserUA = /Mozilla\//i.test(userAgent);

  if (hasOrigin || hasFetchSite || isBrowserUA) {
    return false;
  }

  // Authenticated Bearer calls from mobile (e.g. logged-in data-deletion request)
  const authHeader = req.headers.get("authorization") || "";
  if (authHeader.startsWith("Bearer ")) {
    return true;
  }

  // Native HTTP stacks used by React Native / Expo
  if (/Expo|ReactNative|okhttp|CFNetwork|Dalvik/i.test(userAgent)) {
    return true;
  }

  return false;
}

/**
 * Verifies a Cloudflare Turnstile token from an incoming Next.js API request.
 * Returns { success: true } when verified (or safely bypassed for mobile / unconfigured dev),
 * or { success: false, status: 400, message } on failure.
 */
export async function verifyTurnstileRequest(req, body = {}, options = {}) {
  const { allowMobileBypass = true } = options;
  const secretKey = process.env.TURNSTILE_SECRET_KEY;

  if (!secretKey) {
    console.warn("[Turnstile] TURNSTILE_SECRET_KEY is not set; skipping verification.");
    return { success: true, skipped: true };
  }

  if (allowMobileBypass && isMobileClientRequest(req, body)) {
    return { success: true, bypassed: "mobile" };
  }

  const token =
    (typeof body?.turnstileToken === "string" && body.turnstileToken.trim()) ||
    (typeof body?.["cf-turnstile-response"] === "string" && body["cf-turnstile-response"].trim()) ||
    "";

  if (!token) {
    return {
      success: false,
      status: 400,
      message: "Please complete the security verification.",
    };
  }

  const forwardedFor = req.headers.get("x-forwarded-for");
  const remoteIp = forwardedFor
    ? forwardedFor.split(",")[0].trim()
    : req.headers.get("x-real-ip") || undefined;

  const formData = new URLSearchParams();
  formData.set("secret", secretKey);
  formData.set("response", token);
  if (remoteIp) {
    formData.set("remoteip", remoteIp);
  }

  try {
    const response = await fetch(TURNSTILE_VERIFY_URL, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: formData.toString(),
      signal: AbortSignal.timeout(10000),
    });

    if (!response.ok) {
      console.error("[Turnstile] Siteverify HTTP error:", response.status);
      return {
        success: false,
        status: 502,
        message: "Security verification service unavailable. Please try again.",
      };
    }

    const result = await response.json();
    if (!result.success) {
      console.warn("[Turnstile] Verification failed:", result["error-codes"] || result);
      return {
        success: false,
        status: 400,
        message: "Security verification failed. Please try again.",
      };
    }

    return { success: true };
  } catch (error) {
    console.error("[Turnstile] Verification request error:", error);
    return {
      success: false,
      status: 502,
      message: "Unable to verify security check. Please try again.",
    };
  }
}
