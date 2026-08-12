import { lazy, Suspense, type ComponentType, type ReactElement } from "react";
import { RouteLoadingFallback } from "@/routes/route-loading-fallback";

/**
 * Wraps a lazily-imported page component in <Suspense>, so each route
 * is its own downloadable chunk instead of one large bundle. Pages
 * are the right split boundary here — layouts, providers, and the
 * shared component library stay eagerly bundled since they're needed
 * on every route anyway.
 */
export function lazyPage(loader: () => Promise<{ default: ComponentType }>): ReactElement {
  const LazyComponent = lazy(loader);
  return (
    <Suspense fallback={<RouteLoadingFallback />}>
      <LazyComponent />
    </Suspense>
  );
}
