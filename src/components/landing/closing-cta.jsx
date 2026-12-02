/**
 * @file Cierre de la portada con llamada a la acción. Lleva un sistema orbital estático en los tonos oficiales,
 * separado del logotipo: sin focos que sigan al puntero, órbitas en bucle ni estrellas que parpadean, que el
 * manual de identidad descarta como movimiento continuo y que delatan una plantilla.
 */

import { ArrowRight01Icon } from "@hugeicons/core-free-icons";
import Link from "next/link";
import AnimatedWordmark from "../../institutional/components/brand/AnimatedWordmark";
import TextSpanWrapper2 from "../../institutional/components/ui/TextSpanWrapper2";
import { accentButtonClass, secondaryButtonClass } from "../form-styles";
import { accentRibbonBaseClassName, PortalIcon } from "../portal-ui";

const ctaMotionClass =
  " transition-[transform,background-color,border-color,color] duration-200 ease-astra motion-safe:hover:-translate-y-0.5 motion-safe:active:translate-y-0";

/**
 * Renderiza el cierre en tinta con el sistema orbital decorativo.
 * @returns Sección `<section>` con titular, texto y dos acciones.
 */
export function ClosingCta() {
  return (
    <section
      aria-labelledby="closing-cta-heading"
      className="relative isolate overflow-hidden rounded-lg border border-brand-ink bg-brand-ink px-6 py-10 text-brand-surface sm:px-10 sm:py-14 lg:py-16 [&_:focus-visible]:outline-brand-accent"
    >
      <svg
        viewBox="0 0 420 260"
        fill="none"
        aria-hidden="true"
        focusable="false"
        className="pointer-events-none absolute right-0 bottom-0 -z-10 hidden h-full w-auto max-w-[50%] md:block"
      >
        <ellipse cx="270" cy="140" rx="185" ry="70" transform="rotate(-14 270 140)" className="stroke-brand-secondary/40" strokeWidth="1.2" />
        <ellipse cx="270" cy="140" rx="132" ry="46" transform="rotate(10 270 140)" className="stroke-brand-soft/35" strokeDasharray="3 7" strokeWidth="1.1" />
        <circle cx="270" cy="140" r="26" className="fill-brand-primary" />
        <circle cx="118" cy="128" r="5" className="fill-brand-accent" />
        <circle cx="388" cy="104" r="3.5" className="fill-brand-soft" />
      </svg>

      <div className="relative z-10 grid max-w-[42rem] gap-4">
        <span className={accentRibbonBaseClassName + " px-3.5 py-1 text-[0.7rem]"}>Correo @uc3m.es</span>
        <h2 id="closing-cta-heading" className="text-2xl text-brand-surface sm:text-[2.2rem]">
          <TextSpanWrapper2 as="span" animateOnViewport>
            Tu paso por la UC3M en órbita con
          </TextSpanWrapper2>{" "}
          <AnimatedWordmark ariaLabel="Ad Astra" inline className="ms-1 h-[0.92em] align-[-0.06em] text-brand-surface" />
        </h2>
        <p className="max-w-[54ch] text-[1.08rem] leading-relaxed text-brand-soft">
          Activa tu cuenta con tu correo universitario, obtén tu tarjeta QR para los encuentros del campus y mantén tus
          oportunidades guardadas en un solo lugar.
        </p>
        <div className="flex flex-wrap items-center gap-3 pt-1">
          <Link href="/sign-up" className={accentButtonClass + ctaMotionClass + " group/go"}>
            Empieza con tu correo UC3M
            <span className="inline-flex transition-transform duration-200 ease-astra motion-safe:group-hover/go:translate-x-1">
              <PortalIcon icon={ArrowRight01Icon} size={16} />
            </span>
          </Link>
          <Link href="/sign-in" className={secondaryButtonClass + ctaMotionClass}>
            Ya tengo cuenta
          </Link>
        </div>
      </div>
    </section>
  );
}
