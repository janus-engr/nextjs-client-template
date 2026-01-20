"use client";

import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";

export function AuthControls() {
  const { isAuthenticated, login, logout } = useAuth();

  return (
    <div className="flex items-center gap-2">
      <span className="text-xs text-slate-500">
        {isAuthenticated ? "Authenticated" : "Guest"}
      </span>
      {isAuthenticated ? (
        <Button size="sm" variant="ghost" onClick={logout}>
          Sign out
        </Button>
      ) : (
        <Button size="sm" onClick={login}>
          Sign in
        </Button>
      )}
    </div>
  );
}
