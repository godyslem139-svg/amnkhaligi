import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Old URL had a capital "P". Path matching in next.config redirects is
// case-insensitive, so the exact-case check lives here to avoid a loop.
export function proxy(request: NextRequest) {
  if (request.nextUrl.pathname === "/Plumber-number-near-my-location") {
    const url = request.nextUrl.clone();
    url.pathname = "/plumber-number-near-my-location";
    return NextResponse.redirect(url, 308);
  }
  return NextResponse.next();
}

export const config = {
  matcher: "/Plumber-number-near-my-location",
};
