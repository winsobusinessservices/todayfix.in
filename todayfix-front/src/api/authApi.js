/**
 * authApi.js
 *
 * Axios instance wired with JWT auth for the TodayFix backend.
 *
 * Key backend details:
 *  - Auth base path: /auth  (public, no JWT needed)
 *  - POST /auth/login    { email, password }      → TokenResponse
 *  - POST /auth/register { name,email,password }  → UserDto (no auto-login)
 *  - POST /auth/refresh  (refreshToken in body OR HttpOnly cookie) → TokenResponse
 *  - POST /auth/logout   (clears cookie server-side) → 204
 *
 *  - Access token: sent as Authorization: Bearer <token> header
 *  - Refresh token: returned in TokenResponse body AND set as HttpOnly cookie
 *    The cookie is forwarded automatically via Vite proxy (withCredentials: true)
 *
 * Token storage:
 *   TF_ACCESS  → localStorage (access token string)
 *   TF_REFRESH → localStorage (refresh token string, backup)
 */

import axios from "axios";

// ── Storage keys ────────────────────────────────────────────────────────────
export const TOKEN_KEYS = {
  access: "TF_ACCESS",
  refresh: "TF_REFRESH",
};

export const tokenStorage = {
  getAccess: () => localStorage.getItem(TOKEN_KEYS.access),
  getRefresh: () => localStorage.getItem(TOKEN_KEYS.refresh),
  setTokens: (accessToken, refreshToken) => {
    if (accessToken) localStorage.setItem(TOKEN_KEYS.access, accessToken);
    if (refreshToken) localStorage.setItem(TOKEN_KEYS.refresh, refreshToken);
  },
  clear: () => {
    localStorage.removeItem(TOKEN_KEYS.access);
    localStorage.removeItem(TOKEN_KEYS.refresh);
  },
};

// ── Axios instance ──────────────────────────────────────────────────────────
// All paths go directly to Spring Boot backend on :8080
export const authClient = axios.create({
  baseURL: "http://localhost:8080",
  withCredentials: true, // Required: sends/receives the HttpOnly refreshToken cookie
  // headers: { 'Content-Type': 'application/json' },
});

// ── Request interceptor: inject access token ────────────────────────────────
authClient.interceptors.request.use(
  (config) => {
    const token = tokenStorage.getAccess();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

// ── Refresh state (prevents concurrent refresh races) ───────────────────────
let isRefreshing = false;
let pendingQueue = [];

const processQueue = (error, token = null) => {
  pendingQueue.forEach(({ resolve, reject }) => {
    if (error) reject(error);
    else resolve(token);
  });
  pendingQueue = [];
};

// ── Response interceptor: silent refresh on 401 ─────────────────────────────
authClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // Skip auth endpoints themselves to avoid infinite loops
    const isAuthEndpoint = originalRequest?.url?.startsWith("/auth/");
    if (
      isAuthEndpoint ||
      error.response?.status !== 401 ||
      originalRequest?._retry
    ) {
      return Promise.reject(error);
    }

    const refreshToken = tokenStorage.getRefresh();
    // If no stored refresh token, the cookie might still work — try anyway
    // unless we already know there's nothing to use
    if (!refreshToken && !document.cookie.includes("refreshToken")) {
      handleAuthFailure();
      return Promise.reject(error);
    }

    if (isRefreshing) {
      return new Promise((resolve, reject) => {
        pendingQueue.push({ resolve, reject });
      }).then((newToken) => {
        originalRequest.headers.Authorization = `Bearer ${newToken}`;
        return authClient(originalRequest);
      });
    }

    originalRequest._retry = true;
    isRefreshing = true;

    try {
      // Send refreshToken in body (cookie is also forwarded automatically)
      const { data } = await authClient.post("/auth/refresh", {
        refreshToken: refreshToken || undefined,
      });

      const { accessToken, refreshToken: newRefreshToken } = data;
      tokenStorage.setTokens(accessToken, newRefreshToken);
      authClient.defaults.headers.common.Authorization = `Bearer ${accessToken}`;
      originalRequest.headers.Authorization = `Bearer ${accessToken}`;

      processQueue(null, accessToken);

      window.dispatchEvent(
        new CustomEvent("auth:tokensRefreshed", {
          detail: { accessToken, refreshToken: newRefreshToken },
        }),
      );

      return authClient(originalRequest);
    } catch (refreshError) {
      processQueue(refreshError, null);
      handleAuthFailure();
      return Promise.reject(refreshError);
    } finally {
      isRefreshing = false;
    }
  },
);

function handleAuthFailure() {
  tokenStorage.clear();
  window.dispatchEvent(new CustomEvent("auth:sessionExpired"));
}

// ── Auth API ─────────────────────────────────────────────────────────────────

/**
 * Login — POST /auth/login
 * @returns {Promise<TokenResponse>} { accessToken, refreshToken, expiresIn, tokenType, user }
 */
export const loginApi = async (email, password) => {
  const { data } = await authClient.post("/auth/login", { email, password });
  return data;
};

/**
 * Register — POST /auth/register
 * Backend returns UserDto (NOT a token). User must login after registration.
 * @returns {Promise<UserDto>}
 */
export const registerApi = async (name, email, password) => {
  const { data } = await authClient.post("/auth/register", {
    name,
    email,
    password,
    enable: true,
  });
  return data;
};

/**
 * Refresh tokens — POST /auth/refresh
 * Sends stored refreshToken in body; cookie is auto-forwarded.
 * @returns {Promise<TokenResponse>}
 */
export const refreshTokenApi = async () => {
  const refreshToken = tokenStorage.getRefresh();
  const { data } = await authClient.post("/auth/refresh", {
    refreshToken: refreshToken || undefined,
  });
  return data;
};

/**
 * Logout — POST /auth/logout
 * Server revokes the refresh token and clears the cookie.
 */
export const logoutApi = async () => {
  const refreshToken = tokenStorage.getRefresh();
  await authClient
    .post("/auth/logout", { refreshToken: refreshToken || undefined })
    .catch(() => {});
};
