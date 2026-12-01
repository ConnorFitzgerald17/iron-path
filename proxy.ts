import { NextResponse, type NextRequest } from "next/server";

// Iron Path is shut down. Every API call (RuneLite plugin, Discord, schedulers)
// gets a cheap 410 Gone without running any application code.
export function proxy(request: NextRequest) {
  if (request.nextUrl.pathname.startsWith("/api/")) {
    return NextResponse.json(
      { error: "iron_path_shut_down", message: "Iron Path has shut down and no longer accepts requests." },
      { status: 410, headers: { "Cache-Control": "public, max-age=3600" } }
    );
  }
  if (request.nextUrl.pathname !== "/") {
    return NextResponse.redirect(new URL("/", request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|icon.png|apple-icon.png|brand/).*)"]
};
