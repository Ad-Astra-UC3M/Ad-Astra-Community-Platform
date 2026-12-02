/**
 * @file Página de App Router para `/activities`. Muestra el catálogo publicado para la persona conectada, ordenado
 * por fecha: la próxima actividad abre el catálogo y el resto se lee como una lista con el bloque de fecha de la
 * agenda. Solo se muestran fotos reales; sin portada no hay ilustración de relleno, para que cada tarjeta se
 * distinga por su fecha y su título y el catálogo no se alargue.
 */

import { ArrowRight01Icon, Clock01Icon, Location01Icon } from "@hugeicons/core-free-icons";
import Link from "next/link";
import { primaryButtonClass, secondaryButtonClass } from "../../components/form-styles";
import { PageHeading, pageClassName } from "../../components/page-layout";
import { ActivityDates, EmptyState, PortalFigure, PortalIcon, PortalMeta } from "../../components/portal-ui";
import { ReservationDate } from "../../components/reservation-agenda";
import AnimatedWordmark from "../../institutional/components/brand/AnimatedWordmark";
import TextSpanWrapper2 from "../../institutional/components/ui/TextSpanWrapper2";
import { listMyVisibleActivities } from "../../server/activities/portal";

/**
 * Devuelve el próximo inicio de una actividad (o el último, si ya pasaron todos sus turnos).
 * @param activity Actividad con `shifts`.
 * @param now Referencia en milisegundos.
 * @returns Objeto con la fecha clave y si es futura.
 */
function nextStart(activity, now) {
  const starts = activity.shifts.map((shift) => new Date(shift.startsAt).getTime()).sort((a, b) => a - b);
  const upcoming = starts.find((time) => time >= now);
  if (upcoming !== undefined) return { time: upcoming, upcoming: true };
  return { time: starts.at(-1) ?? Number.POSITIVE_INFINITY, upcoming: false };
}

/**
 * Tarjeta de una actividad del catálogo.
 * @param props.activity Actividad con turnos, ubicación e imagen opcional.
 * @param props.start Fecha clave calculada por `nextStart`.
 * @param props.featured Indica si abre el catálogo.
 * @returns Artículo con fecha, título, resumen y enlace al detalle.
 */
function ActivityListCard({ activity, start, featured = false }) {
  const singleShift = activity.shifts.length === 1;
  const hasDate = Number.isFinite(start.time);
  const showCover = featured && activity.coverImage;

  return (
    <article
      className={
        "grid min-w-0 gap-5 rounded-lg border transition-colors duration-200 ease-astra hover:border-brand-primary " +
        (featured
          ? "border-brand-line bg-brand-panel/55 p-4 sm:p-6 " + (showCover ? "items-center md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]" : "")
          : "content-start border-brand-line bg-brand-surface p-4 sm:p-5")
      }
    >
      {showCover && (
        <PortalFigure image={activity.coverImage} caption={activity.coverImage.imageAlt} eager />
      )}
      <div className="grid min-w-0 content-start gap-3">
        <div className="flex min-w-0 items-start gap-4">
          {hasDate && <ReservationDate date={new Date(start.time)} upcoming={start.upcoming} />}
          <div className="grid min-w-0 gap-1">
            {featured && <p className="font-serif text-sm font-bold text-brand-primary uppercase">Próxima actividad</p>}
            {featured ? (
              <TextSpanWrapper2
                as="h2"
                className="font-serif text-[clamp(1.4rem,2.4vw,1.9rem)] leading-tight font-bold normal-case text-brand-ink"
              >
                {activity.title}
              </TextSpanWrapper2>
            ) : (
              <h3 className="font-serif text-[1.3rem] leading-tight font-bold normal-case text-brand-ink">{activity.title}</h3>
            )}
            {activity.shifts.length > 0 && (
              <p className="text-sm text-brand-ink/85">
                <ActivityDates shifts={activity.shifts} />
              </p>
            )}
          </div>
        </div>
        <p className={"max-w-[65ch] whitespace-pre-line [overflow-wrap:anywhere] " + (featured ? "" : "line-clamp-3")}>
          {activity.description}
        </p>
        <div className="flex flex-wrap gap-x-4 gap-y-1.5 border-t border-brand-line/70 pt-3">
          <PortalMeta icon={Location01Icon}>{activity.location}</PortalMeta>
          <PortalMeta icon={Clock01Icon}>{singleShift ? "Sesión única" : activity.shifts.length + " turnos"}</PortalMeta>
        </div>
        <Link className={featured ? primaryButtonClass : secondaryButtonClass} href={"/activities/" + activity.id}>
          {featured && <PortalIcon icon={ArrowRight01Icon} size={16} />}
          {singleShift ? "Ver actividad" : "Ver turnos"}
        </Link>
      </div>
    </article>
  );
}

/**
 * Next.js llama a esta página para abrir el catálogo. `listMyVisibleActivities` comprueba la sesión y carga las
 * actividades publicadas; aquí se ordenan por su próximo turno y la primera futura abre el catálogo.
 * @returns Catálogo de actividades con enlaces al detalle y un mensaje cuando está vacío.
 */
export default async function ActivitiesPage() {
  const activities = await listMyVisibleActivities();
  const now = Date.now();
  const ordered = activities
    .map((activity) => ({ activity, start: nextStart(activity, now) }))
    .sort((a, b) => Number(b.start.upcoming) - Number(a.start.upcoming) || a.start.time - b.start.time);
  const [featured, ...remaining] = ordered;

  return (
    <main className={pageClassName}>
      <PageHeading
        title="Actividades"
        description={
          <>
            Explora los talleres y encuentros de{" "}
            <AnimatedWordmark inline ariaLabel="Ad Astra" className="mx-0.5 h-[0.76em] align-[-0.05em]" />{" "}
            y elige un turno.
          </>
        }
      />
      {featured ? (
        <>
          <ActivityListCard activity={featured.activity} start={featured.start} featured />
          {remaining.length > 0 && (
            <section className="grid min-w-0 gap-4" aria-labelledby="more-activities-heading">
              <TextSpanWrapper2 as="h2" id="more-activities-heading" className="border-b border-brand-line pb-2.5 text-xl">
                Más actividades
              </TextSpanWrapper2>
              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {remaining.map(({ activity, start }) => (
                  <ActivityListCard key={activity.id} activity={activity} start={start} />
                ))}
              </div>
            </section>
          )}
        </>
      ) : (
        <EmptyState>
          <p>No hay actividades publicadas en este momento.</p>
        </EmptyState>
      )}
    </main>
  );
}
