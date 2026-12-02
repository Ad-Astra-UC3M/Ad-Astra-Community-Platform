/**
 * @file Declaración de valor de la portada. Es texto estático a propósito: el relato de incorporación
 * (`JourneyStory`) ya es la pieza ligada al desplazamiento, y acumular efectos de scroll en una misma página es
 * una de las señales de plantilla que la revisión anti «AI slop» pidió evitar. El amarillo, escaso por norma de la
 * marca, subraya solo las dos ideas que diferencian Comunidad.
 */

import { accentRibbonBaseClassName } from "../portal-ui";

/**
 * Palabra subrayada con el amarillo de la marca.
 * @param props.children Texto que se resalta.
 * @returns `<span>` con subrayado bajo en amarillo y texto en azul oficial.
 */
function Mark({ children }) {
  return (
    <span className="bg-[linear-gradient(transparent_68%,var(--color-brand-accent)_68%)] text-brand-primary">{children}</span>
  );
}

/**
 * Renderiza la declaración de valor de Comunidad.
 * @returns Sección `<section>` con cinta y párrafo de gran tamaño.
 */
export function ScrollManifesto() {
  return (
    <section aria-labelledby="manifesto-heading" className="grid min-w-0 gap-5 py-4 lg:py-10">
      <h2 id="manifesto-heading" className={accentRibbonBaseClassName + " px-3.5 py-1 text-[0.72rem]"}>
        Qué es Comunidad
      </h2>
      <p className="max-w-[30ch] font-serif text-[1.65rem] leading-[1.28] font-bold text-brand-ink sm:text-[2.2rem] lg:max-w-[34ch] lg:text-[2.85rem]">
        Comunidad es la puerta digital de Ad Astra UC3M: te apuntas a lo que organizamos, llevas tu{" "}
        <Mark>tarjeta QR</Mark> a cada encuentro, guardas las oportunidades que te interesan y decides qué{" "}
        <Mark>compartes</Mark> de tu perfil.
      </p>
    </section>
  );
}
