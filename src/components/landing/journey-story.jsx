"use client";

/**
 * @file Relato con desplazamiento de la incorporación a Comunidad en tres pasos. En escritorio, una pantalla
 * ilustrativa queda fija mientras los pasos avanzan y cambia de estado con el paso activo; un raíl orbital se
 * rellena con el progreso del scroll. En móvil, cada paso lleva su propia pantalla en línea.
 *
 * Sin JavaScript se ven los tres pasos completos y la pantalla del primero. Con movimiento reducido el cambio
 * de pantalla es instantáneo y el raíl no se anima.
 */

import { Calendar03Icon, Mail01Icon, QrCode01Icon } from "@hugeicons/core-free-icons";
import { AnimatePresence, MotionConfig, motion, useInView, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import TextSpanWrapper2 from "../../institutional/components/ui/TextSpanWrapper2";
import { accentRibbonBaseClassName, PortalIcon } from "../portal-ui";
import { screens, screenTitles } from "./journey-screens";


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

/**
 * Marco de dispositivo con barra de título y la pantalla del paso indicado.
 * @param props.index Paso que se muestra.
 * @param props.animateChange Anima la entrada al cambiar de paso (no en el primer pintado).
 * @returns Marco ilustrativo `aria-hidden`.
 */
function DeviceFrame({ index, animateChange = true }) {
  const Screen = screens[index];
  return (
    <div aria-hidden="true" className="overflow-hidden rounded-lg border border-brand-ink bg-brand-ink p-1.5">
      <div className="flex items-center justify-between px-3 py-2 font-sans text-xs font-bold text-brand-soft">
        <span>Comunidad</span>
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={index}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18 }}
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
