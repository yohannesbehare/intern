import { Loader2 } from "lucide-react";

/** Fallback shown by <Suspense> while a lazy-loaded route chunk downloads. */
export function RouteLoadingFallback() {
  return (
    <div className="flex min-h-svh items-center justify-center">
      <Loader2 className="size-6 animate-spin text-muted-foreground" />
    </div>
  );
}
