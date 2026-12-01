/**
 * @file Franja de proyectos de la asociación en la portada de Comunidad. Los nombres, áreas y descripciones
 * proceden de `projectsPreviewData.js` del repositorio `Ad-Astra-Landing-page`; las imágenes son láminas
 * conceptuales y se etiquetan como tales. No atribuye resultados ni promete actividades concretas.
 *
 * Las tarjetas suben al entrar en pantalla con `animation-timeline: view()` (`.astra-view-rise`), sin JavaScript.
 */

import AnimatedWordmark from "../../institutional/components/brand/AnimatedWordmark";
import TextSpanWrapper2 from "../../institutional/components/ui/TextSpanWrapper2";
import { accentRibbonBaseClassName } from "../portal-ui";

const projects = [
  {
    slug: "sigma",
    topHeading: "01 · Sistemas de vuelo",
    name: "SAT SIGMA",
    longName: "Modelo de satélite con guiado activo",
    keywords: ["Control", "Telemetría", "Recuperación"],
    image: "/brand/sigma-concept-blueprint.webp",
    alt: "Concepto visual de SIGMA",
  },
  {
    slug: "jet-engine",
    topHeading: "02 · Propulsión",
    name: "JET ENGINE",
    longName: "Diseño y simulación de componentes de turbojet",
    keywords: ["Termodinámica", "CAD", "CFD / FEM"],
    image: "/brand/jet-engine-concept-blueprint.webp",
    alt: "Concepto visual de Jet Engine",
  },
  {
    slug: "ascend-a4",
    topHeading: "03 · Lanzadores",
    name: "ASCEND A4",
    longName: "Cohete universitario de competición",
    keywords: ["Aerodinámica", "Aviónica propia", "Recuperación"],
    image: "/brand/ascend-a4-concept-blueprint.webp",
    alt: "Concepto visual de Ascend A4",
  },
];

/**
 * Renderiza los tres proyectos de la asociación con lámina conceptual, área y palabras clave.
 * @returns Sección `<section>` en tinta con tarjetas de proyecto.
 */
export function MissionProjects() {
  return (
    <section
      aria-labelledby="projects-heading"
      className="relative grid min-w-0 gap-6 overflow-hidden rounded-lg bg-brand-ink px-5 py-8 text-brand-surface sm:px-8 sm:py-10 lg:px-10 [&_:focus-visible]:outline-brand-accent"
    >
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-brand-soft/25 pb-5">
        <div className="grid gap-2">
          <span className={accentRibbonBaseClassName + " px-3.5 py-1 text-[0.72rem]"}>Proyectos de la asociación</span>
          <TextSpanWrapper2 id="projects-heading" as="h2" animateOnViewport className="text-xl text-brand-surface sm:text-[1.65rem]">
            Las misiones que nos mueven
          </TextSpanWrapper2>
        </div>
        <p className="max-w-[46ch] text-base text-brand-soft">
          Comunidad es la plataforma de{" "}
          <AnimatedWordmark inline ariaLabel="Ad Astra" className="mx-0.5 h-[0.76em] align-[-0.05em] text-brand-surface" /> para
          estudiantes UC3M. Estos son los proyectos técnicos en los que trabaja la asociación.
        </p>
      </div>

      <ul className="grid gap-4 md:grid-cols-3">
        {projects.map((project) => (
          <li key={project.slug} className="astra-view-rise min-w-0">
            <article className="group grid h-full overflow-hidden rounded-lg border border-brand-soft/25 bg-brand-surface/[0.04] transition-[transform,border-color,background-color] duration-300 ease-astra hover:border-brand-accent/70 hover:bg-brand-surface/[0.07] motion-safe:hover:-translate-y-1">
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src={project.image}
                  alt={project.alt}
                  width="960"
                  height="600"
                  loading="lazy"
                  decoding="async"
                  className="size-full object-cover transition-transform duration-700 ease-astra motion-safe:group-hover:scale-[1.06]"
                />
                <span className="absolute top-3 right-3 rounded-sm border border-brand-soft/60 bg-brand-ink/90 px-2 py-0.5 font-sans text-[0.65rem] font-bold tracking-wider text-brand-accent uppercase">
                  Visual conceptual
                </span>
              </div>
              <div className="grid content-start gap-2 p-5">
                <p className="font-sans text-xs font-bold tracking-wide text-brand-soft uppercase">{project.topHeading}</p>
                <h3 className="font-display text-xl font-normal text-brand-surface uppercase">{project.name}</h3>
                <p className="text-[0.98rem] text-brand-soft">{project.longName}</p>
                <ul aria-label={`Áreas de ${project.name}`} className="flex flex-wrap gap-1.5 pt-1">
                  {project.keywords.map((keyword) => (
                    <li
                      key={keyword}
                      className="rounded-full border border-brand-soft/35 px-2.5 py-0.5 font-sans text-xs font-semibold text-brand-surface"
                    >
                      {keyword}
                    </li>
                  ))}
                </ul>
                <span
                  aria-hidden="true"
                  className="mt-2 h-0.5 w-full origin-left scale-x-[0.18] bg-brand-accent transition-transform duration-500 ease-astra group-hover:scale-x-100"
                />
              </div>
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}
