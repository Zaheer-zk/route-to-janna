import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

import { getRoleHome } from "@/lib/roles";

export default withAuth(
  function middleware(request) {
    const token = request.nextauth.token;
    const pathname = request.nextUrl.pathname;
    const role = token?.role;

    if (pathname === "/admin/login" || pathname === "/teacher/login") {
      return NextResponse.next();
    }

    if (
      pathname.startsWith("/admin") &&
      role !== "ADMIN" &&
      role !== "SUPER_ADMIN"
    ) {
      return NextResponse.redirect(new URL(getRoleHome(role), request.url));
    }

    if (pathname.startsWith("/teacher") && role !== "TEACHER") {
      return NextResponse.redirect(new URL(getRoleHome(role), request.url));
    }

    const isStudentRoute = [
      "/dashboard",
      "/profile",
      "/my-courses",
      "/learn",
      "/grades",
      "/certificates",
      "/live-classes",
    ].some((route) => pathname.startsWith(route));

    if (isStudentRoute && role !== "STUDENT") {
      return NextResponse.redirect(new URL(getRoleHome(role), request.url));
    }

    return NextResponse.next();
  },
  {
    callbacks: {
      authorized: ({ token }) => Boolean(token),
    },
  },
);

export const config = {
  matcher: [
    "/admin/:path*",
    "/teacher/:path*",
    "/dashboard/:path*",
    "/profile/:path*",
    "/my-courses/:path*",
    "/learn/:path*",
    "/grades/:path*",
    "/certificates/:path*",
    "/live-classes/:path*",
    "/post-login",
  ],
};
