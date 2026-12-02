"use client";

/**
 * @file Botón de envío que pide confirmación antes de una acción destructiva (borrar, archivar, revocar,
 * desactivar). Usa el diálogo nativo del navegador: no depende de estado ni de animaciones y, sin JavaScript, el
 * formulario se envía igual que antes.
 */

/**
 * Renderiza un `<button type="submit">` que cancela el envío si la persona no confirma.
 * @param props.message Pregunta de confirmación con la consecuencia de la acción.
 * @param props.className Clases del botón (por ejemplo, `dangerButtonClass`).
 * @param props.ariaLabel Nombre accesible opcional cuando el texto visible es corto.
 * @param props.children Texto visible del botón.
 * @returns Botón de envío con confirmación.
 */
export function ConfirmSubmitButton({ message, className = "", ariaLabel, children }) {
  return (
    <button
      type="submit"
      className={className}
      aria-label={ariaLabel}
      onClick={(event) => {
        if (!window.confirm(message)) event.preventDefault();
      }}
    >
      {children}
    </button>
  );
}
