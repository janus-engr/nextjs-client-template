"use client";

import { useCallback, useEffect, useState } from "react";
import { getAuthState, setAuthState } from "@/lib/auth";

export function useAuth() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    setIsAuthenticated(getAuthState());
  }, []);

  const login = useCallback(() => {
    setAuthState(true);
    setIsAuthenticated(true);
  }, []);

  const logout = useCallback(() => {
    setAuthState(false);
    setIsAuthenticated(false);
  }, []);

  return { isAuthenticated, login, logout };
}
