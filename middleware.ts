import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
  function middleware(req) {
    // Add any additional middleware logic here
    return NextResponse.next();
  },
  {
    callbacks: {
      authorized: ({ token }) => !!token,
    },
    pages: {
      signIn: "/auth/login",
    },
  }
);

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/admin/:path*",
    "/api/requests/:path*",
    "/api/messages/:path*",
    "/api/payments/:path*",
    "/api/profile/:path*",
    "/api/verification/:path*",
    "/api/search/:path*",
  ],
};

