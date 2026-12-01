/**
 * @file Plantilla de App Router. A diferencia del layout, Next.js vuelve a montar la plantilla en cada navegación,
 * así que su envoltorio reproduce una entrada breve de página (opacidad y 10 px de desplazamiento) con una
 * animación CSS. La animación termina en `transform: none` y no deja contenedor de referencia para elementos
 * fijos; con movimiento reducido no se aplica y el contenido aparece directamente.
 */

/**
 * Next.js renderiza esta plantilla entre el layout raíz y cada página.
 *
 * @param props.children - Página de la ruta actual.
 * @returns Envoltorio animado de la página.
 */
export default function Template({ children }) {
  return <div className="motion-safe:animate-[astra-page-in_0.5s_var(--ease-astra)_both]">{children}</div>;
}
