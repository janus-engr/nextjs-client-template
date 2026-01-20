const AUTH_STORAGE_KEY = "demo-auth";
const AUTH_COOKIE = "demo-auth";

export function getAuthState() {
  if (typeof window === "undefined") {
    return false;
  }
  const stored = window.localStorage.getItem(AUTH_STORAGE_KEY);
  return stored === "true";
}

export function setAuthState(isAuthenticated: boolean) {
  if (typeof window === "undefined") {
    return;
  }
  window.localStorage.setItem(AUTH_STORAGE_KEY, String(isAuthenticated));
  document.cookie = `${AUTH_COOKIE}=${isAuthenticated ? "1" : "0"}; path=/; SameSite=Lax`;
}

export function clearAuthState() {
  if (typeof window === "undefined") {
    return;
  }
  window.localStorage.removeItem(AUTH_STORAGE_KEY);
  document.cookie = `${AUTH_COOKIE}=0; path=/; SameSite=Lax`;
}

export { AUTH_COOKIE };
