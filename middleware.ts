import { NextResponse, type NextRequest } from "next/server";

const HTML_LANG: Record<string, string> = {
  "/pt-br": "pt-BR",
  "/es-cl": "es-CL",
  "/en": "en",
};

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const requestHeaders = new Headers(request.headers);

  let lang = "pt-BR";
  if (pathname === "/es-cl" || pathname.startsWith("/es-cl/")) {
    lang = HTML_LANG["/es-cl"] ?? "es-CL";
  } else if (pathname === "/en" || pathname.startsWith("/en/")) {
    lang = HTML_LANG["/en"] ?? "en";
  } else if (pathname === "/pt-br" || pathname.startsWith("/pt-br/")) {
    lang = HTML_LANG["/pt-br"] ?? "pt-BR";
  }

  requestHeaders.set("x-html-lang", lang);

  return NextResponse.next({
    request: { headers: requestHeaders },
  });
}

export const config = {
  matcher: ["/pt-br/:path*", "/es-cl/:path*", "/en/:path*", "/pt-br", "/es-cl", "/en"],
};
