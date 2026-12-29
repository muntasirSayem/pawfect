import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";

export async function proxy(request) {
    const session = await auth.api.getSession({
        headers: await headers(),
    });

    const { pathname } = request.nextUrl;

    if (!session && pathname.startsWith("/dashboard")) {
        return NextResponse.redirect(new URL("/auth/login", request.url));
    }

    if (!session && pathname.startsWith("/all-pets/")) {
        return NextResponse.redirect(new URL("/auth/login", request.url));
    }

    if (
        session &&
        (pathname === "/auth/login" || pathname === "/auth/register")
    ) {
        return NextResponse.redirect(new URL("/", request.url));
    }

    return NextResponse.next();
}

export const config = {
    matcher: [
        "/all-pets/:path*",
        "/dashboard",
        "/dashboard/:path*",
        "/auth/login",
        "/auth/register",
    ],
};