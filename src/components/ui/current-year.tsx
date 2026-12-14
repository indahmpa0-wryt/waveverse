"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

export function CurrentYear({ fallback = 2026 }: { fallback?: number }) {
  const year = useSyncExternalStore(
    subscribe,
    () => new Date().getFullYear(),
    () => fallback,
  );

  return <span suppressHydrationWarning>{year}</span>;
}
