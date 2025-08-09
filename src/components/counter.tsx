"use client";
import { useAuth, useUser } from "@clerk/nextjs";
import { useState } from "react";

export const Counter = () => {
  const [count, setCount] = useState(0);

  // 客户端组件可以利用 useAuth或者useUser hooks来回去用户信息和登录状态
  const { userId, isLoaded, sessionId, getToken } = useAuth();
  //   const { user, isLoaded, isSignedIn } = useUser();

  if (!userId || !isLoaded) {
    return null;
  }

  return (
    <div>
      <div>Count {count}</div>
      <button onClick={() => setCount(count + 1)}>add Count</button>
    </div>
  );
};
