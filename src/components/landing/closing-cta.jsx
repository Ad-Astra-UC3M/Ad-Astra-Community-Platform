"use client";

/**
 * @file Cierre de la portada con llamada a la acción. Un foco suave sigue al puntero sobre la tinta, dos órbitas
 * giran en sentidos opuestos alrededor de un planeta y las estrellas parpadean. Todo el adorno es decorativo,
 * va en `aria-hidden` y se detiene con movimiento reducido.
 */

import { ArrowRight01Icon } from "@hugeicons/core-free-icons";
import { useReducedMotion } from "motion/react";
import Link from "next/link";
import AnimatedWordmark from "../../institutional/components/brand/AnimatedWordmark";
import TextSpanWrapper2 from "../../institutional/components/ui/TextSpanWrapper2";
import { accentButtonClass, secondaryButtonClass } from "../form-styles";
import { accentRibbonBaseClassName, PortalIcon } from "../portal-ui";

const ctaMotionClass = " transition-all duration-200 ease-astra motion-safe:hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]";

/**
 * Renderiza el cierre en tinta con foco al puntero y sistema orbital decorativo.
 * @returns Sección `<section>` con titular, texto y dos acciones.
 */
export function ClosingCta() {
  const prefersReducedMotion = useReducedMotion();

  /**
   * Actualiza las variables CSS del foco con la posición del puntero, sin renderizar React.
   * @param event Evento de puntero sobre la sección.
   */
  function handlePointerMove(event) {
    if (prefersReducedMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
  }

  return (
    <section
      aria-labelledby="closing-cta-heading"
      onPointerMove={handlePointerMove}
      className="group/closing relative isolate overflow-hidden rounded-lg border border-brand-ink bg-brand-ink px-6 py-10 text-brand-surface [--spot-x:75%] [--spot-y:40%] sm:px-10 sm:py-14 lg:py-16 [&_:focus-visible]:outline-brand-accent"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(420px_circle_at_var(--spot-x)_var(--spot-y),rgb(130_136_233/0.28),transparent_70%)] transition-opacity duration-500"
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 -z-10 hidden w-[52%] md:block">
        <div className="absolute top-1/2 right-[18%] size-[22rem] -translate-y-1/2 lg:size-[26rem]">
          <div className="absolute inset-0 rounded-full border border-brand-secondary/35 motion-safe:animate-[astra-spin_60s_linear_infinite]">
            <span className="absolute top-[8%] left-[14%] size-3 rounded-full bg-brand-accent shadow-[0_0_16px_4px_rgb(255_219_90/0.45)]" />
          </div>
          <div className="absolute inset-[16%] rounded-full border border-dashed border-brand-soft/35 motion-safe:animate-[astra-spin_38s_linear_infinite_reverse]">
            <span className="absolute right-[2%] bottom-[30%] size-2.5 rounded-full bg-brand-soft" />
          </div>
          <div className="absolute inset-[37%] rounded-full bg-[radial-gradient(circle_at_35%_30%,var(--color-brand-secondary),var(--color-brand-primary)_55%,var(--color-brand-ink))] shadow-[0_0_60px_10px_rgb(76_82_179/0.35)]" />
        </div>
        {[
          ["12%", "18%", "0s"], ["30%", "78%", "1.1s"], ["70%", "12%", "2.2s"], ["86%", "64%", "0.6s"], ["48%", "90%", "1.7s"],
        ].map(([top, left, delay]) => (
          <span
            key={top + left}
            className="absolute size-1 rounded-full bg-brand-surface motion-safe:animate-[astra-twinkle_3.6s_ease-in-out_infinite]"
            style={{ top, left, animationDelay: delay }}
          />
        ))}
      </div>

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
            <span className="inline-flex transition-transform duration-300 ease-astra motion-safe:group-hover/go:translate-x-1">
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
