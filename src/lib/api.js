import { authClient } from "./auth-client";

const SERVER_URL = (process.env.NEXT_PUBLIC_SERVER_URL || "http://localhost:8000")
  .trim()
  .replace(/\/+$/, "");

export class ApiError extends Error {
  constructor(message, status, data = null) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.data = data;
  }
}

async function getClientJwt() {
  const { data, error } = await authClient.token();
  if (error || !data?.token) {
    throw new ApiError("Your session has expired. Please sign in again.", 401);
  }
  return data.token;
}

/**
 * Centralized frontend helper for calling the Express API.
 * - Automatically attaches `Authorization: Bearer <token>` when `auth` is true.
 * - Parses JSON errors into ApiError instances consistently.
 */
export async function apiRequest(path, options = {}) {
  const {
    method = "GET",
    body,
    headers: customHeaders = {},
    auth = true,
    isFormData = false,
  } = options;

  const headers = { ...customHeaders };

  if (auth) {
    const token = await getClientJwt();
    headers.Authorization = `Bearer ${token}`;
  }

  let payload = body;
  if (body !== undefined && !isFormData) {
    headers["Content-Type"] = "application/json";
    payload = JSON.stringify(body);
  }

  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const response = await fetch(`${SERVER_URL}${normalizedPath}`, {
    method,
    headers,
    body: payload,
    cache: "no-store",
  });

  const text = await response.text();
  let data = null;
  if (text) {
    try {
      data = JSON.parse(text);
    } catch {
      data = { message: text };
    }
  }

  if (!response.ok) {
    const message =
      data?.message || `Request failed with status ${response.status}`;
    throw new ApiError(message, response.status, data);
  }

  return data;
}

export const getServerUrl = () => SERVER_URL;
