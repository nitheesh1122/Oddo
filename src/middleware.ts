import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
    function middleware(req) {
        const token = req.nextauth.token;
        const isAuth = !!token;
        const isAdmin = token?.role === "ADMIN";
        const isUserRoute = req.nextUrl.pathname.startsWith("/dashboard") ||
            req.nextUrl.pathname.startsWith("/trips") ||
            req.nextUrl.pathname.startsWith("/profile") ||
            req.nextUrl.pathname.startsWith("/community");
        const isAdminRoute = req.nextUrl.pathname.startsWith("/admin");

        // Redirect Admin to /admin if they try to access User routes
        if (isAuth && isAdmin && isUserRoute) {
            return NextResponse.redirect(new URL("/admin", req.url));
        }

        // Redirect User to /dashboard if they try to access Admin routes
        if (isAuth && !isAdmin && isAdminRoute) {
            return NextResponse.redirect(new URL("/dashboard", req.url));
        }
    },
    {
        callbacks: {
            authorized: ({ token }) => !!token,
        },
    }
);

export const config = {
    matcher: [
        "/dashboard/:path*",
        "/trips/:path*",
        "/profile/:path*",
        "/community/:path*",
        "/admin/:path*",
        "/search/:path*",
    ],
};
