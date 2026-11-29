"use client";

/**
 * @file Secuencia en tres pasos con trazado orbital animado e integración de la tira `FaceMarquee`
 * de Avatar Studio para presentar la identidad visual de Comunidad Ad Astra UC3M.
 */

import { MotionConfig, motion } from "motion/react";
import Link from "next/link";
import AnimatedWordmark from "../../institutional/components/brand/AnimatedWordmark";
import TextSpanWrapper2 from "../../institutional/components/ui/TextSpanWrapper2";
import FaceMarquee from "../avatar/FaceMarquee";
import { secondaryButtonClass } from "../form-styles";
import { accentRibbonBaseClassName } from "../portal-ui";

const workflowSteps = [
  {
    step: "01",
    title: "Verifica tu correo UC3M",
    description:
      "Crea tu cuenta con @alumnos.uc3m.es o @uc3m.es, confirma el código de verificación y accede al portal.",
  },
  {
    step: "02",
    title: "Reserva turnos y guarda ofertas",
    description:
      "Apúntate a las franjas que mejor te encajen, revisa oportunidades de I+D o prácticas y añade tus marcadores.",
  },
  {
    step: "03",
    title: "Valida con tu QR y conecta",
    description:
      "Presenta tu tarjeta digital en el campus y comparte tu perfil técnico con empresas solo si activas la difusión.",
  },
];

/**
 * Muestra la secuencia de incorporación en 3 pasos junto a una trayectoria orbital que se traza
 * al entrar en pantalla, seguida del escaparate de identidad de Avatar Studio.
 * @returns Bloque compuesto con pasos orbitales y tira `FaceMarquee`.
 */
export function OrbitalSteps() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="grid min-w-0 gap-10">
        <section aria-labelledby="steps-heading" className="grid min-w-0 gap-5 rounded-lg border border-brand-line bg-brand-surface p-5 sm:p-7">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="grid gap-2">
              <span className={accentRibbonBaseClassName + " px-3.5 py-1 text-[0.72rem]"}>
                En tres pasos
              </span>
              <TextSpanWrapper2
                id="steps-heading"
                as="h2"
                animateOnViewport
                className="text-xl text-brand-ink sm:text-[1.6rem]"
              >
                Tres pasos para despegar en Comunidad
              </TextSpanWrapper2>
            </div>
            <svg
              viewBox="0 0 180 42"
              fill="none"
              className="hidden h-10 w-44 shrink-0 text-brand-primary/65 sm:block"
              aria-hidden="true"
              focusable="false"
            >
              <motion.path
                d="M6 28C48 6 124 6 172 24"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                initial={false}
                whileInView={{ pathLength: [0.25, 1] }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.85, ease: [0.19, 1, 0.22, 1] }}
              />
              <path d="M12 34C64 16 128 16 170 30" stroke="#8288e9" strokeDasharray="3 4" strokeWidth="1" />
              <circle cx="12" cy="26" r="3" fill="#4c52b3" />
              <circle cx="92" cy="12" r="3.5" fill="#ffdb5a" stroke="#2f3367" strokeWidth="1" />
              <circle cx="170" cy="24" r="3" fill="#4c52b3" />
            </svg>
          </div>

          <ol className="grid gap-4 md:grid-cols-3">
            {workflowSteps.map((item, index) => (
              <motion.li
                key={item.step}
                initial={false}
                whileInView={{ y: [12, 0] }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.38, delay: index * 0.06, ease: [0.19, 1, 0.22, 1] }}
                className="grid content-start gap-2.5 rounded-lg border border-brand-line bg-brand-panel/75 p-4 transition-all duration-200 hover:border-brand-primary hover:bg-brand-panel"
              >
                <div className="flex items-center justify-between border-b border-brand-line/60 pb-2">
                  <span className="font-display text-sm text-brand-primary">{item.step}</span>
                  <span aria-hidden="true" className="h-1.5 w-8 rounded-full bg-brand-accent" />
                </div>
                <h3 className="text-lg text-brand-ink">{item.title}</h3>
                <p className="text-[0.96rem] leading-relaxed text-brand-ink/90">{item.description}</p>
              </motion.li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="avatar-showcase-heading" className="grid min-w-0 gap-4 rounded-lg border border-brand-line bg-brand-panel/60 p-5 sm:p-7">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="grid min-w-0 gap-2">
              <span className="font-sans text-xs font-bold tracking-wide text-brand-primary uppercase">
                Identidad visual integrada
              </span>
              <TextSpanWrapper2
                id="avatar-showcase-heading"
                as="h2"
                animateOnViewport
                className="text-xl text-brand-ink sm:text-[1.6rem]"
              >
                Personaliza tu rostro en la comunidad
              </TextSpanWrapper2>
            </div>
            <Link href="/sign-up" className={secondaryButtonClass + " shrink-0"}>
              Crear mi perfil
            </Link>
          </div>
          <p className="max-w-[64ch] text-[1.02rem] leading-relaxed text-brand-ink/90">
            Sube una imagen privada desde tu perfil o diseña tu propio avatar ilustrado con Avatar Studio de{" "}
            <AnimatedWordmark inline ariaLabel="Ad Astra" className="mx-0.5 h-[0.76em] align-[-0.05em]" />{" "}
            para presentarte ante el equipo y las empresas colaboradoras.
          </p>
          <FaceMarquee />
        </section>
      </div>
    </MotionConfig>
  );
}
