"use client";

/**
 * @file Hero de la portada pública de Comunidad Ad Astra UC3M. Conserva el fondo en tinta con la fotografía
 * recortada en diagonal amarilla y añade una coreografía de entrada en CSS (cinta, titular, texto, acciones,
 * barrido de la foto y tarjetas flotantes), un cielo de estrellas con una órbita y profundidad por capas que
 * responde al puntero y al desplazamiento.
 *
 * Las entradas son animaciones CSS con `both` bajo `motion-safe:`: se completan aunque no se hidrate React y,
 * con movimiento reducido, todo aparece en su estado final. La profundidad (puntero y scroll) usa `motion`
 * solo sobre envoltorios sin contenido propio y se desactiva con `useReducedMotion`.
 */

import { CheckmarkCircle02Icon, Mail01Icon, QrCode01Icon, Bookmark01Icon } from "@hugeicons/core-free-icons";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import AnimatedWordmark from "../../institutional/components/brand/AnimatedWordmark";
import TextSpanWrapper2 from "../../institutional/components/ui/TextSpanWrapper2";
import { accentButtonClass, secondaryButtonClass } from "../form-styles";
import { accentRibbonBaseClassName, PortalIcon } from "../portal-ui";

// La foto y su diagonal se mantienen como en la portada anterior: la prueba E2E de la costura comprueba que el
// fondo en tinta continúa sin junta hasta la diagonal. Ningún adorno invade esa franja.
const heroMediaClass = [
  "relative isolate aspect-[16/10] min-w-0 md:aspect-auto md:min-h-[25rem] [--diagonal:clamp(56px,9vw,118px)]",
  "before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:z-10 before:h-7 before:bg-brand-ink before:[clip-path:polygon(0_0,100%_0,0_87%)]",
  "after:pointer-events-none after:absolute after:inset-x-0 after:top-0 after:z-10 after:h-7 after:bg-brand-accent after:[clip-path:polygon(0_87%,100%_0,100%_14%,0_100%)]",
  "md:before:hidden",
  "md:after:inset-y-0 md:after:left-0 md:after:right-auto md:after:h-auto md:after:w-[calc(var(--diagonal)+6px)] md:after:[clip-path:polygon(calc(100%-6px)_0,100%_0,6px_100%,0_100%)]",
  "md:after:origin-top motion-safe:md:after:animate-[astra-draw-y_0.9s_var(--ease-astra)_0.55s_both]",
].join(" ");

const ctaMotionClass = " transition-all duration-200 ease-astra motion-safe:hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]";

// Posiciones fijas (en %) para que el servidor y el cliente pinten el mismo cielo, sin aleatoriedad.
const stars = [
  [6, 12, 2, 0], [18, 34, 1, 1.2], [29, 8, 2, 2.1], [41, 22, 1, 0.6], [52, 6, 2, 1.7], [63, 30, 1, 2.6],
  [9, 58, 1, 1.4], [22, 76, 2, 0.3], [35, 90, 1, 2.2], [47, 64, 1, 1.1], [58, 84, 2, 2.9], [68, 52, 1, 0.9],
  [74, 14, 1, 1.9], [14, 44, 1, 2.4], [38, 48, 1, 0.2], [55, 40, 2, 3.1],
];

const journey = [
  { label: "Correo UC3M", icon: Mail01Icon },
  { label: "Turno", icon: CheckmarkCircle02Icon },
  { label: "Tarjeta QR", icon: QrCode01Icon },
];

// Clases literales para que Tailwind las detecte; cada elemento fija su retardo con `animationDelay`.
const riseClass = " motion-safe:animate-[astra-rise_0.8s_var(--ease-astra)_both]";
const popClass = " motion-safe:animate-[astra-pop_0.7s_var(--ease-astra)_both]";

/**
 * Devuelve el estilo de retardo de una entrada escalonada del hero.
 * @param delay Retardo en segundos desde la carga.
 * @returns Objeto `style` con `animationDelay`.
 */
function delayed(delay) {
  return { animationDelay: `${delay}s` };
}

/**
 * Hero con coreografía de entrada y profundidad. Mantiene el `h1` sin atributos, las acciones «Crear cuenta» y
 * «Acceder» y la foto con su texto alternativo, de los que dependen las pruebas de la portada.
 * @returns Sección `<section>` en tinta con titular, acciones, recorrido mínimo y foto con tarjetas flotantes.
 */
export function CommunityHero() {
  const sectionRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  // El estilo con MotionValues se pinta igual en servidor y cliente (evita desajustes de hidratación); con
  // movimiento reducido, las transformaciones devuelven su valor de reposo.
  const reducedRef = useRef(false);
  useEffect(() => {
    reducedRef.current = Boolean(prefersReducedMotion);
  }, [prefersReducedMotion]);
  const pointerX = useSpring(useMotionValue(0), { stiffness: 120, damping: 20, mass: 0.6 });
  const pointerY = useSpring(useMotionValue(0), { stiffness: 120, damping: 20, mass: 0.6 });
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });

  const skyX = useTransform(pointerX, (value) => value * -14);
  const skyY = useTransform(pointerY, (value) => value * -10);
  const nearX = useTransform(pointerX, (value) => value * 22);
  const nearY = useTransform(pointerY, (value) => value * 16);
  const farX = useTransform(pointerX, (value) => value * -12);
  const farY = useTransform(pointerY, (value) => value * -9);
  const photoScale = useTransform(scrollYProgress, (value) => (reducedRef.current ? 1 : 1 + value * 0.08));
  const cardsLift = useTransform(scrollYProgress, (value) => (reducedRef.current ? 0 : value * -70));
  const nearCombinedY = useTransform(() => nearY.get() + cardsLift.get());
  const farCombinedY = useTransform(() => farY.get() + cardsLift.get() * 0.45);

  /**
   * Traduce la posición del puntero dentro del hero a un rango [-0,5, 0,5] para las capas con profundidad.
   * @param event Evento de puntero sobre la sección.
   */
  function handlePointerMove(event) {
    if (reducedRef.current || event.pointerType === "touch") return;
    const rect = event.currentTarget.getBoundingClientRect();
    pointerX.set((event.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((event.clientY - rect.top) / rect.height - 0.5);
  }

  /** Devuelve las capas a su posición de reposo al salir el puntero. */
  function handlePointerLeave() {
    pointerX.set(0);
    pointerY.set(0);
  }

  const depth = (x, y) => ({ x, y });

  return (
    <section
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative isolate grid grid-cols-[minmax(0,1fr)] overflow-hidden rounded-lg bg-brand-ink text-brand-surface md:min-h-[32rem] md:grid-cols-[minmax(0,1.06fr)_minmax(0,1fr)] lg:min-h-[36rem]"
    >
      <div className="relative grid min-w-0 grid-cols-[minmax(0,1fr)] content-center gap-5 p-5 min-[360px]:p-6 sm:p-8 lg:p-12 [&_h1]:text-[1.38rem] min-[360px]:[&_h1]:text-[1.6rem] min-[400px]:[&_h1]:text-[1.85rem] sm:[&_h1]:text-[2.35rem] lg:[&_h1]:text-[2.9rem] xl:[&_h1]:text-[3.35rem] [&_h1]:leading-[1.04] [&_h1]:text-brand-surface [&_:focus-visible]:outline-brand-accent">
        {/* Cielo decorativo: se desvanece antes del borde derecho para no tocar la costura con la foto. */}
        <motion.div
          aria-hidden="true"
          style={depth(skyX, skyY)}
          className="pointer-events-none absolute inset-y-0 left-0 right-12 -z-10 [mask-image:linear-gradient(to_right,black_55%,transparent)]"
        >
          {stars.map(([left, top, size, delay]) => (
            <span
              key={`${left}-${top}`}
              className="absolute rounded-full bg-brand-surface opacity-50 motion-safe:animate-[astra-twinkle_4.2s_ease-in-out_infinite]"
              style={{ left: `${left}%`, top: `${top}%`, width: size + 1, height: size + 1, animationDelay: `${delay}s` }}
            />
          ))}
          <svg
            viewBox="0 0 520 220"
            fill="none"
            className="absolute -bottom-10 -left-16 h-auto w-[34rem] max-w-none -rotate-12 text-brand-secondary/45 motion-safe:animate-[astra-rise_1.4s_var(--ease-astra)_0.4s_both]"
            focusable="false"
          >
            <ellipse cx="260" cy="110" rx="250" ry="90" stroke="currentColor" strokeWidth="1.2" />
            <ellipse cx="260" cy="110" rx="200" ry="66" stroke="#b9beff" strokeOpacity="0.35" strokeDasharray="3 7" />
          </svg>
          {/* Satélite en órbita elíptica: dos ejes desfasados, independientes del logotipo. */}
          <span className="absolute bottom-[3.2rem] left-[10.5rem] -rotate-12 [--orbit-rx:250px] [--orbit-ry:90px] motion-reduce:hidden">
            <span className="block motion-safe:animate-[astra-orbit-x_11s_ease-in-out_infinite_alternate]">
              <span className="block size-2.5 rounded-full bg-brand-accent shadow-[0_0_14px_3px_rgb(255_219_90/0.55)] motion-safe:animate-[astra-orbit-y_11s_ease-in-out_-5.5s_infinite_alternate]" />
            </span>
          </span>
          <svg viewBox="0 0 16 16" className="absolute top-[14%] left-[58%] size-4 text-brand-accent motion-safe:animate-[astra-twinkle_3s_ease-in-out_infinite]" focusable="false">
            <path d="M8 0v16M0 8h16" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          </svg>
        </motion.div>

        <span
          className={
            accentRibbonBaseClassName +
            " px-3.5 py-1 text-[0.62rem] min-[360px]:text-[0.7rem] motion-safe:animate-[astra-ribbon-in_0.7s_var(--ease-astra)_0.05s_both]"
          }
        >
          Plataforma <AnimatedWordmark inline ariaLabel="Ad Astra" className="mx-0.5 h-[0.92em] align-[-0.08em]" /> UC3M
        </span>
        <h1>
          <TextSpanWrapper2 as="span" animateOnLoad loadDelay={0.08} className="block">
            Comunidad
          </TextSpanWrapper2>{" "}
          <span className="mt-1.5 inline-flex flex-wrap items-center gap-x-[0.28em] gap-y-1">
            <AnimatedWordmark ariaLabel="Ad Astra" animateOnLoad loadDelay={0.32} inline className="h-[0.94em] text-brand-surface" />{" "}
            <TextSpanWrapper2 as="span" animateOnLoad loadDelay={0.62}>
              UC3M
            </TextSpanWrapper2>
          </span>
        </h1>
        <p className={"max-w-[44ch] text-[1.1rem] leading-relaxed text-brand-surface sm:text-[1.2rem]" + riseClass} style={delayed(0.55)}>
          Explora los talleres y encuentros de{" "}
          <AnimatedWordmark inline ariaLabel="Ad Astra" className="ms-0.5 h-[0.76em] align-[-0.05em]" />, reserva tu
          turno, descubre oportunidades y lleva tu tarjeta QR al evento.
        </p>
        <div className={"flex flex-wrap items-center gap-3" + riseClass} style={delayed(0.72)}>
          <Link className={accentButtonClass + ctaMotionClass + " group/cta"} href="/sign-up">Crear cuenta</Link>
          <Link className={secondaryButtonClass + ctaMotionClass} href="/sign-in">Acceder</Link>
        </div>
        <ol
          aria-label="Tu recorrido en Comunidad"
          className={"relative mt-1 flex max-w-md flex-wrap items-center gap-x-2 gap-y-2 font-sans text-xs font-semibold text-brand-soft" + riseClass}
          style={delayed(0.9)}
        >
          {journey.map(({ label, icon }, index) => (
            <li key={label} className="inline-flex items-center gap-2">
              <span
                className={"inline-flex items-center gap-1.5 rounded-full border border-brand-soft/35 bg-brand-surface/5 px-2.5 py-1" + popClass}
                style={delayed(1 + index * 0.14)}
              >
                <PortalIcon icon={icon} size={14} className="text-brand-accent" />
                {label}
              </span>
              {index < journey.length - 1 && (
                <span
                  aria-hidden="true"
                  className="h-px w-5 origin-left bg-brand-accent/70 motion-safe:animate-[astra-draw-x_0.5s_var(--ease-astra)_both] sm:w-7"
                  style={{ animationDelay: `${1.08 + index * 0.14}s` }}
                />
              )}
            </li>
          ))}
        </ol>
      </div>

      <figure className={heroMediaClass + " m-0"}>
        <div className="absolute inset-0 overflow-hidden motion-safe:animate-[astra-wipe-left_1.15s_var(--ease-astra)_0.12s_both]">
          <motion.div
            className="absolute inset-0 motion-safe:animate-[astra-settle_1.8s_var(--ease-astra)_0.12s_both]"
            style={{ scale: photoScale }}
          >
            <Image
              src="/brand/community.webp"
              alt="Estudiantes conversan con integrantes de Ad Astra en el campus"
              fill
              sizes="(min-width: 48rem) 50vw, 100vw"
              className="object-cover md:[clip-path:polygon(var(--diagonal)_0,100%_0,100%_100%,0_100%)]"
              preload
            />
          </motion.div>
        </div>

        {/* Tarjetas flotantes ilustrativas de la interfaz, en el lado derecho de la foto, lejos de la diagonal. */}
        <motion.div
          aria-hidden="true"
          style={depth(farX, farCombinedY)}
          className="pointer-events-none absolute top-[11%] right-3 z-20 hidden sm:right-5 sm:block md:top-[9%]"
        >
          <div className="motion-safe:animate-[astra-bob_6s_ease-in-out_2s_infinite]">
            <div className={"flex items-center gap-2 rounded-md border border-brand-line/60 bg-brand-surface/95 px-3 py-2 font-sans text-xs font-bold text-brand-ink shadow-[0_10px_30px_-12px_rgb(47_51_103/0.55)]" + popClass} style={delayed(1.3)}>
              <span className="grid size-6 place-items-center rounded-full bg-brand-accent">
                <PortalIcon icon={CheckmarkCircle02Icon} size={14} />
              </span>
              Turno reservado
            </div>
          </div>
        </motion.div>

        <motion.div
          aria-hidden="true"
          style={depth(farX, farCombinedY)}
          className="pointer-events-none absolute bottom-[13%] left-[26%] z-20 hidden lg:block"
        >
          <div className="motion-safe:animate-[astra-bob_7s_ease-in-out_3s_infinite]">
            <div className={"flex items-center gap-2 rounded-md border border-brand-primary/40 bg-brand-primary/95 px-3 py-2 font-sans text-xs font-bold text-brand-surface shadow-[0_10px_30px_-12px_rgb(47_51_103/0.6)]" + popClass} style={delayed(1.6)}>
              <PortalIcon icon={Bookmark01Icon} size={14} className="text-brand-accent" />
              Oportunidad guardada
            </div>
          </div>
        </motion.div>

        <motion.div
          aria-hidden="true"
          style={depth(nearX, nearCombinedY)}
          className="pointer-events-none absolute right-3 bottom-4 z-20 sm:right-6 sm:bottom-6"
        >
          <div className="motion-safe:animate-[astra-bob_5.5s_ease-in-out_2.4s_infinite]">
            <div className={"grid w-[8.5rem] gap-2 rounded-lg border border-brand-soft/40 bg-brand-ink/92 p-3 text-brand-surface shadow-[0_18px_40px_-14px_rgb(20_22_60/0.8)] backdrop-blur-sm sm:w-44" + popClass} style={delayed(1.45)}>
              <div className="flex items-center justify-between font-sans text-[0.65rem] font-bold tracking-wide text-brand-soft uppercase">
                <span>Tarjeta QR</span>
                <span className="size-1.5 rounded-full bg-brand-accent motion-safe:animate-[astra-twinkle_1.6s_ease-in-out_infinite]" />
              </div>
              <div className="relative grid place-items-center overflow-hidden rounded-md bg-brand-surface py-2.5 text-brand-ink">
                <PortalIcon icon={QrCode01Icon} size={40} />
                <span className="absolute inset-x-2 top-1/2 h-0.5 -translate-y-1/2 bg-brand-primary/45 motion-safe:animate-[astra-qr-scan_2.8s_ease-in-out_infinite] motion-reduce:hidden" />
              </div>
              <span className="font-sans text-[0.68rem] text-brand-soft">Lista para la puerta</span>
            </div>
          </div>
        </motion.div>
      </figure>
    </section>
  );
}
