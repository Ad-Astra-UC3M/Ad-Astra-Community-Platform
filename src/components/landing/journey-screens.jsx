"use client";

/**
 * @file Pantallas ilustrativas del relato de incorporación (`JourneyStory`): alta con correo UC3M, reserva de
 * turno y lectura del pase QR. Cada elemento entra escalonado al cambiar de paso mediante las variantes `hidden`
 * y `shown` que gobierna el marco; el primer pintado y el movimiento reducido las muestran ya en su sitio.
 */

import { CheckmarkCircle02Icon, QrCode01Icon } from "@hugeicons/core-free-icons";
import { motion } from "motion/react";
import { PortalIcon } from "../portal-ui";

export const easeAstra = [0.19, 1, 0.22, 1];

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  shown: (index) => ({ opacity: 1, y: 0, transition: { delay: 0.06 + index * 0.06, duration: 0.3, ease: easeAstra } }),
};

/**
 * Elemento interno de una pantalla que entra escalonado al cambiar de paso.
 * @param props.index Posición en la secuencia de entrada.
 * @param props.className Clases del bloque.
 * @param props.children Contenido.
 * @returns `motion.div` con variantes compartidas.
 */
export function Beat({ index, className = "", children }) {
  return (
    <motion.div custom={index} variants={itemVariants} className={className}>
      {children}
    </motion.div>
  );
}

/** Pantalla ilustrativa del alta: correo institucional y código de seis dígitos. */
function VerifyScreen() {
  return (
    <div className="grid gap-3">
      <Beat index={0} className="grid gap-1">
        <span className="font-sans text-xs font-bold text-brand-primary">Correo institucional</span>
        <span className="rounded-[4px] border border-brand-control bg-brand-surface px-3 py-2 text-[0.95rem] text-brand-ink/80 [overflow-wrap:anywhere]">
          tu.nombre@alumnos.uc3m.es
        </span>
      </Beat>
      <Beat index={1} className="grid gap-1.5">
        <span className="font-sans text-xs font-bold text-brand-primary">Código de verificación</span>
        <span className="grid grid-cols-6 gap-1.5">
          {Array.from({ length: 6 }, (_, index) => (
            <motion.span
              key={index}
              variants={{ hidden: { y: 6, opacity: 0 }, shown: { y: 0, opacity: 1, transition: { delay: 0.2 + index * 0.05, duration: 0.25, ease: easeAstra } } }}
              className="grid aspect-square place-items-center rounded-[4px] border border-brand-primary bg-brand-panel font-display text-sm text-brand-primary"
            >
              •
            </motion.span>
          ))}
        </span>
      </Beat>
      <Beat index={4} className="inline-flex w-fit items-center gap-1.5 rounded-full bg-brand-accent px-3 py-1 font-sans text-xs font-bold text-brand-ink">
        <PortalIcon icon={CheckmarkCircle02Icon} size={14} />
        Cuenta verificada
      </Beat>
    </div>
  );
}

/** Pantalla ilustrativa de reserva: dos franjas y una plaza confirmada, sin cifras inventadas. */
function ReserveScreen() {
  return (
    <div className="grid gap-2.5">
      {["Turno de mañana", "Turno de tarde"].map((label, index) => (
        <Beat
          key={label}
          index={index}
          className={
            "flex items-center justify-between gap-3 rounded-md border p-3 " +
            (index === 0 ? "border-brand-primary bg-brand-surface ring-2 ring-brand-primary/15" : "border-brand-line bg-brand-surface/70")
          }
        >
          <span className="grid gap-0.5">
            <strong className="text-[0.98rem] text-brand-ink">{label}</strong>
            <span className="font-sans text-xs text-brand-ink/70">Aforo limitado por turno</span>
          </span>
          <span
            className={
              "shrink-0 rounded-full px-2.5 py-0.5 font-sans text-xs font-bold " +
              (index === 0 ? "bg-brand-accent text-brand-ink" : "bg-brand-panel text-brand-primary")
            }
          >
            {index === 0 ? "Reservado" : "Disponible"}
          </span>
        </Beat>
      ))}
      <Beat index={2} className="grid gap-1.5 pt-1">
        <span className="font-sans text-xs font-bold text-brand-ink">Ocupación del turno</span>
        <span className="h-2 overflow-hidden rounded-full bg-brand-panel">
          <motion.span
            className="block h-full w-2/3 origin-left rounded-full bg-brand-primary"
            variants={{ hidden: { scaleX: 0 }, shown: { scaleX: 1, transition: { delay: 0.2, duration: 0.5, ease: easeAstra } } }}
          />
        </span>
      </Beat>
    </div>
  );
}

/** Pantalla ilustrativa del pase QR con lectura validada. */
function ScanScreen() {
  return (
    <div className="grid justify-items-center gap-3">
      <Beat index={0} className="relative grid place-items-center rounded-lg border-2 border-brand-ink bg-brand-surface p-4">
        <span aria-hidden="true" className="absolute top-1.5 left-1.5 size-3 border-t-[3px] border-s-[3px] border-brand-accent" />
        <span aria-hidden="true" className="absolute top-1.5 right-1.5 size-3 border-t-[3px] border-e-[3px] border-brand-accent" />
        <span aria-hidden="true" className="absolute bottom-1.5 left-1.5 size-3 border-b-[3px] border-s-[3px] border-brand-accent" />
        <span aria-hidden="true" className="absolute right-1.5 bottom-1.5 size-3 border-e-[3px] border-b-[3px] border-brand-accent" />
        <PortalIcon icon={QrCode01Icon} size={92} className="text-brand-ink" />
        <span className="absolute inset-x-3 top-1/2 h-0.5 -translate-y-1/2 bg-brand-primary/40 motion-safe:animate-[astra-qr-scan_1.6s_ease-in-out_1_both] motion-reduce:hidden" />
      </Beat>
      <Beat index={2} className="inline-flex items-center gap-1.5 rounded-full bg-brand-accent px-3 py-1 font-sans text-xs font-bold text-brand-ink">
        <PortalIcon icon={CheckmarkCircle02Icon} size={14} />
        Asistencia validada
      </Beat>
    </div>
  );
}

export const screens = [VerifyScreen, ReserveScreen, ScanScreen];
export const screenTitles = ["Alta en Comunidad", "Mis turnos", "Tarjeta QR"];
