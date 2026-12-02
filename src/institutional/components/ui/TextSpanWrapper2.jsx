"use client";

/**
 * @file Envolvente tipográfica animada por grafema (`TextSpanWrapper2`) alineada con `Ad-Astra-Landing-page`.
 * Acepta tamaños de texto personalizados por el llamador mediante `className` y conserva lectura accesible.
 */

import { useEffect, useRef } from "react";

/**
 * Convierte nodos de texto simples, numéricos o arrays anidados de React en una sola cadena plana sin comas.
 *
 * @param node Contenido pasado como hijo al componente (`string`, `number`, `Array` o nulo).
 * @returns Cadena concatenada y lista para segmentar por grafemas.
 */
export function flattenText(node) {
  if (node === null || node === undefined || typeof node === "boolean") {
    return "";
  }
  if (typeof node === "string" || typeof node === "number") {
    return String(node);
  }
  if (Array.isArray(node)) {
    return node.map((item) => flattenText(item)).join("");
  }
  return String(node);
}

/**
 * Aplica el efecto de deslizamiento vertical escalonado por grafema sin imponer tamaños fijos de titular.
 * Expone el texto íntegro en un nodo `sr-only` y marca las capas animadas como `aria-hidden="true"`.
 *
 * @param props Propiedades de presentación del texto animado.
 * @param props.children Contenido textual o interpolado que se anima letra a letra.
 * @param props.as Etiqueta raíz a renderizar (`h1`, `h2`, `span`, etc.).
 * @param props.animateOnLoad Anima la entrada hacia arriba desde el primer pintado con una animación CSS
 *   (`astra-letter-up`, relleno `backwards`): no depende de la hidratación ni deja letras ocultas sin JavaScript.
 * @param props.loadDelay Retardo base en segundos de la entrada con `animateOnLoad`, para coreografías.
 * @param props.animateOnViewport Anima la entrada hacia arriba la primera vez que entra en el área visible.
 * @param props.collapseWhitespace Usa espacios que el navegador contrae al ajustar las líneas (por defecto), para
 *   que ninguna línea empiece por un espacio; `false` conserva los espacios tal cual.
 * @param props.className Clases Tailwind de tamaño, color o trazado que sobreescriben la base.
 * @param props.classname Alias retrocompatible de `className`.
 * @param props.headingProps Resto de atributos HTML (`id`, etc.) reenviados al elemento raíz.
 * @returns Elemento tipográfico con doble capa vertical animada con `ease-astra`.
 */
export default function TextSpanWrapper2({
  children,
  as: Heading = "h1",
  animateOnLoad = false,
  animateOnViewport = false,
  loadDelay = 0,
  collapseWhitespace = true,
  className = "",
  classname = "",
  ...headingProps
}) {
  const headingRef = useRef(null);
  // La entrada al cargar es CSS pura. La de viewport usa WAAPI sobre glifos ya visibles en SSR: sin JavaScript,
  // tras cancelar o con un salto de scroll, el titular nunca queda desplazado fuera de su ranura.
  const shouldAnimateEntrance = animateOnViewport && !animateOnLoad;

  useEffect(() => {
    const node = headingRef.current;
    const motionPreference = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (!shouldAnimateEntrance || !node || motionPreference?.matches) return undefined;

    const animations = [];
    let observer;
    let played = false;

    const stopObserving = () => {
      observer?.disconnect();
      window.removeEventListener("scroll", onScroll);
    };

    const playEntrance = () => {
      if (played) return;
      played = true;
      stopObserving();
      node.querySelectorAll('[data-entrance-glyph="true"]').forEach((glyph, index) => {
        if (typeof glyph.animate !== "function") return;
        animations.push(
          glyph.animate([{ transform: "translateY(35%)" }, { transform: "translateY(0)" }], {
            duration: 360,
            delay: Math.min(index * 10, 200),
            easing: "cubic-bezier(0.19, 1, 0.22, 1)",
          }),
        );
      });
    };

    // Un titular que ya está en pantalla al montar no se anima: evita el salto visible tras la hidratación.
    const isAlreadyVisible = node.getBoundingClientRect().top < window.innerHeight;

    function onScroll() {
      if (node.getBoundingClientRect().top <= window.innerHeight + 120) playEntrance();
    }

    if (!isAlreadyVisible && "IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) playEntrance();
        },
        { threshold: 0.01, rootMargin: "0px 0px 120px 0px" },
      );
      observer.observe(node);
      window.addEventListener("scroll", onScroll, { passive: true });
    }

    const stopMotion = () => {
      if (!motionPreference?.matches) return;
      stopObserving();
      animations.forEach((animation) => animation.cancel());
    };
    motionPreference?.addEventListener?.("change", stopMotion);

    return () => {
      stopObserving();
      animations.forEach((animation) => animation.cancel());
      motionPreference?.removeEventListener?.("change", stopMotion);
    };
  }, [shouldAnimateEntrance]);

  const text = flattenText(children);
  const segmenter =
    typeof Intl !== "undefined" && "Segmenter" in Intl
      ? new Intl.Segmenter(undefined, { granularity: "grapheme" })
      : null;

  let staggerIndex = 0;
  const textGroups = text
    .split(/(\s+)/)
    .filter(Boolean)
    .map((group, groupIndex) => {
      if (/^\s+$/.test(group)) {
        return {
          key: `space-${groupIndex}`,
          isWhitespace: true,
          value: group,
        };
      }

      const letters = segmenter
        ? Array.from(segmenter.segment(group))
        : [...group].map((ch) => ({ segment: ch }));

      return {
        key: `word-${groupIndex}`,
        isWhitespace: false,
        letters: letters.map(({ segment }) => ({
          segment,
          staggerIndex: staggerIndex++,
        })),
      };
    });

  const letterContainerClasses =
    "inline-block relative h-[1lh] align-top overflow-hidden overflow-x-clip transition-colors duration-300";

  const layerClasses =
    "block h-full overflow-clip transition-transform duration-300 ease-astra motion-reduce:transition-none";

  const revealClasses = animateOnLoad
    ? "translate-y-0 motion-safe:animate-[astra-letter-up_0.75s_var(--ease-astra)_backwards]"
    : "translate-y-0";

  const resolvedClassName = className || classname;
  const headingClasses =
    `group leading-[1.18] sm:leading-[1.14] md:leading-[1.12] ${resolvedClassName}`.trim();

  return (
    <Heading ref={headingRef} {...headingProps} aria-label={text} className={headingClasses}>
      <span className="sr-only select-none">{text}</span>
      <span aria-hidden="true" className="inline">
        {textGroups.map((group) => {
          if (group.isWhitespace) {
            if (collapseWhitespace) return " ";
            return (
              <span
                key={group.key}
                aria-hidden="true"
                className="whitespace-pre-wrap"
              >
                {group.value}
              </span>
            );
          }

          // Ninguna palabra se parte por letras («ADM/INISTRATIVO»). Las de 12 letras o más reducen su cuerpo solo
          // cuando no caben en el ancho de la ventana (0,95 em por glifo es el ancho medio de WILD WORLD).
          const longWord = group.letters.length >= 12;
          const wordStyle = longWord
            ? { fontSize: `min(1em, calc((100vw - 3rem) / ${(group.letters.length * 0.95).toFixed(2)}))` }
            : undefined;

          return (
            <span key={group.key} className="inline-block whitespace-nowrap" style={wordStyle}>
              {group.letters.map(({ segment, staggerIndex: index }) => {
                const delay = `${index * 0.01}s`;
                const layerStyle = animateOnLoad
                  ? { transitionDelay: delay, animationDelay: `${loadDelay + index * 0.035}s` }
                  : { transitionDelay: delay };

                return (
                  <span key={segment + index} className={letterContainerClasses}>
                    <span
                      data-entrance-glyph={shouldAnimateEntrance ? "true" : undefined}
                      className={`${layerClasses} ${revealClasses} group-hover:-translate-y-full motion-reduce:translate-y-0 motion-reduce:group-hover:translate-y-0 print:translate-y-0`}
                      style={layerStyle}
                    >
                      {segment}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`${layerClasses} ${revealClasses} group-hover:-translate-y-full motion-reduce:group-hover:translate-y-full print:hidden`}
                      style={layerStyle}
                    >
                      {segment}
                    </span>
                  </span>
                );
              })}
            </span>
          );
        })}
      </span>
    </Heading>
  );
}
