/**
 * @file Portada pública de Comunidad Ad Astra UC3M. Ordena el relato de venta: hero con coreografía de entrada,
 * franja de acceso UC3M, declaración que se ilumina con el scroll, recorrido interactivo del portal, relato de
 * incorporación con pantalla fija, proyectos de la asociación, pilares gestionados, avatares y cierre.
 */

import { Mail01Icon, Shield01Icon } from "@hugeicons/core-free-icons";
import Link from "next/link";
import { AvatarShowcase } from "./landing/avatar-showcase";
import { ClosingCta } from "./landing/closing-cta";
import { CommunityHero } from "./landing/community-hero";
import { CommunityPillars } from "./landing/community-pillars";
import { JourneyStory } from "./landing/journey-story";
import { MissionProjects } from "./landing/mission-projects";
import { PlatformShowcase } from "./landing/platform-showcase";
import { ScrollManifesto } from "./landing/scroll-manifesto";
import { pageClassName } from "./page-layout";
import { PortalIcon } from "./portal-ui";

const capabilityHighlights = [
  "Reserva de turnos",
  "Tarjeta QR personal",
  "Prácticas e I+D",
  "Perfil de talento",
];

/**
 * Renderiza la portada completa de bienvenida para visitantes sin sesión activa, conectando
 * la propuesta visual del club con la mecánica real del portal universitario.
 * @returns Portada `<main>` pública con hero, relato, recorrido interactivo, proyectos y cierre.
 */
export function CommunityLanding() {
  return (
    <main className={pageClassName + " overflow-x-clip"}>
      {/* Progreso de lectura ligado al scroll en CSS; oculto sin soporte o con movimiento reducido. */}
      <div
        aria-hidden="true"
        className="astra-scroll-progress pointer-events-none fixed inset-x-0 top-0 z-[1001] h-[3px] origin-left bg-brand-accent print:hidden"
      />
      <div className="grid min-w-0 gap-5">
        <CommunityHero />

        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-brand-line pb-5 text-[0.98rem] motion-safe:animate-[astra-rise_0.8s_var(--ease-astra)_0.9s_both]">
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
                className="rounded-full border border-brand-line bg-brand-panel px-3 py-0.5 font-sans text-xs font-semibold text-brand-ink transition-colors duration-200 hover:border-brand-primary hover:bg-brand-soft/40"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="grid min-w-0 gap-14 pt-4 lg:gap-24 lg:pt-8">
        <ScrollManifesto />
        <PlatformShowcase />
        <JourneyStory />
        <MissionProjects />
        <CommunityPillars />
        <AvatarShowcase />
        <ClosingCta />
      </div>
    </main>
  );
}
