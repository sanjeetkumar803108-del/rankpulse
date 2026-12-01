/// <reference types="vite/client" />

const DEFAULT_NATIVE_API_BASE = 'https://rankpulse-sanjeetkumar803108-dels-projects.vercel.app';

/**
 * Resolves the backend API endpoint URL.
 * Uses relative paths on web origins and the deployed Vercel API inside native Capacitor APKs.
 */
export function getApiEndpoint(path: string): string {
  const configured = (import.meta.env.VITE_API_BASE_URL as string | undefined)
    ?.trim()
    .replace(/\/+$/, '');
  if (configured) {
    return `${configured}${path}`;
  }

  const isNative = Boolean(
    typeof window !== 'undefined' && (window as any).Capacitor?.isNativePlatform?.()
  );
  if (isNative) {
    return `${DEFAULT_NATIVE_API_BASE}${path}`;
  }

  return path;
}
