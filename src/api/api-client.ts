import axios, {
  type AxiosInstance,
  type AxiosResponse,
  type InternalAxiosRequestConfig,
} from "axios";

type GetTokenFn = () => Promise<string | null>;
type OnUnauthorizedFn = () => void;
type GetAcceptLanguageFn = () => Promise<string>;

function resolveUrl(config: InternalAxiosRequestConfig): string {
  const base = config.baseURL?.replace(/\/$/, "") ?? "";
  const path = config.url ?? "";
  const absolute = path.startsWith("http")
    ? path
    : `${base}${path.startsWith("/") ? path : `/${path}`}`;

  const params = config.params;
  if (
    params == null ||
    typeof params !== "object" ||
    Array.isArray(params) ||
    Object.keys(params).length === 0
  ) {
    return absolute;
  }

  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value == null) continue;
    search.append(key, String(value));
  }

  const query = search.toString();
  return query ? `${absolute}?${query}` : absolute;
}

function serializePayload(data: unknown): unknown {
  if (data == null) {
    return undefined;
  }
  if (typeof FormData !== "undefined" && data instanceof FormData) {
    return "[FormData]";
  }
  return data;
}

function getAuthorizationHeader(
  config: InternalAxiosRequestConfig,
): string | null {
  const header =
    config.headers?.get?.("Authorization") ?? config.headers?.Authorization;
  return typeof header === "string" && header.length > 0 ? header : null;
}

function logRequest(
  config: InternalAxiosRequestConfig,
  response: { status?: number; data?: unknown } | undefined,
  error?: unknown,
): void {
  const payload = serializePayload(config.data);
  console.log("[http]", {
    method: (config.method ?? "get").toUpperCase(),
    url: resolveUrl(config),
    authorization: getAuthorizationHeader(config),
    ...(payload !== undefined ? { payload } : {}),
    ...(response ? { status: response.status, response: response.data } : {}),
    ...(error !== undefined && !response ? { error } : {}),
  });
}

/**
 * Create an Axios instance with:
 * 1. Request interceptor — attaches Authorization: Bearer, Content-Language and Accept-Language
 * 2. Response interceptor — on 401, calls onUnauthorized (logout)
 *
 * Single-token model: only an access token is used, so there is no refresh flow.
 */
export function createApiClient(
  baseURL: string,
  getToken: GetTokenFn,
  onUnauthorized: OnUnauthorizedFn,
  getAcceptLanguage: GetAcceptLanguageFn,
): AxiosInstance {
  const instance = axios.create({
    baseURL,
    headers: {
      "Content-Type": "application/json",
    },
  });

  // Request interceptor — attach access token and locale headers
  instance.interceptors.request.use(
    async (config: InternalAxiosRequestConfig) => {
      const token = await getToken();
      if (token) {
        config.headers.set("Authorization", `Bearer ${token}`);
      }

      const locale = await getAcceptLanguage();
      config.headers.set("Content-Language", locale);
      config.headers.set("Accept-Language", locale);

      return config;
    },
  );

  // Response interceptor — log every request; on 401, trigger logout
  instance.interceptors.response.use(
    (response: AxiosResponse) => {
      logRequest(response.config, {
        status: response.status,
        data: response.data,
      });
      return response;
    },
    (error) => {
      if (axios.isAxiosError(error) && error.config) {
        logRequest(
          error.config,
          error.response
            ? { status: error.response.status, data: error.response.data }
            : undefined,
          error.message,
        );
      }

      if (error.response?.status === 401) {
        onUnauthorized();
      }
      throw error;
    },
  );

  return instance;
}
