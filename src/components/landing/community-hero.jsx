/**
 * @file Hero de la portada pública de Comunidad Ad Astra UC3M. Conserva el fondo en tinta con la fotografía
 * recortada en diagonal amarilla y una sola coreografía de entrada: cinta, titular, texto y acciones suben unos
 * píxeles al cargar, la costura amarilla se dibuja una vez y la órbita de `HeroOrbit` gira hasta su sitio.
 *
 * Todas las entradas son animaciones CSS de solo `transform` bajo `motion-safe:`: el contenido es visible desde el
 * primer pintado, aunque no se hidrate React, y con movimiento reducido aparece directamente en su estado final.
 * No hay bucles, parallax ni efectos ligados al puntero: el manual pide movimiento breve y funcional.
 */

import Image from "next/image";
import Link from "next/link";
import AnimatedWordmark from "../../institutional/components/brand/AnimatedWordmark";
import TextSpanWrapper2 from "../../institutional/components/ui/TextSpanWrapper2";
import { accentButtonClass, secondaryButtonClass } from "../form-styles";
import { accentRibbonBaseClassName } from "../portal-ui";
import { HeroOrbit } from "./hero-orbit";

// La foto y su diagonal se mantienen como en la portada anterior: la prueba E2E de la costura comprueba que el
// fondo en tinta continúa sin junta hasta la diagonal. Ningún adorno invade esa franja.
const heroMediaClass = [
  "relative isolate aspect-[16/10] min-w-0 md:aspect-auto md:min-h-[25rem] [--diagonal:clamp(56px,9vw,118px)]",
  "before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:z-10 before:h-7 before:bg-brand-ink before:[clip-path:polygon(0_0,100%_0,0_87%)]",
  "after:pointer-events-none after:absolute after:inset-x-0 after:top-0 after:z-10 after:h-7 after:bg-brand-accent after:[clip-path:polygon(0_87%,100%_0,100%_14%,0_100%)]",
  "md:before:hidden",
  "md:after:inset-y-0 md:after:left-0 md:after:right-auto md:after:h-auto md:after:w-[calc(var(--diagonal)+6px)] md:after:[clip-path:polygon(calc(100%-6px)_0,100%_0,6px_100%,0_100%)]",
  "md:after:origin-top motion-safe:md:after:animate-[astra-draw-y_0.9s_var(--ease-astra)_0.35s_both]",
].join(" ");

const ctaMotionClass =
  " transition-[transform,background-color,border-color,color] duration-200 ease-astra motion-safe:hover:-translate-y-0.5 motion-safe:active:translate-y-0";

// Entrada de solo transform: el elemento nunca está oculto, solo desplazado unos píxeles durante 0,6 s.
const riseClass = " motion-safe:animate-[astra-rise_0.6s_var(--ease-astra)_both]";

/**
 * Devuelve el estilo de retardo de una entrada escalonada del hero.
 * @param delay Retardo en segundos desde la carga.
 * @returns Objeto `style` con `animationDelay`.
 */
function delayed(delay) {
  return { animationDelay: `${delay}s` };
}

/**
 * Hero con una coreografía de entrada. Mantiene el `h1` sin atributos, las acciones «Crear cuenta» y «Acceder» y
 * la foto con su texto alternativo, de los que dependen las pruebas de la portada.
 * @returns Sección `<section>` en tinta con titular, acciones y foto con la firma orbital.
 */
export function CommunityHero() {
  return (
    <section className="relative isolate grid grid-cols-[minmax(0,1fr)] overflow-hidden rounded-lg bg-brand-ink text-brand-surface md:min-h-[32rem] md:grid-cols-[minmax(0,1.06fr)_minmax(0,1fr)] lg:min-h-[36rem]">
      <div className="relative grid min-w-0 grid-cols-[minmax(0,1fr)] content-center gap-5 p-5 min-[360px]:p-6 sm:p-8 lg:p-12 [&_h1]:text-[1.38rem] min-[360px]:[&_h1]:text-[1.6rem] min-[400px]:[&_h1]:text-[1.85rem] sm:[&_h1]:text-[2.35rem] lg:[&_h1]:text-[2.9rem] xl:[&_h1]:text-[3.35rem] [&_h1]:leading-[1.04] [&_h1]:text-brand-surface [&_:focus-visible]:outline-brand-accent">
        <span
          className={
            accentRibbonBaseClassName +
            " px-3.5 py-1 text-[0.62rem] min-[360px]:text-[0.7rem] motion-safe:animate-[astra-ribbon-in_0.6s_var(--ease-astra)_0.05s_both]"
          }
        >
          Plataforma <AnimatedWordmark inline ariaLabel="Ad Astra" className="mx-0.5 h-[0.92em] align-[-0.08em]" /> UC3M
        </span>
        <h1>
          <TextSpanWrapper2 as="span" animateOnLoad loadDelay={0.08} className="block">
            Comunidad
          </TextSpanWrapper2>{" "}
          <span className="mt-1.5 inline-flex flex-wrap items-center gap-x-[0.28em] gap-y-1">
            <AnimatedWordmark ariaLabel="Ad Astra" animateOnLoad loadDelay={0.28} inline className="h-[0.94em] text-brand-surface" />{" "}
            <TextSpanWrapper2 as="span" animateOnLoad loadDelay={0.46}>
              UC3M
            </TextSpanWrapper2>
          </span>
        </h1>
        <p className={"max-w-[44ch] text-[1.1rem] leading-relaxed text-brand-surface sm:text-[1.2rem]" + riseClass} style={delayed(0.2)}>
          Explora los talleres y encuentros de{" "}
          <AnimatedWordmark inline ariaLabel="Ad Astra" className="ms-0.5 h-[0.76em] align-[-0.05em]" />, reserva tu
          turno, descubre oportunidades y lleva tu tarjeta QR al evento.
        </p>
        <div className={"grid gap-3 sm:flex sm:flex-wrap sm:items-center" + riseClass} style={delayed(0.28)}>
          <Link className={accentButtonClass + ctaMotionClass + " max-sm:w-full"} href="/sign-up">Crear cuenta</Link>
          <Link className={secondaryButtonClass + ctaMotionClass + " max-sm:w-full"} href="/sign-in">Acceder</Link>
        </div>
      </div>

      <figure className={heroMediaClass + " m-0"}>
        <Image
          src="/brand/community.webp"
          alt="Estudiantes conversan con integrantes de Ad Astra en el campus"
          fill
          sizes="(min-width: 48rem) 50vw, 100vw"
          className="object-cover md:[clip-path:polygon(var(--diagonal)_0,100%_0,100%_100%,0_100%)]"
          preload
        />
        <HeroOrbit />
      </figure>
    </section>
  );
}
