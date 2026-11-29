"use client";

/**
 * @file Cuadrícula asimétrica de pilares y propuesta de valor de Comunidad Ad Astra UC3M.
 * Combina fotografía institucional real, el plano orbital conceptual etiquetado y animaciones
 * escalonadas no bloqueantes al entrar en pantalla respetando `prefers-reduced-motion`.
 */

import { MotionConfig, motion } from "motion/react";
import AnimatedWordmark from "../../institutional/components/brand/AnimatedWordmark";
import TextSpanWrapper2 from "../../institutional/components/ui/TextSpanWrapper2";
import { accentRibbonBaseClassName } from "../portal-ui";

const easeAstra = [0.19, 1, 0.22, 1];

/**
 * Devuelve propiedades de deslizamiento vertical suave en viewport sin ocultar el contenido con `opacity: 0`.
 * `<MotionConfig reducedMotion="user">` desactiva automáticamente el desplazamiento si el usuario lo prefiere.
 * @param delay Retardo escalonado en segundos para cada tarjeta.
 * @returns Propiedades compatibles con `motion.article`.
 */
function cardMotionProps(delay) {
  return {
    initial: false,
    whileInView: { y: [14, 0], scale: [0.988, 1] },
    viewport: { once: true, amount: 0.15 },
    transition: { duration: 0.42, delay, ease: easeAstra },
  };
}

/**
 * Renderiza la cuadrícula bento de 4 bloques que explica el modelo gestionado de Ad Astra UC3M,
 * las divisiones técnicas, las convocatorias filtradas y la privacidad universitaria.
 * @returns Sección `<section>` de pilares y valor diferencial.
 */
export function CommunityPillars() {
  return (
    <MotionConfig reducedMotion="user">
      <section aria-labelledby="pillars-heading" className="grid min-w-0 gap-5">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-brand-line pb-4">
          <div className="grid gap-2">
            <span className={accentRibbonBaseClassName + " px-3.5 py-1 text-[0.72rem]"}>
              Modelo gestionado
            </span>
            <TextSpanWrapper2
              id="pillars-heading"
              as="h2"
              animateOnViewport
              className="text-xl text-brand-ink sm:text-[1.65rem]"
            >
              Un puente directo entre tu campus y el sector
            </TextSpanWrapper2>
          </div>
          <p className="max-w-[44ch] text-base text-brand-ink/85">
            Comunidad no es un tablón anónimo ni una red social generalista: es el espacio oficial coordinado por{" "}
            <AnimatedWordmark inline ariaLabel="Ad Astra" className="mx-0.5 h-[0.76em] align-[-0.05em]" />{" "}
            para activar talento universitario.
          </p>
        </div>

        <div className="grid gap-4 lg:grid-cols-12">
          <motion.article
            {...cardMotionProps(0)}
            className="group grid overflow-hidden rounded-lg border border-brand-ink bg-brand-ink text-brand-surface transition-shadow duration-200 hover:shadow-md lg:col-span-7"
          >
            <div className="relative aspect-[16/9] overflow-hidden bg-brand-ink">
              <img
                src="/brand/events-presentacion.webp"
                alt="Presentación de Ad Astra UC3M ante estudiantes en un auditorio universitario"
                loading="lazy"
                className="size-full object-cover transition-transform duration-500 ease-astra motion-safe:group-hover:scale-[1.03]"
              />
              <span className="absolute top-3 left-3 rounded-sm bg-brand-accent px-2.5 py-1 font-display text-[0.68rem] text-brand-ink uppercase">
                Encuentros y talleres reales
              </span>
            </div>
            <div className="grid gap-2 p-5 sm:p-6">
              <h3 className="text-xl text-brand-surface">Actividades presenciales organizadas por responsables</h3>
              <p className="text-[1rem] leading-relaxed text-brand-soft">
                Ponencias técnicas, sesiones prácticas de integración y visitas coordinadas por el equipo de la
                asociación, con control de aforo por turno y trazabilidad clara de asistencia.
              </p>
            </div>
          </motion.article>

          <motion.article
            {...cardMotionProps(0.06)}
            className="group astra-blueprint-grid flex flex-col justify-between overflow-hidden rounded-lg border border-brand-line bg-brand-panel transition-all duration-200 hover:border-brand-primary hover:shadow-sm lg:col-span-5"
          >
            <div className="relative aspect-[16/9.8] overflow-hidden bg-brand-ink">
              <img
                src="/brand/community-orbital-blueprint.webp"
                alt="Esquema conceptual orbital con satélite CubeSat, cofia de cohete y credencial"
                loading="lazy"
                className="size-full object-cover transition-transform duration-500 ease-astra motion-safe:group-hover:scale-[1.03]"
              />
              <span className="absolute top-3 right-3 rounded-sm border border-brand-soft/60 bg-brand-ink/90 px-2.5 py-0.5 font-sans text-[0.7rem] font-bold tracking-wider text-brand-accent uppercase">
                VISUAL CONCEPTUAL
              </span>
            </div>
            <div className="grid gap-2 p-5 sm:p-6">
              <h3 className="text-xl text-brand-ink">Cerca de nuestras misiones y equipos técnicos</h3>
              <p className="text-[0.98rem] leading-relaxed text-brand-ink/90">
                Descubre de primera mano cómo trabajan las divisiones de{" "}
                <AnimatedWordmark inline ariaLabel="Ad Astra" className="mx-0.5 h-[0.76em] align-[-0.05em]" />{" "}
                — desde el satélite SIGMA hasta lanzadores y propulsión — en charlas y sesiones abiertas a estudiantes UC3M.
              </p>
            </div>
          </motion.article>

          <motion.article
            {...cardMotionProps(0.1)}
            className="grid content-between gap-4 rounded-lg border border-brand-line bg-brand-surface p-5 transition-all duration-200 hover:border-brand-primary hover:shadow-sm sm:p-6 lg:col-span-5"
          >
            <div className="grid gap-2.5">
              <span className={accentRibbonBaseClassName + " px-3 py-0.5 text-[0.68rem]"}>
                Oportunidades curadas
              </span>
              <h3 className="text-xl text-brand-ink">Prácticas, becas y líneas de I+D en un catálogo limpio</h3>
              <p className="text-[0.98rem] leading-relaxed text-brand-ink/90">
                Reunimos oportunidades de entidades colaboradoras y grupos de investigación en formato claro, para
                que puedas filtrar por área, guardar marcadores y preparar tu candidatura con tiempo.
              </p>
            </div>
            <ul className="grid gap-2 border-t border-brand-line/70 pt-3 font-sans text-xs font-semibold text-brand-primary">
              <li>
                • Convocatorias verificadas por coordinación de{" "}
                <AnimatedWordmark inline ariaLabel="Ad Astra" className="mx-0.5 h-[0.82em] align-[-0.06em]" />
              </li>
              <li>• Marcadores personales sincronizados en tu cuenta</li>
            </ul>
          </motion.article>

          <motion.article
            {...cardMotionProps(0.14)}
            className="group grid overflow-hidden rounded-lg border border-brand-line bg-brand-soft/30 transition-all duration-200 hover:border-brand-primary hover:shadow-sm sm:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:col-span-7"
          >
            <div className="grid content-center gap-2.5 p-5 sm:p-6">
              <span className="font-sans text-xs font-bold tracking-wide text-brand-primary uppercase">
                Identidad y privacidad UC3M
              </span>
              <h3 className="text-xl text-brand-ink">Acceso universitario y cesión voluntaria de perfil</h3>
              <p className="text-[0.98rem] leading-relaxed text-brand-ink/90">
                Entras únicamente con correo institucional UC3M verificado. Tu foto de perfil vive en almacenamiento
                privado y tú decides si autorizas compartir tus datos con entidades colaboradoras.
              </p>
            </div>
            <div className="relative min-h-48 overflow-hidden bg-brand-ink sm:min-h-full">
              <img
                src="/brand/team-sunset.webp"
                alt="Equipo de Ad Astra UC3M junto a la rampa de lanzamiento al atardecer"
                loading="lazy"
                className="size-full object-cover transition-transform duration-500 ease-astra motion-safe:group-hover:scale-[1.03]"
              />
            </div>
          </motion.article>
        </div>
      </section>
    </MotionConfig>
  );
}
