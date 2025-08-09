import {
  SignInButton,
  SignOutButton,
  UserButton,
  SignedIn,
  SignedOut,
  SignUpButton,
} from "@clerk/nextjs";
import Link from "next/link";

export const Navigation = () => {
  return (
    <nav className="bg-[var(--background)] border-b border-[var(--foreground)]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex-shrink-0">
            <h1 className="text-xl font-semibold text-[var(--foreground)]">
              Next.js App
            </h1>
          </div>
          <div className="flex items-center gap-4">
            {/* 未登录状态仅展示登录按钮 */}
            <SignedOut>
              <SignInButton mode="modal">
                {/* <button className="px-2 py-1 text-sm border border-neutral-300 dark:border-neutral-600 dark:text-neutral-200 dark:hover:bg-neutral-700">
                  Sign In
                </button> */}
              </SignInButton>

              {/* 不配置mode的两种情况
                  1.点击按钮会跳转到clerk托管的登录页面
                  2.自定义登出页面路由/sign-up 点击按钮可将路由指向自定义的登出页面 /sign-up
              */}
              <SignUpButton>
                {/* 自定义按钮 */}
                <button className="px-2 py-1 text-sm border border-neutral-300 dark:border-neutral-600 dark:text-neutral-200 dark:hover:bg-neutral-700">
                  Sign Up
                </button>
              </SignUpButton>
            </SignedOut>

            {/* 已登录状态仅展示用户信息和登出按钮 */}
            <SignedIn>
              <Link href={"/user-profile"}>Profile</Link>
              <SignOutButton />
            </SignedIn>
            {/* <UserButton/> */}
          </div>
        </div>
      </div>
    </nav>
  );
};
