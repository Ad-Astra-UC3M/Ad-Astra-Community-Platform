"use client";

/**
 * @file Imagen de `PortalFigure` con respaldo: si el archivo no carga, muestra un bloque neutro con el texto
 * alternativo en lugar del icono de imagen rota del navegador.
 */

import { useState } from "react";

/**
 * Renderiza la imagen o, si falla, un bloque del mismo tamaño con su descripción.
 * @param props.image Imagen con `imageUrl` e `imageAlt`.
 * @param props.eager Carga inmediata para la primera imagen visible.
 * @returns `<img>` o bloque de respaldo.
 */
export function PortalFigureImage({ image, eager = false }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div role="img" aria-label={image.imageAlt} className="grid aspect-[16/8.2] w-full place-items-center bg-brand-panel p-4 text-center text-sm text-brand-ink/80">
        Imagen no disponible
      </div>
    );
  }
  return (
    <img
      src={image.imageUrl}
      alt={image.imageAlt}
      loading={eager ? "eager" : "lazy"}
      onError={() => setFailed(true)}
      className="aspect-[16/8.2] w-full object-cover transition-transform duration-700 ease-astra motion-safe:group-hover/figure:scale-[1.04]"
    />
  );
}
