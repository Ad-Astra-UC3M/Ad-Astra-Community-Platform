"use client";

/**
 * @file Envolvente tipográfica animada por grafema (`TextSpanWrapper2`) alineada con `Ad-Astra-Landing-page`.
 * Acepta tamaños de texto personalizados por el llamador mediante `className` y conserva lectura accesible.
 */

import { useEffect, useRef, useState } from "react";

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
  // La entrada al cargar es CSS pura; solo la revelación en viewport necesita estado e IntersectionObserver.
  const shouldAnimateEntrance = animateOnViewport && !animateOnLoad;
  const [hasRevealed, setHasRevealed] = useState(!shouldAnimateEntrance);

  useEffect(() => {
    if (!shouldAnimateEntrance || hasRevealed) return undefined;

    if (window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches) {
      setHasRevealed(true);
      return undefined;
    }

    if (!("IntersectionObserver" in window)) {
      const frameId = window.requestAnimationFrame(() => {
        setHasRevealed(true);
      });
      return () => window.cancelAnimationFrame(frameId);
    }

    const node = headingRef.current;
    if (!node) return undefined;

    const revealIfReached = () => {
      const rect = node.getBoundingClientRect();
      if (rect.top <= window.innerHeight + 120) {
        setHasRevealed(true);
        return true;
      }
      return false;
    };

    if (revealIfReached()) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight + 120)) {
          setHasRevealed(true);
          cleanup();
        }
      },
      { threshold: 0.01, rootMargin: "0px 0px 120px 0px" },
    );

    const onScroll = () => {
      if (revealIfReached()) cleanup();
    };

    const cleanup = () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };

    observer.observe(node);
    window.addEventListener("scroll", onScroll, { passive: true });
    return cleanup;
  }, [hasRevealed, shouldAnimateEntrance]);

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

  const revealClasses =
    shouldAnimateEntrance && !hasRevealed
      ? "motion-safe:translate-y-full"
      : animateOnLoad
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

          const WordWrapperClass =
            group.letters.length >= 12 ? "inline" : "inline-block whitespace-nowrap";

          return (
            <span key={group.key} className={WordWrapperClass}>
              {group.letters.map(({ segment, staggerIndex: index }) => {
                const delay = `${index * 0.01}s`;
                const layerStyle = animateOnLoad
                  ? { transitionDelay: delay, animationDelay: `${loadDelay + index * 0.035}s` }
                  : { transitionDelay: delay };

                return (
                  <span key={segment + index} className={letterContainerClasses}>
                    <span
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
