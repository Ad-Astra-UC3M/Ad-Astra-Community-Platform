"use client";

/**
 * @file Pestañas de filtro del catálogo `/opportunities` (idea de `contest/antigravity`). La marca amarilla del filtro
 * activo se desliza entre pestañas con un `layoutId` compartido. Ajustes anti «AI slop»: interpolación breve sin
 * muelle ni rebote, colores de los tokens de marca y, con movimiento reducido, cambio instantáneo. Sin JavaScript
 * los enlaces siguen funcionando y la marca aparece directamente bajo el filtro activo.
 */

import { motion, useReducedMotion } from "motion/react";
import Link from "next/link";

const underlineTransition = { duration: 0.28, ease: [0.19, 1, 0.22, 1] };

/**
 * Renderiza la barra de filtros por tipo.
 * @param props.filters Lista de filtros (`key`, `label`, `href`).
 * @param props.activeKey Clave del filtro activo o `undefined` para «Todas».
 * @returns `<nav>` con enlaces `aria-current="page"` y marca amarilla compartida.
 */
export function OpportunityFilterTabs({ filters, activeKey }) {
  const reducedMotion = useReducedMotion();
  return (
    <nav className="flex flex-wrap items-center gap-x-5 border-b border-brand-line" aria-label="Filtrar oportunidades por tipo">
      {filters.map((filter) => {
        const active = filter.key === activeKey;
        return (
          <Link
            key={filter.label}
            className={
              "relative inline-flex min-h-12 items-center pt-1 text-brand-ink no-underline transition-colors duration-200 hover:text-brand-primary " +
              (active ? "font-bold" : "")
            }
            href={filter.href}
            aria-current={active ? "page" : undefined}
          >
            {filter.label}
            {active && (
              <motion.span
                layoutId="opportunity-filter-underline"
                aria-hidden="true"
                transition={reducedMotion ? { duration: 0 } : underlineTransition}
                className="pointer-events-none absolute inset-x-0 -bottom-px h-1 bg-brand-accent"
              />
            )}
          </Link>
        );
      })}
    </nav>
  );
}
