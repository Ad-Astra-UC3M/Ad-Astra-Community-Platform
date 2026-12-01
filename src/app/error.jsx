"use client";

/**
 * @file Límite de error de App Router. Next.js lo muestra cuando una página o su carga lanza una excepción no
 * controlada en el segmento. Ofrece reintentar el renderizado y volver al inicio, sin exponer detalles técnicos.
 */

import Link from "next/link";
import { primaryButtonClass, secondaryButtonClass } from "../components/form-styles";
import { pageClassName } from "../components/page-layout";
import { OrbitalMotif, portalBlueprintPanelClassName } from "../components/portal-ui";

/**
 * Next.js renderiza este componente cliente en lugar del segmento que ha fallado.
 *
 * @param props.reset - Función de Next.js que vuelve a intentar el renderizado del segmento.
 * @returns `<main>` con mensaje de error, reintento y enlace al inicio.
 */
export default function RouteError({ reset }) {
  return (
    <main className={pageClassName}>
      <div className={portalBlueprintPanelClassName + " max-w-2xl gap-5 p-6 sm:p-8"} role="alert">
        <OrbitalMotif className="h-12 w-24 text-brand-primary/60 motion-safe:animate-[astra-bob_4s_ease-in-out_infinite]" />
        <h1>Algo ha fallado</h1>
        <p className="max-w-[52ch]">
          No hemos podido cargar esta página. Puedes volver a intentarlo o regresar al inicio.
        </p>
        <div className="flex flex-wrap gap-3">
          <button type="button" className={primaryButtonClass} onClick={() => reset()}>
            Reintentar
          </button>
          <Link className={secondaryButtonClass} href="/">
            Volver al inicio
          </Link>
        </div>
      </div>
    </main>
  );
}
