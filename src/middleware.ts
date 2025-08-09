import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

// 受保护路由
const isProtectedRoute = createRouteMatcher(["/user-profile"]);

// 公开路由
const isPublicRoute = createRouteMatcher(["/", "/sign-in(.*)", "sign-out(.*)"]);

// 管理员路由
const isAdminRoute = createRouteMatcher(["/admin(.*)"]);

export default clerkMiddleware(async (auth, req) => {
  const { userId, redirectToSignIn, sessionClaims } = await auth();
  if (!userId && !isPublicRoute(req)) {
    // 此处可以添加一些自定义逻辑处理
    return redirectToSignIn();
  }
  if (!isPublicRoute(req)) {
    // 保护方法会在用户未登录时自动将其重定向到托管在clerk上的登录页面
    await auth.protect();
  }

  if (isAdminRoute(req) && sessionClaims?.metadata.role !== "admin") {
    const url = new URL("/", req.url);
    return NextResponse.redirect(url);
  }
});

export const config = {
  matcher: [
    // Skip Next.js internals and all static files, unless found in search params
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    // Always run for API routes
    "/(api|trpc)(.*)",
  ],
};
