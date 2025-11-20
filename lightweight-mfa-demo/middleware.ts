import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { protectedRoutes, publicRoutes } from "./features/auth";

// Specify protected routes

export default async function middleware(req: NextRequest) {
  const path = req.nextUrl.pathname;
  const isProtectedRoute = protectedRoutes.includes(path);
  const isPublicRoute = publicRoutes.includes(path);

  const token = (await cookies()).get("app-token")?.value;

  return NextResponse.next();
}
