/**
 * @file Declaración de la portada que se ilumina palabra a palabra al desplazarse. Usa `animation-timeline: view()`
 * de CSS (`.astra-scroll-words` en `globals.css`): no necesita JavaScript, no deja texto atenuado en navegadores sin
 * soporte y se desactiva con movimiento reducido.
 */

import { accentRibbonBaseClassName } from "../portal-ui";

// Cada entrada es una palabra; las marcadas con `strong` reciben el subrayado amarillo de la marca.
const statement = [
  ["Comunidad"], ["es"], ["la"], ["puerta"], ["digital"], ["de"], ["Ad"], ["Astra"], ["UC3M:"],
  ["te"], ["apuntas", true], ["a"], ["lo"], ["que"], ["organizamos,"], ["llevas"], ["tu"], ["tarjeta", true], ["QR", true],
  ["a"], ["cada"], ["encuentro,"], ["guardas"], ["las"], ["oportunidades", true], ["que"], ["te"], ["interesan"],
  ["y"], ["decides"], ["qué"], ["compartes", true], ["de"], ["tu"], ["perfil."],
];

/**
 * Renderiza la declaración de valor con iluminación ligada al scroll.
 * @returns Sección `<section>` con cinta y párrafo de gran tamaño.
 */
export function ScrollManifesto() {
  return (
    <section aria-labelledby="manifesto-heading" className="grid min-w-0 gap-5 py-4 lg:py-10">
      <h2 id="manifesto-heading" className={accentRibbonBaseClassName + " px-3.5 py-1 text-[0.72rem]"}>
        Qué es Comunidad
      </h2>
      <p className="astra-scroll-words max-w-[30ch] font-serif text-[1.65rem] leading-[1.28] font-bold text-brand-ink sm:text-[2.2rem] lg:max-w-[34ch] lg:text-[2.85rem]">
        {statement.map(([word, strong], index) => (
          <span key={index}>
            {strong ? (
              <span className="bg-[linear-gradient(transparent_68%,rgb(255_219_90/0.85)_68%)] text-brand-primary">{word}</span>
            ) : (
              word
            )}{" "}
          </span>
        ))}
      </p>
    </section>
  );
}
