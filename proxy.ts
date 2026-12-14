import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const LEAK_DETECTION_TARGET =
  "/blog/\u0643\u0634\u0641 \u062a\u0633\u0631\u0628\u0627\u062a \u0627\u0644\u0645\u064a\u0627\u0647 \u0628\u062f\u0648\u0646 \u062a\u0643\u0633\u064a\u0631 \u0641\u064a \u0627\u0644\u062e\u0631\u062c";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Old URL had a capital "P". Path matching in next.config redirects is
  // case-insensitive, so the exact-case check lives here to avoid a loop.
  if (pathname === "/Plumber-number-near-my-location") {
    const url = request.nextUrl.clone();
    url.pathname = "/plumber-number-near-my-location";
    return NextResponse.redirect(url, 308);
  }

  let decodedPathname = "";
  try {
    decodedPathname = decodeURIComponent(pathname).replace(/\s+/g, " ").trim();
  } catch {
    decodedPathname = pathname;
  }

  if (decodedPathname === LEAK_DETECTION_TARGET) {
    const url = request.nextUrl.clone();
    url.pathname = "/services/water-leak-detection";
    return NextResponse.redirect(url, 308);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/Plumber-number-near-my-location", "/blog/:path*"],
};
