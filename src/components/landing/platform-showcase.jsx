"use client";

/**
 * @file Recorrido interactivo en pestañas para la portada pública de Comunidad Ad Astra UC3M.
 * Permite explorar sin sesión activa la mecánica real del portal: reserva de turnos, tarjeta
 * digital con QR verificado, oportunidades curadas de I+D/prácticas y perfil voluntario de talento.
 */

import { AnimateIcon } from "@animate-ui/react/icons";
import { Bookmark01Icon, Calendar03Icon, CheckmarkCircle02Icon, Location01Icon, Shield01Icon } from "@hugeicons/core-free-icons";
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import AnimatedWordmark from "../../institutional/components/brand/AnimatedWordmark";
import TextSpanWrapper2 from "../../institutional/components/ui/TextSpanWrapper2";
import { Calendar } from "../animate-ui/icons/hugeicons/calendar";
import { QrCode } from "../animate-ui/icons/hugeicons/qr-code";
import { Rocket01 } from "../animate-ui/icons/hugeicons/rocket-01";
import { User } from "../animate-ui/icons/hugeicons/user";
import { PortalIcon, quietTagClassName, sectionEyebrowClassName } from "../portal-ui";
import { useCardTilt } from "./use-card-tilt";

const showcaseTabs = [
  {
    id: "workshops",
    label: "Talleres y turnos",
    shortSummary: "Inscripción por franja horaria",
    Icon: Calendar,
    path: "/activities",
  },
  {
    id: "qr-pass",
    label: "Tarjeta QR digital",
    shortSummary: "Acreditación rápida en puerta",
    Icon: QrCode,
    path: "/qr-card",
  },
  {
    id: "opportunities",
    label: "Prácticas e I+D",
    shortSummary: "Convocatorias seleccionadas",
    Icon: Rocket01,
    path: "/opportunities",
  },
  {
    id: "profile",
    label: "Perfil y talento",
    shortSummary: "Difusión bajo consentimiento",
    Icon: User,
    path: "/profile",
  },
];

const sampleShifts = [
  {
    id: "cubesat-morning",
    title: "Integración CubeSat · Turno mañana",
    slot: "10:00 – 12:00 · Sala por confirmar",
    reserved: 18,
    capacity: 24,
  },
  {
    id: "avionics-afternoon",
    title: "Aviónica y telemetría · Turno tarde",
    slot: "16:30 – 18:30 · Sala por confirmar",
    reserved: 9,
    capacity: 20,
  },
];

const sampleOpportunities = [
  {
    id: "propulsion-lab",
    kind: "Investigación · Ejemplo",
    title: "Línea de investigación en propulsión",
    entity: "Grupo de investigación universitario",
    detail: "Colaboración en instrumentación de banco de ensayos y tratamiento de datos experimentales.",
  },
  {
    id: "partner-internship",
    kind: "Prácticas · Colaboración externa",
    title: "Sistemas de guiado, navegación y control",
    entity: "Entidad colaboradora del sector aeroespacial",
    detail: (
      <>
        Convocatoria canalizada por el equipo de{" "}
        <AnimatedWordmark inline ariaLabel="Ad Astra" className="mx-0.5 h-[0.76em] align-[-0.05em]" />{" "}
        para estudiantes con interés en GNC y simulación.
      </>
    ),
  },
];

const profileSkills = ["GNC y simulación", "Aviónica embebida", "Estructuras CAD", "Telemetría Python"];

/**
 * Vista interactiva ilustrativa de reserva de turnos con barra de ocupación animada.
 * @returns Panel de selección y confirmación instantánea entre turnos disponibles.
 */
function WorkshopsPreview() {
  const [selectedShiftId, setSelectedShiftId] = useState(sampleShifts[0].id);
  const selectedShift = sampleShifts.find((shift) => shift.id === selectedShiftId) ?? sampleShifts[0];
  const fillPercent = Math.round((selectedShift.reserved / selectedShift.capacity) * 100);

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-center">
      <div className="grid gap-3">
        <p className="font-serif text-sm font-bold text-brand-primary uppercase">
          Organización por aforo real
        </p>
        <h3 className="text-2xl text-brand-ink">Elige tu franja horaria y cambia si te surge clase</h3>
        <p className="text-[1.02rem] leading-relaxed text-brand-ink/90">
          Publicamos sesiones prácticas, visitas técnicas y charlas con aforo definido por turno para evitar
          solapes en laboratorio y confirmar tu plaza al instante.
        </p>
        <div className="grid gap-2.5 pt-1" role="group" aria-label="Turnos ilustrativos de taller">
          {sampleShifts.map((shift) => {
            const active = shift.id === selectedShift.id;
            return (
              <button
                key={shift.id}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedShiftId(shift.id)}
                className={
                  "flex w-full cursor-pointer flex-col items-start justify-between gap-3 rounded-lg border p-3.5 text-left transition-colors duration-200 ease-astra sm:flex-row " +
                  (active
                    ? "border-brand-primary bg-brand-surface shadow-xs ring-2 ring-brand-primary/20"
                    : "border-brand-line bg-brand-surface/75 hover:border-brand-primary hover:bg-brand-surface")
                }
              >
                <span className="grid gap-0.5">
                  <strong className="text-base text-brand-ink">{shift.title}</strong>
                  <span className="inline-flex items-center gap-1.5 text-sm text-brand-ink/80">
                    <PortalIcon icon={Location01Icon} size={15} className="text-brand-primary" />
                    {shift.slot}
                  </span>
                </span>
                <span
                  className={
                    "shrink-0 rounded-full px-2.5 py-0.5 font-sans text-xs font-bold " +
                    (active ? "bg-brand-accent text-brand-ink" : "bg-brand-panel text-brand-primary")
                  }
                >
                  {active ? "Seleccionado" : `${shift.capacity - shift.reserved} plazas`}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid gap-4 rounded-lg border border-brand-line bg-brand-surface p-5 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-brand-line/70 pb-3">
          <span className={"inline-flex items-center gap-2 " + sectionEyebrowClassName}>
            <PortalIcon icon={Calendar03Icon} size={15} />
            Estado ilustrativo de plaza
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-soft/45 px-2.5 py-0.5 font-sans text-xs font-bold text-brand-ink">
            <PortalIcon icon={CheckmarkCircle02Icon} size={14} className="text-brand-primary" />
            Reserva confirmada
          </span>
        </div>
        <div className="grid gap-1">
          <p className="font-serif text-lg font-bold text-brand-ink">{selectedShift.title}</p>
          <p className="text-sm text-brand-ink/80">{selectedShift.slot}</p>
        </div>
        <div className="grid gap-1.5">
          <div className="flex items-center justify-between font-sans text-xs font-bold text-brand-ink">
            <span>Ocupación del turno</span>
            <span>
              {selectedShift.reserved}/{selectedShift.capacity} plazas ({fillPercent}%)
            </span>
          </div>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-brand-panel">
            <motion.div
              className="h-full rounded-full bg-brand-primary"
              initial={false}
              animate={{ scaleX: fillPercent / 100 }}
              style={{ transformOrigin: "left" }}
              transition={{ duration: 0.35, ease: [0.19, 1, 0.22, 1] }}
            />
          </div>
        </div>
        <p className="rounded-sm border-s-4 border-brand-accent bg-brand-panel px-3 py-2 text-sm text-brand-ink">
          Tu código QR personal queda vinculado automáticamente a esta franja para el control en puerta.
        </p>
      </div>
    </div>
  );
}

/**
 * Vista previa de la tarjeta QR personal con lectura en puerta simulada. La credencial se inclina como mucho 6° con
 * el ratón encima o, en móvil, con el giroscopio (`useCardTilt`); sin sombra ni brillo y plana con movimiento reducido.
 * @returns Bloque explicativo junto a la credencial QR de ejemplo.
 */
function QrPassPreview() {
  const prefersReducedMotion = useReducedMotion();
  const [validated, setValidated] = useState(false);
  const tilt = useCardTilt();

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center">
      <div className="grid gap-3">
        <p className="font-serif text-sm font-bold text-brand-primary">
          Tu pase personal
        </p>
        <h3 className="text-2xl text-brand-ink">Una sola tarjeta para todas tus actividades</h3>
        <p className="text-[1.02rem] leading-relaxed text-brand-ink/90">
          Tu tarjeta te acompaña a cada actividad. Al llegar al aula o laboratorio, enseña el QR al equipo de
          asistencia. Puedes guardarla, imprimirla o renovarla desde tu cuenta.
        </p>
        <div className="flex flex-wrap items-center gap-3 pt-1">
          <button
            type="button"
            onClick={() => setValidated((prev) => !prev)}
            className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-[4px] border border-brand-primary bg-brand-primary px-4 py-2 font-display text-[0.76rem] text-brand-surface uppercase transition-colors hover:border-brand-ink hover:bg-brand-ink"
          >
            {validated ? "Restablecer simulación" : "Simular lectura en puerta"}
          </button>
        </div>
      </div>

      <div className="grid justify-items-center gap-2">
        <motion.div
          ref={tilt.ref}
          {...tilt.handlers}
          style={tilt.style}
          data-card-tilt=""
          className="relative grid w-full max-w-sm overflow-hidden rounded-lg border-2 border-brand-ink bg-brand-ink p-5 text-brand-surface will-change-transform"
        >
          <div className="flex items-center justify-between gap-2 border-b border-brand-surface/20 pb-3">
            <span className="inline-flex items-center gap-1.5 font-display text-xs uppercase">
              <span>Comunidad</span>
              <AnimatedWordmark inline ariaLabel="Ad Astra" className="h-[0.95em] text-brand-surface" />
            </span>
            <span className="rounded-sm bg-brand-accent px-2.5 py-0.5 font-sans text-xs font-bold text-brand-ink">
              Personal
            </span>
          </div>
          <div className="grid justify-items-center gap-3 py-5">
            <div className="relative rounded-lg border border-brand-soft/60 bg-brand-surface p-4 text-brand-ink">
              <span aria-hidden="true" className="pointer-events-none absolute top-1.5 left-1.5 size-3.5 border-t-[3px] border-s-[3px] border-brand-accent" />
              <span aria-hidden="true" className="pointer-events-none absolute top-1.5 right-1.5 size-3.5 border-t-[3px] border-e-[3px] border-brand-accent" />
              <span aria-hidden="true" className="pointer-events-none absolute bottom-1.5 left-1.5 size-3.5 border-b-[3px] border-s-[3px] border-brand-accent" />
              <span aria-hidden="true" className="pointer-events-none absolute right-1.5 bottom-1.5 size-3.5 border-e-[3px] border-b-[3px] border-brand-accent" />
              <AnimateIcon animate={validated} completeOnStop>
                <QrCode size={88} aria-hidden="true" />
              </AnimateIcon>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-3 top-1/2 h-0.5 -translate-y-1/2 bg-brand-primary/35 motion-safe:animate-[astra-qr-scan_3.2s_ease-in-out_infinite] motion-reduce:hidden"
              />
            </div>
            <AnimatePresence mode="wait">
              {validated ? (
                <motion.p
                  key="validated"
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.22 }}
                  role="status"
                  className="inline-flex items-center gap-1.5 rounded-full bg-brand-accent px-3 py-1 font-sans text-xs font-bold text-brand-ink"
                >
                  <PortalIcon icon={CheckmarkCircle02Icon} size={15} />
                  Asistencia validada
                </motion.p>
              ) : (
                <motion.p
                  key="ready"
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.22 }}
                  className="font-sans text-xs text-brand-soft"
                >
                  Pase listo para escanear o imprimir
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
        {tilt.gyro === "needs-permission" && (
          <button
            type="button"
            onClick={tilt.requestGyro}
            className="inline-flex min-h-11 cursor-pointer items-center text-sm font-bold text-brand-primary underline underline-offset-4"
          >
            Inclinar la tarjeta con el móvil
          </button>
        )}
      </div>
    </div>
  );
}

/**
 * Vista interactiva de oportunidades curadas con botón animado de guardado en marcadores.
 * @returns Colección de convocatorias ilustrativas seleccionadas por el equipo coordinador.
 */
function OpportunitiesPreview() {
  const [savedIds, setSavedIds] = useState([sampleOpportunities[0].id]);

  /**
   * Alterna el estado de marcador sobre una oportunidad ilustrativa concreta.
   * @param id Identificador de la convocatoria en pantalla.
   */
  function toggleBookmark(id) {
    setSavedIds((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
  }

  return (
    <div className="grid gap-4">
      <div className="grid gap-1.5">
        <p className="font-serif text-sm font-bold text-brand-primary uppercase">
          Oportunidades filtradas sin ruido
        </p>
        <h3 className="text-2xl text-brand-ink">
          Prácticas, becas y líneas de I+D curadas desde{" "}
          <AnimatedWordmark inline ariaLabel="Ad Astra" className="ms-1 h-[0.76em] align-[-0.05em]" />
        </h3>
        <p className="max-w-[68ch] text-[1.02rem] leading-relaxed text-brand-ink/90">
          Nuestro equipo revisa y publica las convocatorias de empresas colaboradoras y grupos universitarios que
          encajan con estudiantes UC3M. Guarda tus favoritas para retomarlas con calma.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {sampleOpportunities.map((opportunity) => {
          const isSaved = savedIds.includes(opportunity.id);
          return (
            <article
              key={opportunity.id}
              className="flex flex-col justify-between gap-4 rounded-lg border border-brand-line bg-brand-surface p-4 shadow-xs"
            >
              <div className="grid gap-2">
                <span className={quietTagClassName}>
                  {opportunity.kind}
                </span>
                <h4 className="text-lg text-brand-ink">{opportunity.title}</h4>
                <p className="font-sans text-xs font-bold text-brand-primary">{opportunity.entity}</p>
                <p className="text-[0.96rem] leading-relaxed text-brand-ink/90">{opportunity.detail}</p>
              </div>
              <div className="flex items-center justify-between gap-2 border-t border-brand-line/60 pt-3">
                <span className="font-sans text-xs text-brand-ink/75">
                  {isSaved ? "Guardada en Mis marcadores" : "Disponible para guardar"}
                </span>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={() => toggleBookmark(opportunity.id)}
                  aria-pressed={isSaved}
                  className={
                    "inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-[4px] border px-3 py-1.5 font-sans text-xs font-bold transition-colors " +
                    (isSaved
                      ? "border-brand-primary bg-brand-primary text-brand-surface"
                      : "border-brand-primary bg-brand-surface text-brand-primary hover:bg-brand-panel")
                  }
                >
                  <PortalIcon icon={Bookmark01Icon} size={15} />
                  {isSaved ? "Guardada" : "Guardar"}
                </motion.button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

/**
 * Vista previa del perfil voluntario de talento con control separado de cesión a empresas colaboradoras.
 * @returns Panel explicativo y tarjeta de configuración de privacidad e intereses técnicos.
 */
function ProfilePreview() {
  const [shareEnabled, setShareEnabled] = useState(true);

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center">
      <div className="grid gap-3">
        <p className="font-serif text-sm font-bold text-brand-primary uppercase">
          Tu perfil, siempre bajo tu control
        </p>
        <h3 className="text-2xl text-brand-ink">Muestra tus intereses técnicos cuando tú decidas</h3>
        <p className="text-[1.02rem] leading-relaxed text-brand-ink/90">
          Completa tu titulación, áreas de interés y herramientas. El permiso para compartir tu perfil con
          empresas colaboradoras es independiente del alta y puedes activarlo o retirarlo en cualquier momento.
        </p>
      </div>

      <div className="grid gap-4 rounded-lg border border-brand-line bg-brand-surface p-5 shadow-xs">
        <div className="flex items-center gap-3.5 border-b border-brand-line/70 pb-3.5">
          <img
            src="/brand/avatar-studio/face-3.png"
            alt=""
            width="64"
            height="64"
            className="size-14 rounded-full border border-brand-line bg-brand-panel object-contain p-1"
          />
          <div className="grid gap-0.5">
            <strong className="text-lg text-brand-ink">Estudiante UC3M · Grado Aeroespacial</strong>
            <span className="font-sans text-xs font-semibold text-brand-primary">
              Foto almacenada en espacio privado de cuenta
            </span>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          {profileSkills.map((skill) => (
            <span
              key={skill}
              className="rounded-full border border-brand-line bg-brand-panel px-3 py-1 font-sans text-xs font-semibold text-brand-ink"
            >
              {skill}
            </span>
          ))}
        </div>
        <div className="flex items-center justify-between gap-3 rounded-md border border-brand-line/80 bg-brand-soft/20 p-3.5">
          <span className="grid gap-0.5">
            <span className="inline-flex items-center gap-1.5 font-sans text-xs font-bold text-brand-ink">
              <PortalIcon icon={Shield01Icon} size={15} className="text-brand-primary" />
              Autorización de difusión para empresas
            </span>
            <span className="font-sans text-xs text-brand-ink/80">
              {shareEnabled
                ? "Activa: el equipo puede ponerte en contacto con entidades afines."
                : "Desactivada: tu perfil permanece visible solo para la gestión interna."}
            </span>
          </span>
          <button
            type="button"
            role="switch"
            aria-checked={shareEnabled}
            aria-label="Autorización de difusión para empresas"
            onClick={() => setShareEnabled((value) => !value)}
            className={
              "relative inline-flex h-11 w-14 shrink-0 cursor-pointer items-center rounded-full border transition-colors " +
              (shareEnabled ? "border-brand-primary bg-brand-primary" : "border-brand-control bg-brand-panel")
            }
          >
            <span
              className={
                "inline-block size-7 rounded-full bg-brand-surface shadow-xs transition-transform duration-200 motion-reduce:transition-none " +
                (shareEnabled ? "translate-x-6" : "translate-x-1")
              }
            />
          </button>
        </div>
      </div>
    </div>
  );
}

/**
 * Renderiza el recorrido interactivo en 4 pestañas accesibles dentro de un marco estilo plano
 * aeroespacial con indicador animado compartido y transiciones suaves entre vistas.
 * @returns Sección `<section>` interactiva del recorrido de Comunidad.
 */
export function PlatformShowcase() {
  const prefersReducedMotion = useReducedMotion();
  const [activeTabId, setActiveTabId] = useState(showcaseTabs[0].id);
  const activeIndex = Math.max(0, showcaseTabs.findIndex((tab) => tab.id === activeTabId));
  const activeTab = showcaseTabs[activeIndex];

  /**
   * Gestiona la navegación por teclado (`ArrowLeft`, `ArrowRight`, `Home`, `End`) en el `tablist`.
   * @param event Evento de teclado sobre una pestaña.
   * @param index Índice de la pestaña enfocada.
   */
  function handleTabKeyDown(event, index) {
    let nextIndex = null;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % showcaseTabs.length;
    if (event.key === "ArrowLeft") nextIndex = (index - 1 + showcaseTabs.length) % showcaseTabs.length;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = showcaseTabs.length - 1;
    if (nextIndex === null) return;

    event.preventDefault();
    const nextTab = showcaseTabs[nextIndex];
    setActiveTabId(nextTab.id);
    const targetButton = document.getElementById(`showcase-tab-${nextTab.id}`);
    targetButton?.focus();
  }

  return (
    <MotionConfig reducedMotion="user">
      <section id="platform-tour" aria-labelledby="showcase-heading" className="grid min-w-0 scroll-mt-28 gap-5">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-brand-line pb-4">
        <div className="grid gap-2">
          <span className={sectionEyebrowClassName}>
            Recorrido interactivo
          </span>
          <TextSpanWrapper2
            id="showcase-heading"
            as="h2"
            animateOnViewport
            className="text-xl text-brand-ink sm:text-[1.65rem]"
          >
            Qué ocurre dentro de Comunidad
          </TextSpanWrapper2>
        </div>
        <p className="max-w-[44ch] text-base text-brand-ink/85">
          Explora cada módulo antes de crear tu cuenta universitaria y comprueba cómo coordinamos turnos,
          asistencia y oportunidades.
        </p>
      </div>

      <div className="astra-blueprint-grid overflow-hidden rounded-lg border border-brand-line bg-brand-panel p-3 sm:p-5 lg:p-6">
        <div
          role="tablist"
          aria-label="Módulos de Comunidad Ad Astra"
          className="grid grid-cols-2 gap-2 lg:grid-cols-4"
        >
          {showcaseTabs.map(({ id, label, shortSummary, Icon }, index) => {
            const active = id === activeTabId;
            return (
              <AnimateIcon key={id} animateOnHover animateOnTap completeOnStop asChild>
                <button
                  id={`showcase-tab-${id}`}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-controls={`showcase-panel-${id}`}
                  tabIndex={active ? 0 : -1}
                  onClick={() => setActiveTabId(id)}
                  onKeyDown={(event) => handleTabKeyDown(event, index)}
                  className={
                    "relative flex min-h-14 cursor-pointer items-center gap-3 overflow-hidden rounded-lg border px-3.5 py-2.5 text-left transition-colors " +
                    (active
                      ? "border-brand-ink text-brand-surface"
                      : "border-brand-line bg-brand-surface text-brand-ink hover:border-brand-primary")
                  }
                >
                  {active && (
                    <motion.span
                      layoutId="showcase-tab-pill"
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { duration: 0.28, ease: [0.19, 1, 0.22, 1] }
                      }
                      aria-hidden="true"
                      className="absolute inset-0 bg-brand-ink"
                    />
                  )}
                  <span
                    className={
                      "relative z-10 grid size-9 shrink-0 place-items-center rounded-md " +
                      (active ? "bg-brand-accent text-brand-ink" : "bg-brand-panel text-brand-primary")
                    }
                  >
                    <Icon size={19} aria-hidden="true" />
                  </span>
                  <span className="relative z-10 grid min-w-0 gap-0.5">
                    <span className="font-display text-[0.74rem] leading-tight uppercase">{label}</span>
                    <span className={"text-sm max-sm:hidden " + (active ? "text-brand-soft" : "text-brand-ink/75")}>
                      {shortSummary}
                    </span>
                  </span>
                </button>
              </AnimateIcon>
            );
          })}
        </div>

        <div className="mt-4 overflow-hidden rounded-lg border border-brand-line bg-brand-surface">
          {/* Cabecera del panel: nombra la ruta real del portal que ilustra cada vista. */}
          <div className="flex min-w-0 flex-wrap items-center justify-between gap-x-3 gap-y-1 border-b border-brand-line/70 px-3 py-2 font-sans text-xs sm:px-4">
            <span className="min-w-0 truncate text-brand-ink/75">
              Comunidad <span className="text-brand-primary">{activeTab.path}</span>
            </span>
            <span className="text-brand-ink/75">Vista ilustrativa · no realiza reservas</span>
          </div>
          <div className="p-4 sm:p-6">
          <AnimatePresence initial={false} mode="wait">
            <motion.div
              key={activeTabId}
              id={`showcase-panel-${activeTabId}`}
              role="tabpanel"
              aria-labelledby={`showcase-tab-${activeTabId}`}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.19, 1, 0.22, 1] }}
            >
              {activeTabId === "workshops" && <WorkshopsPreview />}
              {activeTabId === "qr-pass" && <QrPassPreview />}
              {activeTabId === "opportunities" && <OpportunitiesPreview />}
              {activeTabId === "profile" && <ProfilePreview />}
            </motion.div>
          </AnimatePresence>
          </div>
        </div>
        <div className="mt-4 flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <span aria-live="polite" className="shrink-0 font-sans text-xs font-semibold tabular-nums text-brand-ink">
              {String(activeIndex + 1).padStart(2, "0")} <span className="text-brand-primary">/ {String(showcaseTabs.length).padStart(2, "0")}</span>
            </span>
            <div aria-hidden="true" className="h-0.5 w-16 overflow-hidden rounded-full bg-brand-line/50 sm:w-24">
              <motion.div
                initial={false}
                animate={{ scaleX: (activeIndex + 1) / showcaseTabs.length }}
                style={{ transformOrigin: "left" }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.3, ease: [0.19, 1, 0.22, 1] }}
                className="h-full w-full bg-brand-primary"
              />
            </div>
          </div>
          <button
            type="button"
            onClick={() => setActiveTabId(showcaseTabs[(activeIndex + 1) % showcaseTabs.length].id)}
            className="group flex min-h-11 cursor-pointer items-center gap-2 rounded-sm px-2 font-sans text-sm font-semibold text-brand-primary transition-colors hover:bg-brand-surface hover:text-brand-ink"
          >
            Siguiente módulo
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" className="transition-transform duration-200 motion-safe:group-hover:translate-x-1">
              <path d="M4 12h16m-6-6 6 6-6 6" />
            </svg>
          </button>
        </div>
        <noscript>
          <p className="mt-3 text-sm">Para explorar las demás vistas de este recorrido, activa JavaScript.</p>
        </noscript>
      </div>
      </section>
    </MotionConfig>
  );
}
