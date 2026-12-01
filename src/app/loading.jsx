/**
 * @file Estado de carga de App Router. Next.js lo muestra en un límite de Suspense mientras una ruta resuelve sus
 * datos en el servidor. Presenta un esqueleto con la anchura de página habitual y un satélite en órbita.
 */

import { pageClassName } from "../components/page-layout";
import { LoadingOrbit, SkeletonBlock } from "../components/portal-ui";

/**
 * Next.js renderiza esta vista mientras la página de destino carga.
 *
 * @returns `<main>` con un aviso accesible de carga y bloques de esqueleto decorativos.
 */
export default function Loading() {
  return (
    <main className={pageClassName} aria-busy="true">
      <div className="flex items-center gap-3 border-b border-brand-line pb-5">
        <LoadingOrbit />
        <span className="font-serif text-lg text-brand-ink">Cargando…</span>
      </div>
      <div aria-hidden="true" className="grid gap-4 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
        <SkeletonBlock className="h-56" />
        <div className="grid gap-3">
          <SkeletonBlock className="h-10 w-2/3" />
          <SkeletonBlock className="h-20" />
          <SkeletonBlock className="h-20" />
        </div>
      </div>
    </main>
  );
}
