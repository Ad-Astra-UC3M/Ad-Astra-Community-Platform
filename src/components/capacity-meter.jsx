/**
 * @file Medidor de ocupación de un turno (idea de `contest/antigravity`). Componente de servidor sin JavaScript:
 * la barra se pinta ya en su valor final y, solo con `motion-safe`, crece una vez desde la izquierda con una
 * animación de `transform`. Ajuste anti «AI slop»: siempre en azul oficial; el amarillo, escaso por norma de la
 * marca, queda para la acción principal de la vista y no para avisar de que el turno se llena.
 */

/**
 * Renderiza la barra decorativa de ocupación. El dato accesible es el texto de plazas libres que la acompaña.
 * @param props.percent Porcentaje ocupado entre 0 y 100.
 * @returns Barra `aria-hidden` con relleno escalado en `scaleX`.
 */
export function CapacityMeter({ percent }) {
  const clamped = Math.max(0, Math.min(100, Number.isFinite(percent) ? percent : 0));
  return (
    <div aria-hidden="true" data-capacity-meter={clamped} className="h-2 w-full max-w-xs overflow-hidden rounded-sm bg-brand-panel">
      <div
        className="h-full w-full origin-left bg-brand-primary motion-safe:animate-[astra-meter-in_0.6s_var(--ease-astra)_0.15s_backwards]"
        style={{ transform: `scaleX(${clamped / 100})` }}
      />
    </div>
  );
}
