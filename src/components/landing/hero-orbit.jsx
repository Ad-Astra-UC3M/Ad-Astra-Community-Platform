"use client";

/**
 * @file Firma orbital del hero (portada de `contest/codex`): una órbita que gira una sola vez hasta su sitio y un
 * enlace nativo al recorrido del portal. Está separada del logotipo, como pide el manual de identidad.
 */

import { motion } from "motion/react";

/**
 * Traza la órbita sobre la foto y ofrece el salto al recorrido interactivo. El dibujo es visible en SSR y sin
 * JavaScript (`initial={false}`); en cliente gira 18° hasta su posición una vez y nunca vuelve a moverse. Con
 * movimiento reducido lo detiene `AppMotion` (`MotionConfig reducedMotion="user"`): leer `useReducedMotion` aquí
 * hacía que servidor y cliente pintaran atributos distintos y React avisaba de un desajuste de hidratación.
 * @returns Superposición geométrica decorativa y enlace contextual a `#platform-tour`.
 */
export function HeroOrbit() {
  return (
    <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden md:[clip-path:polygon(var(--diagonal)_0,100%_0,100%_100%,0_100%)]">
      <svg
        viewBox="0 0 500 500"
        fill="none"
        aria-hidden="true"
        focusable="false"
        className="absolute -top-20 -right-32 h-[28rem] w-[28rem] text-brand-surface/65 md:-top-24 md:-right-28 md:h-[36rem] md:w-[36rem]"
      >
        <motion.g
          initial={false}
          animate={{ rotate: [-18, 0] }}
          transition={{ duration: 1.1, delay: 0.3, ease: [0.19, 1, 0.22, 1] }}
          style={{ transformOrigin: "250px 250px" }}
        >
          <ellipse cx="250" cy="250" rx="199" ry="146" transform="rotate(-34 250 250)" stroke="currentColor" strokeWidth="1" />
          <ellipse cx="250" cy="250" rx="218" ry="165" transform="rotate(-34 250 250)" stroke="currentColor" strokeWidth="1" strokeDasharray="2 9" />
          <circle cx="105" cy="343" r="7" className="fill-brand-accent" />
        </motion.g>
      </svg>
      <a
        href="#platform-tour"
        className="group pointer-events-auto absolute right-4 bottom-5 left-5 flex min-h-20 items-center justify-between gap-4 rounded-md bg-brand-surface p-4 text-brand-ink no-underline sm:right-6 sm:bottom-6 sm:left-auto sm:w-[19rem] md:right-5 md:bottom-6 md:w-[min(19rem,74%)] lg:right-8 lg:bottom-8"
      >
        <span className="grid gap-1">
          <span className="font-serif text-sm text-brand-primary">Antes de crear tu cuenta</span>
          <span className="font-serif text-lg leading-tight font-bold">Mira qué hay dentro</span>
        </span>
        <span className="grid size-11 shrink-0 place-items-center rounded-full bg-brand-primary text-brand-surface transition-transform duration-200 ease-astra motion-safe:group-hover:translate-y-0.5">
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
            <path d="M12 5v14m-6-6 6 6 6-6" />
          </svg>
        </span>
      </a>
    </div>
  );
}
