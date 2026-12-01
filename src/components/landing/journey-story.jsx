"use client";

/**
 * @file Relato con desplazamiento de la incorporación a Comunidad en tres pasos. En escritorio, una pantalla
 * ilustrativa queda fija mientras los pasos avanzan y cambia de estado con el paso activo; un raíl orbital se
 * rellena con el progreso del scroll. En móvil, cada paso lleva su propia pantalla en línea.
 *
 * Sin JavaScript se ven los tres pasos completos y la pantalla del primero. Con movimiento reducido el cambio
 * de pantalla es instantáneo y el raíl no se anima.
 */

import { CheckmarkCircle02Icon, Mail01Icon, QrCode01Icon, Calendar03Icon } from "@hugeicons/core-free-icons";
import { AnimatePresence, MotionConfig, motion, useInView, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import TextSpanWrapper2 from "../../institutional/components/ui/TextSpanWrapper2";
import { accentRibbonBaseClassName, PortalIcon } from "../portal-ui";

const easeAstra = [0.19, 1, 0.22, 1];

const workflowSteps = [
  {
    step: "01",
    title: "Verifica tu correo UC3M",
    description:
      "Crea tu cuenta con @alumnos.uc3m.es o @uc3m.es, confirma el código de verificación y accede al portal.",
    icon: Mail01Icon,
  },
  {
    step: "02",
    title: "Reserva turnos y guarda ofertas",
    description:
      "Apúntate a las franjas que mejor te encajen, revisa oportunidades de I+D o prácticas y añade tus marcadores.",
    icon: Calendar03Icon,
  },
  {
    step: "03",
    title: "Valida con tu QR y conecta",
    description:
      "Presenta tu tarjeta digital en el campus y comparte tu perfil técnico con empresas solo si activas la difusión.",
    icon: QrCode01Icon,
  },
];

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  shown: (index) => ({ opacity: 1, y: 0, transition: { delay: 0.08 + index * 0.09, duration: 0.5, ease: easeAstra } }),
};

/**
 * Elemento interno de una pantalla que entra escalonado al cambiar de paso.
 * @param props.index Posición en la secuencia de entrada.
 * @param props.className Clases del bloque.
 * @param props.children Contenido.
 * @returns `motion.div` con variantes compartidas.
 */
function Beat({ index, className = "", children }) {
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
              variants={{ hidden: { scale: 0.6, opacity: 0 }, shown: { scale: 1, opacity: 1, transition: { delay: 0.25 + index * 0.06, type: "spring", stiffness: 420, damping: 22 } } }}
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
            variants={{ hidden: { scaleX: 0 }, shown: { scaleX: 1, transition: { delay: 0.35, duration: 0.9, ease: easeAstra } } }}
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
        <span className="absolute inset-x-3 top-1/2 h-0.5 -translate-y-1/2 bg-brand-primary/40 motion-safe:animate-[astra-qr-scan_2.6s_ease-in-out_infinite] motion-reduce:hidden" />
      </Beat>
      <Beat index={2} className="inline-flex items-center gap-1.5 rounded-full bg-brand-accent px-3 py-1 font-sans text-xs font-bold text-brand-ink">
        <PortalIcon icon={CheckmarkCircle02Icon} size={14} />
        Asistencia validada
      </Beat>
    </div>
  );
}

const screens = [VerifyScreen, ReserveScreen, ScanScreen];
const screenTitles = ["Alta en Comunidad", "Mis turnos", "Tarjeta QR"];

/**
 * Marco de dispositivo con barra de título y la pantalla del paso indicado.
 * @param props.index Paso que se muestra.
 * @param props.animateChange Anima la entrada al cambiar de paso (no en el primer pintado).
 * @returns Marco ilustrativo `aria-hidden`.
 */
function DeviceFrame({ index, animateChange = true }) {
  const Screen = screens[index];
  return (
    <div aria-hidden="true" className="overflow-hidden rounded-xl border border-brand-ink bg-brand-ink p-1.5 shadow-[0_30px_60px_-30px_rgb(47_51_103/0.7)]">
      <div className="flex items-center justify-between px-3 py-2 font-sans text-[0.7rem] font-bold tracking-wide text-brand-soft uppercase">
        <span className="flex gap-1.5">
          <span className="size-2 rounded-full bg-brand-accent" />
          <span className="size-2 rounded-full bg-brand-secondary" />
          <span className="size-2 rounded-full bg-brand-soft/60" />
        </span>
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={index}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25 }}
          >
            {screenTitles[index]}
          </motion.span>
        </AnimatePresence>
      </div>
      <div className="astra-blueprint-grid min-h-[17rem] rounded-lg bg-brand-panel p-4 sm:p-5">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={index}
            initial={animateChange ? "hidden" : false}
            animate="shown"
            exit={{ opacity: 0, y: -10, transition: { duration: 0.18 } }}
          >
            <Screen />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

/**
 * Paso del relato. Informa al padre cuando ocupa el centro de la ventana.
 * @param props.item Datos del paso.
 * @param props.index Posición.
 * @param props.active Indica si es el paso activo.
 * @param props.onActive Callback con el índice al entrar en el centro.
 * @returns Elemento `<li>` del paso con su pantalla móvil.
 */
function StoryStep({ item, index, active, onActive }) {
  const ref = useRef(null);
  const inView = useInView(ref, { margin: "-45% 0px -45% 0px" });

  useEffect(() => {
    if (inView) onActive(index);
  }, [inView, index, onActive]);

  return (
    <li
      ref={ref}
      className={
        "relative grid min-w-0 content-center gap-3 rounded-lg border p-5 transition-[border-color,background-color,box-shadow] duration-500 ease-astra sm:p-6 lg:min-h-[42vh] lg:border-transparent lg:bg-transparent lg:p-0 lg:ps-12 " +
        (active ? "border-brand-primary bg-brand-surface" : "border-brand-line bg-brand-panel/60")
      }
    >
      <span
        aria-hidden="true"
        className={
          "absolute top-1/2 left-0 hidden size-[1.65rem] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 transition-colors duration-500 lg:grid " +
          (active ? "border-brand-primary bg-brand-accent" : "border-brand-line bg-brand-surface")
        }
      >
        <span className={"size-1.5 rounded-full transition-colors duration-500 " + (active ? "bg-brand-ink" : "bg-brand-line")} />
      </span>
      <div className="flex items-center gap-3">
        <span className={"font-display text-3xl transition-colors duration-500 lg:text-5xl " + (active ? "text-brand-primary" : "text-brand-line")}>
          {item.step}
        </span>
        <span className={"grid size-10 place-items-center rounded-md transition-colors duration-500 " + (active ? "bg-brand-accent text-brand-ink" : "bg-brand-panel text-brand-primary")}>
          <PortalIcon icon={item.icon} size={20} />
        </span>
      </div>
      <h3 className="text-xl text-brand-ink lg:text-2xl">{item.title}</h3>
      <p className="max-w-[46ch] text-[1.02rem] leading-relaxed text-brand-ink/90">{item.description}</p>
      <div className="pt-2 lg:hidden">
        <DeviceFrame index={index} animateChange={false} />
      </div>
    </li>
  );
}

/**
 * Relato de incorporación con pantalla fija en escritorio y raíl de progreso orbital.
 * @returns Sección `<section>` con encabezado, pasos y pantalla ilustrativa.
 */
export function JourneyStory() {
  const [activeIndex, setActiveIndex] = useState(0);
  const listRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 60%", "end 50%"] });
  const railSpring = useSpring(scrollYProgress, { stiffness: 140, damping: 26, restDelta: 0.001 });
  // Mismo estilo en servidor y cliente; con movimiento reducido el raíl queda completo y quieto.
  const reducedRef = useRef(false);
  useEffect(() => {
    reducedRef.current = Boolean(prefersReducedMotion);
  }, [prefersReducedMotion]);
  const railScale = useTransform(railSpring, (value) => (reducedRef.current ? 1 : value));

  return (
    <MotionConfig reducedMotion="user">
      <section aria-labelledby="steps-heading" className="grid min-w-0 gap-8">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-brand-line pb-4">
          <div className="grid gap-2">
            <span className={accentRibbonBaseClassName + " px-3.5 py-1 text-[0.72rem]"}>En tres pasos</span>
            <TextSpanWrapper2 id="steps-heading" as="h2" animateOnViewport className="text-xl text-brand-ink sm:text-[1.65rem]">
              Tres pasos para despegar en Comunidad
            </TextSpanWrapper2>
          </div>
          <p className="max-w-[40ch] text-base text-brand-ink/85">
            Del correo universitario a la puerta del encuentro, sin listas en papel.
          </p>
        </div>

        <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-14">
          <div ref={listRef} className="relative min-w-0">
            <span aria-hidden="true" className="absolute inset-y-[12%] left-0 hidden w-px bg-brand-line lg:block" />
            <motion.span
              aria-hidden="true"
              style={{ scaleY: railScale }}
              className="absolute inset-y-[12%] left-0 hidden w-[3px] origin-top -translate-x-px rounded-full bg-brand-primary lg:block"
            />
            <ol className="grid grid-cols-[minmax(0,1fr)] gap-4 lg:gap-0">
              {workflowSteps.map((item, index) => (
                <StoryStep key={item.step} item={item} index={index} active={activeIndex === index} onActive={setActiveIndex} />
              ))}
            </ol>
          </div>
          <div className="hidden lg:block">
            <div className="sticky top-[calc(50vh-11rem)]">
              <DeviceFrame index={activeIndex} />
              <p className="mt-3 font-sans text-xs text-brand-ink/70">Pantallas ilustrativas del portal.</p>
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
