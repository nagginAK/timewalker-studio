// Decides what each visitor sees.
// On timewalker.studio: the coming-soon page, except for the pages below that
// must keep working (payments, legal pages, the Stripe webhook).
// On the private timewalker-studio.vercel.app link: the full site, still being built.
// LAUNCH DAY: delete this file, and the real domain shows the full site.

import { NextResponse, type NextRequest } from "next/server";

const PUBLIC_DOMAINS = ["timewalker.studio", "www.timewalker.studio"];
const ALWAYS_OPEN = ["/coming-soon", "/api/", "/deposit", "/payment", "/privacy", "/terms"];

export function proxy(request: NextRequest) {
  const host = (request.headers.get("host") ?? "").split(":")[0].toLowerCase();
  const path = request.nextUrl.pathname;
  if (PUBLIC_DOMAINS.includes(host) && !ALWAYS_OPEN.some((p) => path.startsWith(p))) {
    const url = request.nextUrl.clone();
    url.pathname = "/coming-soon";
    return NextResponse.rewrite(url);
  }
  return NextResponse.next();
}

export const config = {
  // Skip Next.js's own files and anything with a file extension (fonts, images, icons).
  matcher: ["/((?!_next/|.*\\..*).*)"],
};
