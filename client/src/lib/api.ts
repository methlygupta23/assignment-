export const API_BASE_URL = (
  (import.meta.env.VITE_API_URL as string | undefined) || 'http://localhost:4000'
).replace(/\/+$/, '');

const TOKEN_STORAGE_KEY = 'lexicon_token';

export interface ApiErrorDetail {
  path?: string;
  index?: number;
  message: string;
}

export class ApiClientError extends Error {
  public readonly status: number;
  public readonly code: string;
  public readonly details?: ApiErrorDetail[];

  constructor(
    status: number,
    code: string,
    message: string,
    details?: ApiErrorDetail[]
  ) {
    super(message);
    this.name = 'ApiClientError';
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

export interface UserDto {
  id: string;
  name: string;
  email: string;
  createdAt: string;
}

export interface AuthResponseDto {
  token: string;
  user: UserDto;
}

export interface AnalysisTextDto {
  position: number;
  content: string;
  wordCount: number;
}

export interface AnalysisDetailDto {
  id: string;
  analysis: string;
  wordCount: number;
  model: string;
  cached: boolean;
  createdAt: string;
  texts: AnalysisTextDto[];
}

export interface AnalysisSummaryDto {
  id: string;
  analysis: string;
  wordCount: number;
  model: string;
  textCount: number;
  createdAt: string;
}

export interface PaginatedAnalysesDto {
  items: AnalysisSummaryDto[];
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface HealthResponseDto {
  status: string;
  db: string;
}

export function getStoredToken(): string | null {
  try {
    return localStorage.getItem(TOKEN_STORAGE_KEY);
  } catch {
    return null;
  }
}

export function setStoredToken(token: string | null): void {
  try {
    if (token) {
      localStorage.setItem(TOKEN_STORAGE_KEY, token);
    } else {
      localStorage.removeItem(TOKEN_STORAGE_KEY);
    }
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}

async function apiFetch<T>(
  path: string,
  options: RequestInit & { auth?: boolean } = {}
): Promise<T> {
  const { auth = true, headers, ...rest } = options;
  const requestHeaders = new Headers(headers);

  if (!requestHeaders.has('Content-Type') && rest.body) {
    requestHeaders.set('Content-Type', 'application/json');
  }

  if (auth) {
    const token = getStoredToken();
    if (token) {
      requestHeaders.set('Authorization', `Bearer ${token}`);
    }
  }

  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      ...rest,
      headers: requestHeaders
    });
  } catch {
    throw new ApiClientError(
      0,
      'NETWORK_ERROR',
      'Unable to reach the API server. Please check your connection and try again.'
    );
  }

  if (response.status === 204) {
    return undefined as T;
  }

  const contentType = response.headers.get('content-type') ?? '';
  const payload = contentType.includes('application/json')
    ? ((await response.json()) as Record<string, unknown>)
    : null;

  if (!response.ok) {
    const errObj = payload?.error as
      | { code?: string; message?: string; details?: ApiErrorDetail[] }
      | undefined;

    throw new ApiClientError(
      response.status,
      errObj?.code ?? 'REQUEST_FAILED',
      errObj?.message ?? `Request failed with status ${response.status}`,
      errObj?.details
    );
  }

  return payload as T;
}

export const api = {
  health: () => apiFetch<HealthResponseDto>('/api/health', { auth: false }),

  signup: (data: { name: string; email: string; password: string }) =>
    apiFetch<AuthResponseDto>('/api/auth/signup', {
      method: 'POST',
      auth: false,
      body: JSON.stringify(data)
    }),

  login: (data: { email: string; password: string }) =>
    apiFetch<AuthResponseDto>('/api/auth/login', {
      method: 'POST',
      auth: false,
      body: JSON.stringify(data)
    }),

  logout: () =>
    apiFetch<void>('/api/auth/logout', {
      method: 'POST'
    }),

  me: () => apiFetch<{ user: UserDto }>('/api/auth/me'),

  createAnalysis: (texts: string[]) =>
    apiFetch<AnalysisDetailDto>('/api/analyses', {
      method: 'POST',
      body: JSON.stringify({ texts })
    }),

  listAnalyses: (page = 1, limit = 10) =>
    apiFetch<PaginatedAnalysesDto>(`/api/analyses?page=${page}&limit=${limit}`),

  getAnalysisById: (id: string) =>
    apiFetch<AnalysisDetailDto>(`/api/analyses/${encodeURIComponent(id)}`)
};
