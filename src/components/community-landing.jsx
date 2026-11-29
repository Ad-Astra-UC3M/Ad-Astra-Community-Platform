/**
 * @file Portada pública de Comunidad Ad Astra UC3M. Combina el hero en tinta con corte diagonal amarillo,
 * la franja de acceso UC3M, el recorrido interactivo del portal, los pilares gestionados por el equipo,
 * la secuencia orbital de incorporación, la tira de avatares y el cierre institucional.
 */

import { Mail01Icon, Shield01Icon } from "@hugeicons/core-free-icons";
import Image from "next/image";
import Link from "next/link";
import AnimatedWordmark from "../institutional/components/brand/AnimatedWordmark";
import TextSpanWrapper2 from "../institutional/components/ui/TextSpanWrapper2";
import { accentButtonClass, secondaryButtonClass } from "./form-styles";
import { CommunityPillars } from "./landing/community-pillars";
import { OrbitalSteps } from "./landing/orbital-steps";
import { PlatformShowcase } from "./landing/platform-showcase";
import { pageClassName } from "./page-layout";
import { accentRibbonBaseClassName, PortalIcon } from "./portal-ui";

const heroMediaClass = [
  "relative isolate aspect-[16/10] min-w-0 md:aspect-auto md:min-h-[25rem] [--diagonal:clamp(56px,9vw,118px)]",
  "before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:z-10 before:h-7 before:bg-brand-ink before:[clip-path:polygon(0_0,100%_0,0_87%)]",
  "after:pointer-events-none after:absolute after:inset-x-0 after:top-0 after:z-10 after:h-7 after:bg-brand-accent after:[clip-path:polygon(0_87%,100%_0,100%_14%,0_100%)]",
  "md:before:hidden",
  "md:after:inset-y-0 md:after:left-0 md:after:right-auto md:after:h-auto md:after:w-[calc(var(--diagonal)+6px)] md:after:[clip-path:polygon(calc(100%-6px)_0,100%_0,6px_100%,0_100%)]",
].join(" ");

const capabilityHighlights = [
  "Reserva de turnos",
  "Tarjeta QR personal",
  "Prácticas e I+D",
  "Perfil de talento",
];

/**
 * Renderiza la portada completa de bienvenida para visitantes sin sesión activa, conectando
 * la propuesta visual del club con la mecánica real del portal universitario.
 * @returns Portada `<main>` pública con hero, recorrido interactivo, pilares y cierre.
 */
export function CommunityLanding() {
  return (
    <main className={pageClassName + " overflow-x-clip"}>
      <div className="grid min-w-0 gap-5">
        <section className="grid overflow-hidden rounded-lg bg-brand-ink text-brand-surface md:grid-cols-[minmax(0,1.06fr)_minmax(0,1fr)]">
          <div className="grid min-w-0 content-center gap-5 p-6 sm:p-8 lg:p-12 [&_h1]:text-2xl sm:[&_h1]:text-[2rem] xl:[&_h1]:text-[2.65rem] [&_h1]:text-brand-surface [&_:focus-visible]:outline-brand-accent">
            <span className={accentRibbonBaseClassName + " px-3.5 py-1 text-[0.7rem]"}>
              Plataforma <AnimatedWordmark inline ariaLabel="Ad Astra" className="mx-0.5 h-[0.92em] align-[-0.08em]" /> UC3M
            </span>
            <h1>
              <TextSpanWrapper2 as="span" animateOnLoad className="block">
                Comunidad
              </TextSpanWrapper2>{" "}
              <span className="mt-1.5 inline-flex flex-wrap items-center gap-x-[0.28em] gap-y-1">
                <AnimatedWordmark
                  ariaLabel="Ad Astra"
                  animateOnLoad
                  inline
                  className="h-[0.94em] text-brand-surface"
                />{" "}
                <TextSpanWrapper2 as="span" animateOnLoad>
                  UC3M
                </TextSpanWrapper2>
              </span>
            </h1>
            <p className="max-w-[46ch] text-[1.15rem] leading-relaxed">
              Explora los talleres y encuentros de{" "}
              <AnimatedWordmark inline ariaLabel="Ad Astra" className="ms-0.5 h-[0.76em] align-[-0.05em]" />, reserva tu turno, descubre oportunidades y lleva tu tarjeta QR al evento.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Link className={accentButtonClass + " transition-all duration-200 ease-astra motion-safe:hover:-translate-y-0.5"} href="/sign-up">Crear cuenta</Link>
              <Link className={secondaryButtonClass + " transition-all duration-200 ease-astra motion-safe:hover:-translate-y-0.5"} href="/sign-in">Acceder</Link>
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
          </figure>
        </section>

        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-brand-line pb-5 text-[0.98rem]">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="inline-flex items-center gap-3">
              <span className="grid size-9 shrink-0 place-items-center rounded-md bg-brand-soft/45 text-brand-primary">
                <PortalIcon icon={Mail01Icon} size={18} />
              </span>
              <span>Acceso con correo institucional UC3M.</span>
            </span>
            <span aria-hidden="true" className="hidden text-brand-line sm:inline">|</span>
            <span className="inline-flex items-center gap-1.5">
              <PortalIcon icon={Shield01Icon} size={16} className="text-brand-primary" />
              <Link href="/privacy">aviso de privacidad</Link>
            </span>
          </div>
          <ul className="flex flex-wrap items-center gap-2" aria-label="Capacidades principales">
            {capabilityHighlights.map((item) => (
              <li
                key={item}
                className="rounded-full border border-brand-line bg-brand-panel px-3 py-0.5 font-sans text-xs font-semibold text-brand-ink"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="grid min-w-0 gap-12 pt-4 lg:gap-16 lg:pt-6">
        <PlatformShowcase />
        <CommunityPillars />
        <OrbitalSteps />

        <section
          aria-labelledby="closing-cta-heading"
          className="relative overflow-hidden rounded-lg border border-brand-ink bg-brand-ink px-6 py-9 text-brand-surface sm:px-10 sm:py-12 [&_:focus-visible]:outline-brand-accent"
        >
          <svg
            viewBox="0 0 420 200"
            fill="none"
            className="pointer-events-none absolute right-0 bottom-0 hidden h-full w-auto max-w-[46%] text-brand-secondary/30 md:block"
            aria-hidden="true"
            focusable="false"
          >
            <ellipse cx="280" cy="120" rx="185" ry="62" transform="rotate(-14 280 120)" stroke="currentColor" strokeWidth="1.2" />
            <ellipse cx="280" cy="120" rx="135" ry="44" transform="rotate(10 280 120)" stroke="#b9beff" strokeOpacity="0.35" strokeDasharray="4 6" strokeWidth="1.1" />
            <circle cx="130" cy="112" r="4" fill="#ffdb5a" />
            <circle cx="395" cy="88" r="3.5" fill="#b9beff" />
            <path d="M98 44v10M93 49h10" stroke="#ffdb5a" strokeWidth="1.3" strokeLinecap="round" />
          </svg>
          <div className="relative z-10 grid max-w-[42rem] gap-4">
            <span className={accentRibbonBaseClassName + " px-3.5 py-1 text-[0.7rem]"}>
              Correo @uc3m.es
            </span>
            <h2 id="closing-cta-heading" className="text-2xl text-brand-surface sm:text-[2rem]">
              <TextSpanWrapper2 as="span" animateOnViewport>
                Tu paso por la UC3M en órbita con
              </TextSpanWrapper2>{" "}
              <AnimatedWordmark
                ariaLabel="Ad Astra"
                inline
                className="ms-1 h-[0.92em] align-[-0.06em] text-brand-surface"
              />
            </h2>
            <p className="max-w-[54ch] text-[1.05rem] leading-relaxed text-brand-soft">
              Activa tu cuenta en menos de un minuto, obtén tu tarjeta QR para los encuentros del campus y
              mantén tus oportunidades aeroespaciales ordenadas en un solo lugar.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/sign-up"
                className={accentButtonClass + " transition-all duration-200 ease-astra motion-safe:hover:-translate-y-0.5"}
              >
                Empieza con tu correo UC3M
              </Link>
              <Link
                href="/sign-in"
                className={secondaryButtonClass + " transition-all duration-200 ease-astra motion-safe:hover:-translate-y-0.5"}
              >
                Ya tengo cuenta
              </Link>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
