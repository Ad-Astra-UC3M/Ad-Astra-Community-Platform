"use client";

/**
 * @file Botón de envío con estado pendiente para los formularios de acceso y de reserva. Mientras la Server Action está en
 * curso conserva su texto (y su nombre accesible), marca `aria-busy` y muestra un satélite girando a su lado.
 */

import { useFormStatus } from "react-dom";

/**
 * Renderiza un `<button type="submit">` que reacciona al envío del formulario que lo contiene.
 * @param props.className Clases del botón (por ejemplo, `primaryButtonClass`).
 * @param props.children Texto visible del botón.
 * @param props.ariaLabel Nombre accesible opcional cuando el texto visible no basta (por ejemplo, con el turno).
 * @returns Botón de envío con indicador de progreso decorativo.
 */
export function PendingSubmitButton({ className = "", ariaLabel, children }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" className={className} aria-label={ariaLabel} aria-busy={pending || undefined}>
      {children}
      {pending && (
        <span aria-hidden="true" className="relative inline-block size-4 shrink-0">
          <span className="absolute inset-0 rounded-full border-2 border-current opacity-30" />
          <span className="absolute inset-0 rounded-full border-2 border-transparent border-t-current motion-safe:animate-[astra-spin_0.7s_linear_infinite]" />
        </span>
      )}
    </button>
  );
}
