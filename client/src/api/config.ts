/**
 * API base URL. In development, use proxy (/api). In production, use VITE_API_URL.
 */
export const API_BASE_URL =
  import.meta.env.VITE_API_URL || '';
