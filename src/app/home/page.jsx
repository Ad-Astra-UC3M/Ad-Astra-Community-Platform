/**
 * @file Pantalla de inicio del portal. Muestra la siguiente reserva de la sesión y accesos directos
 * según las capacidades de la cuenta.
 */

import {
  ArrowRight01Icon,
  Calendar03Icon,
  GridViewIcon,
} from "@hugeicons/core-free-icons";
import Image from "next/image";
import Link from "next/link";
import { accentButtonClass, secondaryButtonClass } from "../../components/form-styles";
import { HomeShortcuts } from "../../components/home-shortcuts";
import { pageClassName } from "../../components/page-layout";
import { accentRibbonBaseClassName, portalMutedPanelClassName, PortalIcon } from "../../components/portal-ui";
import { ReservationAgendaCard } from "../../components/reservation-agenda";
import AnimatedWordmark from "../../institutional/components/brand/AnimatedWordmark";
import TextSpanWrapper2 from "../../institutional/components/ui/TextSpanWrapper2";
import { loadMyHome } from "../../server/activities/portal";

export const metadata = { title: "Inicio" };

const sectionHeadingClass = "flex items-center gap-3 border-b border-brand-line pb-2.5 text-[clamp(1.05rem,2.2vw,1.5rem)]";

const heroImageClass = [
  "relative isolate min-h-[221px] [--diagonal:clamp(56px,9vw,124px)] sm:min-h-[390px]",
  "before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:z-10 before:h-7 before:bg-brand-ink before:[clip-path:polygon(0_0,100%_0,0_87%)]",
  "after:pointer-events-none after:absolute after:inset-x-0 after:top-0 after:z-10 after:h-7 after:bg-brand-accent after:[clip-path:polygon(0_87%,100%_0,100%_14%,0_100%)]",
  "sm:before:inset-y-0 sm:before:left-0 sm:before:right-auto sm:before:h-auto sm:before:w-[var(--diagonal)] sm:before:[clip-path:polygon(0_0,100%_0,0_100%)]",
  "sm:after:inset-y-0 sm:after:left-0 sm:after:right-auto sm:after:h-auto sm:after:w-[calc(var(--diagonal)+6px)] sm:after:[clip-path:polygon(calc(100%-6px)_0,100%_0,6px_100%,0_100%)]",
  // Entrada: la diagonal amarilla se traza de arriba abajo mientras la foto se descubre (CSS, sin JavaScript).
  "sm:after:origin-top motion-safe:sm:after:animate-[astra-draw-y_0.9s_var(--ease-astra)_0.45s_both]",
].join(" ");

const riseClass = " motion-safe:animate-[astra-rise_0.8s_var(--ease-astra)_both]";

/**
 * Next.js ejecuta esta página al entrar en el portal. Carga la sesión y muestra la primera próxima
 * reserva de la misma persona. Incluye el panel de gestión para las cuentas con capacidades.
 * @returns El inicio autenticado con la agenda y los accesos disponibles.
 */
export default async function HomePage() {
  const { user, upcoming } = await loadMyHome();
  const agendaLink = (
    <Link href="/my-activities" className={secondaryButtonClass}>
      <PortalIcon icon={ArrowRight01Icon} size={16} />
      Ver mis actividades
    </Link>
  );

  return (
    <main className={pageClassName}>
      <section className="grid overflow-hidden rounded-lg bg-brand-ink text-brand-surface sm:grid-cols-[repeat(2,minmax(0,1fr))]">
        <div className="grid min-w-0 content-center gap-4 p-[clamp(1.5rem,4vw,3.375rem)] sm:gap-5">
          <div className="flex items-center gap-3">
            <span className="h-px w-10 bg-brand-surface/60" aria-hidden="true" />
            <span className={accentRibbonBaseClassName + " px-3 py-0.5 text-[0.72rem]"}>
              Comunidad{" "}
              <AnimatedWordmark inline ariaLabel="Ad Astra" className="mx-0.5 h-[0.92em] align-[-0.08em]" />{" "}
              UC3M
            </span>
          </div>
          <TextSpanWrapper2
            as="h1"
            animateOnLoad
            className="text-[clamp(1.55rem,3.35vw,3rem)] text-brand-surface after:h-[7px] after:w-[clamp(92px,13vw,176px)]"
          >
            {`Hola, ${user.firstName}`}
          </TextSpanWrapper2>
          <p className={"max-w-[46ch] text-[1.04rem]" + riseClass} style={{ animationDelay: "0.35s" }}>
            Consulta tus próximos talleres y encuentra tu siguiente oportunidad.
          </p>
          <Link href="/activities" className={accentButtonClass + " hover:text-brand-ink motion-safe:hover:-translate-y-0.5 focus-visible:outline-brand-accent" + riseClass} style={{ animationDelay: "0.5s" }}>
            <PortalIcon icon={Calendar03Icon} size={16} />
            Explorar actividades
          </Link>
        </div>
        <figure className={heroImageClass}>
          <div className="absolute inset-0 overflow-hidden motion-safe:animate-[astra-wipe-left_1.1s_var(--ease-astra)_0.1s_both]">
            <div className="absolute inset-0 motion-safe:animate-[astra-settle_1.8s_var(--ease-astra)_0.1s_both]">
              <Image
                src="/brand/rocket-sunset.webp"
                alt="Cohete universitario sobre una rampa al atardecer"
                fill
                preload
                sizes="(min-width: 1280px) 640px, (min-width: 640px) 50vw, 100vw"
                className="object-cover object-[50%_30%]"
              />
            </div>
          </div>
        </figure>
      </section>

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
        <section aria-labelledby="home-agenda-heading" className="grid min-w-0 gap-4">
          <h2 id="home-agenda-heading" className={sectionHeadingClass}>
            <PortalIcon icon={Calendar03Icon} size={23} className="text-brand-primary" />
            <TextSpanWrapper2 as="span" className="min-w-0">
              Próximas actividades
            </TextSpanWrapper2>
          </h2>
          {upcoming ? (
            <ReservationAgendaCard reservation={upcoming}>{agendaLink}</ReservationAgendaCard>
          ) : (
            <div className={portalMutedPanelClassName}>
              <p>No tienes próximas reservas.</p>
              {agendaLink}
            </div>
          )}
        </section>
        <nav aria-labelledby="home-shortcuts-heading" className="grid min-w-0 gap-4">
          <h2 id="home-shortcuts-heading" className={sectionHeadingClass}>
            <PortalIcon icon={GridViewIcon} size={23} className="text-brand-primary" />
            <TextSpanWrapper2 as="span" className="min-w-0">
              Accesos directos
            </TextSpanWrapper2>
          </h2>
          <HomeShortcuts showAdmin={user.capabilities.length > 0} />
        </nav>
      </div>
    </main>
  );
}
