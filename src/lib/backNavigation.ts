import { useEffect, useRef } from 'react';

export type BackHandlerFn = () => boolean;

interface BackEntry {
  id: number;
  priority: number;
  handler: BackHandlerFn;
}

const entries: BackEntry[] = [];
let nextEntryId = 1;

/**
 * Registers a back-button handler while `enabled` is true.
 * Higher `priority` executes first; within the same priority, most-recently-mounted runs first (LIFO).
 */
export function useBackHandler(
  enabled: boolean,
  handler: BackHandlerFn,
  priority = 20
): void {
  const handlerRef = useRef(handler);
  handlerRef.current = handler;

  useEffect(() => {
    if (!enabled) return;
    const entry: BackEntry = {
      id: nextEntryId++,
      priority,
      handler: () => handlerRef.current(),
    };
    entries.push(entry);
    return () => {
      const idx = entries.findIndex((e) => e.id === entry.id);
      if (idx >= 0) entries.splice(idx, 1);
    };
  }, [enabled, priority]);
}

/**
 * Dispatches a hardware/system back press through active UI handlers.
 * Returns `true` if handled in-app, or `false` when at root ready to exit.
 */
export function dispatchAppBack(): boolean {
  const ordered = [...entries].sort((a, b) => {
    if (b.priority !== a.priority) return b.priority - a.priority;
    return b.id - a.id;
  });

  for (const entry of ordered) {
    try {
      if (entry.handler()) {
        return true;
      }
    } catch {
      // Continue bubbling if a handler throws
    }
  }

  return false;
}

declare global {
  interface Window {
    __rpHandleBack?: () => boolean;
  }
}

if (typeof window !== 'undefined') {
  window.__rpHandleBack = dispatchAppBack;
}
