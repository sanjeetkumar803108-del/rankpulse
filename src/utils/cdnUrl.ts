/// <reference types="vite/client" />

const DEFAULT_PDF_CDN_BASE =
  'https://cdn.jsdelivr.net/gh/sanjeetkumar803108-del/rankpulse@main/cdn_pdfs';

/**
 * Resolves static PDF paths to a configurable CDN base (`VITE_PDF_CDN_BASE`) in production,
 * while serving directly from local dev middleware during development.
 */
export function resolvePdfUrl(path?: string): string {
  if (!path) return '';
  if (/^https?:\/\//i.test(path)) return path;
  const normalized = path.startsWith('/') ? path : `/${path}`;
  const customBase = (import.meta.env.VITE_PDF_CDN_BASE as string | undefined)
    ?.trim()
    .replace(/\/+$/, '');
  if (customBase) {
    return `${customBase}${normalized}`;
  }
  if (import.meta.env.DEV) {
    return normalized;
  }
  return `${DEFAULT_PDF_CDN_BASE}${normalized}`;
}
