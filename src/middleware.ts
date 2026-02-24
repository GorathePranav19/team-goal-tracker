export { auth as middleware } from "@/lib/auth";

export const config = {
  matcher: [
    "/demo/:path*",
    "/api/v1/:path*",
    "/admin/:path*",
    "/api/admin/:path*",
  ],
};
