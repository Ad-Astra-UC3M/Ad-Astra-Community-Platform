"use client";

/**
 * @file Escaparate de identidad de la portada: tira `FaceMarquee` de Avatar Studio con acceso al alta.
 * Los pasos de incorporación viven en `journey-story.jsx`.
 */

import Link from "next/link";
import AnimatedWordmark from "../../institutional/components/brand/AnimatedWordmark";
import TextSpanWrapper2 from "../../institutional/components/ui/TextSpanWrapper2";
import FaceMarquee from "../avatar/FaceMarquee";
import { secondaryButtonClass } from "../form-styles";
import { sectionEyebrowClassName } from "../portal-ui";

/**
 * Presenta la personalización del perfil con la tira animada de avatares (se pausa fuera de pantalla, con foco
 * o con su botón, y se detiene con movimiento reducido).
 * @returns Sección `<section>` con encabezado, texto, acción y `FaceMarquee`.
 */
export function AvatarShowcase() {
  return (
    <section aria-labelledby="avatar-showcase-heading" className="grid min-w-0 gap-4 rounded-lg border border-brand-line bg-brand-panel/60 p-5 sm:p-7">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="grid min-w-0 gap-2">
          <span className={sectionEyebrowClassName}>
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
        <Link
          href="/sign-up"
          className={secondaryButtonClass + " shrink-0 motion-safe:hover:-translate-y-0.5"}
        >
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
  );
}
