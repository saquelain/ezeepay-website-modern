/** The backend's address. Until it is set, the screens run on sample data. */
const apiUrl = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "");
export const isSample = !apiUrl;

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
    public reason?: string,
  ) {
    super(message);
  }
}

export type RequestOptions = RequestInit & { json?: unknown; token?: string };

export async function apiRequest<T>(path: string, { json, token, ...init }: RequestOptions = {}): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`${apiUrl}/api/v1${path}`, {
      ...init,
      headers: {
        ...(json !== undefined && { "content-type": "application/json" }),
        ...(token && { authorization: `Bearer ${token}` }),
      },
      ...(json !== undefined && { method: "POST", body: JSON.stringify(json) }),
    });
  } catch {
    throw new ApiError("We could not connect. Please check your internet and try again.", 0);
  }
  const body = await response.json().catch(() => null);
  if (!response.ok || !body) {
    throw new ApiError(body?.message ?? "Something went wrong. Please try again.", response.status, body?.reason);
  }
  return body.data;
}
