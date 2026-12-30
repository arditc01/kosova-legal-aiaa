export const API = process.env.NEXT_PUBLIC_API_URL || "/api/backend";

export class ApiError extends Error {
  code: "network" | "timeout" | "http" | "response";
  status: number;
  detail: string;
  constructor(
    code: "network" | "timeout" | "http" | "response",
    status = 0,
    detail = "",
  ) {
    super(code);
    this.code = code;
    this.status = status;
    this.detail = detail;
  }
}

export async function request(path: string, method = "GET", body?: any) {
  const form = typeof FormData !== "undefined" && body instanceof FormData;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 190_000);
  try {
    const response = await fetch(API + path, {
      method,
      signal: controller.signal,
      headers: body && !form ? { "Content-Type": "application/json" } : undefined,
      body: body ? (form ? body : JSON.stringify(body)) : undefined,
    });
    if (!response.ok) {
      let detail = "";
      try {
        const data = await response.json();
        if (typeof data.detail === "string") detail = data.detail.slice(0, 240);
      } catch {}
      throw new ApiError("http", response.status, detail);
    }
    try {
      return await response.json();
    } catch {
      throw new ApiError("response", response.status);
    }
  } catch (error) {
    if (error instanceof ApiError) throw error;
    if (controller.signal.aborted) throw new ApiError("timeout");
    throw new ApiError("network");
  } finally {
    clearTimeout(timer);
  }
}
