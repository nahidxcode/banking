"use client";

import { useEffect } from "react";
import ConnectionError from "@/components/ConnectionError";

// catches page render errors (mainly SessionUnavailableError) — offer retry instead of sign-in bounce
export default function RootError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return <ConnectionError onRetry={reset} />;
}
