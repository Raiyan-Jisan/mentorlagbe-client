import { NextResponse } from "next/server";
import { getSessionCookie } from "better-auth/cookies";

/**
 * Lightweight cookie-only route protection for /dashboard/* (no DB calls).
 * Full role & DB verification runs inside the Dashboard layout and Express API.
 */
export function proxy(request) {
  const sessionCookie = getSessionCookie(request);

  if (!sessionCookie) {
    const signInUrl = new URL("/sign-in", request.url);
    const { pathname, search } = request.nextUrl;
    signInUrl.searchParams.set("callbackUrl", `${pathname}${search}`);
    return NextResponse.redirect(signInUrl);
  }

  return NextResponse.next();
}

export const config = {
    matcher: ["/dashboard/:path*", "/payment/success"],
};
