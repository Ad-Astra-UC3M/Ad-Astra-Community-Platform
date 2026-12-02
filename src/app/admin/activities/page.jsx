/**
 * @file Página de App Router para `/admin/activities`. Muestra las actividades y los formularios de
 * edición tras comprobar la capacidad correspondiente. El alta va plegada arriba y cada actividad es una fila
 * resumen plegable ordenada por fecha, para que el listado no se funda en un único bloque de información.
 */

import { BackLink } from "../../../components/back-link";
import { ConfirmSubmitButton } from "../../../components/confirm-submit-button";
import {
  compactButtonClass,
  dangerButtonClass,
  inputClass,
  primaryButtonClass,
  secondaryButtonClass,
} from "../../../components/form-styles";
import { PageHeading, pageClassName } from "../../../components/page-layout";
import { portalAlertClassName, portalFeedbackClassName, portalPanelClassName } from "../../../components/portal-ui";
import TextSpanWrapper2 from "../../../institutional/components/ui/TextSpanWrapper2";
import { listAdminActivities } from "../../../server/activities/admin";
import {
  addActivityImageAction,
  addActivityShiftAction,
  createAdminActivityAction,
  deleteShiftAction,
  setActivityStatusAction,
  updateShiftCapacityAction,
} from "./actions";

export const metadata = { title: "Gestión de actividades" };

const shortDateFormat = new Intl.DateTimeFormat("es-ES", { day: "numeric", month: "short", timeZone: "Europe/Madrid" });
const timeFormat = new Intl.DateTimeFormat("es-ES", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Madrid" });

const statusLabels = {
  draft: "Borrador",
  published: "Publicada",
  archived: "Archivada",
};

const statusBadgeClass = {
  published: "border-brand-line bg-brand-panel text-brand-ink",
  draft: "border-brand-primary bg-brand-surface text-brand-primary",
  archived: "border-brand-ink bg-brand-ink text-brand-surface",
};

const statusMessages = new Map([
  ["created", "Actividad creada correctamente."],
  ["shift_added", "Turno añadido a la actividad."],
  ["image_added", "Imagen añadida a la galería de la actividad."],
  ["capacity_updated", "Aforo del turno actualizado."],
  ["shift_deleted", "Turno eliminado."],
  ["activity_published", "Actividad publicada."],
  ["activity_draft", "Actividad pasada a borrador."],
  ["activity_archived", "Actividad archivada. Se conserva el historial de reservas y asistencias."],
]);

const errorMessages = new Map([
  ["missing_actor", "No se pudo identificar a la persona editora."],
  ["missing_fields", "Completa título, descripción y ubicación."],
  ["invalid_status", "El estado indicado para la actividad no es válido."],
  ["invalid_slug", "El identificador de la actividad no es válido."],
  ["duplicate_slug", "Ya existe una actividad con ese identificador."],
  ["invalid_external_url", "La URL de inscripción externa debe empezar por https://."],
  ["invalid_schedule", "La fecha de fin debe ser posterior a la fecha de inicio."],
  ["invalid_capacity", "El aforo debe ser un número entero mayor que cero."],
  ["invalid_image_url", "Las imágenes deben usar una URL HTTPS válida."],
  ["invalid_url", "Las imágenes deben usar una URL HTTPS válida."],
  ["missing_image_alt", "Cada imagen requiere un texto alternativo descriptivo."],
  ["missing_alt", "Cada imagen requiere un texto alternativo descriptivo."],
  ["invalid_image_position", "La posición de imagen debe ser un entero positivo único."],
  ["invalid_position", "La posición de imagen debe ser un entero positivo único."],
  ["duplicate_position", "Ya existe una imagen en esa posición."],
  ["below_reserved", "No se puede reducir el aforo por debajo de las reservas vigentes."],
  ["has_participants", "No se puede borrar un turno que ya tiene participantes inscritos o historial registrado."],
  ["no_valid_shifts", "Para publicar una actividad es necesario al menos un turno válido."],
  ["missing_activity", "No se encontró la actividad indicada."],
  ["missing_shift", "No se encontró el turno indicado."],
]);

// Errores que solo produce el formulario de alta: con ellos el formulario aparece abierto para corregirlo.
const createErrors = new Set([
  "missing_fields",
  "invalid_status",
  "invalid_slug",
  "duplicate_slug",
  "invalid_external_url",
  "invalid_image_url",
  "missing_image_alt",
]);

/**
 * Propone a `AdminActivitiesPage` las horas de inicio y fin para los formularios de turno.
 * @param offsetHours Horas que se suman al instante actual antes de leer la fecha y hora locales del
 * servidor.
 * @returns Una fecha con precisión de hora en el formato de `datetime-local`.
 */
function defaultDateTimeInput(offsetHours) {
  const date = new Date(Date.now() + offsetHours * 60 * 60 * 1000);
  /**
   * Añade el cero inicial a los valores de fecha y hora de `defaultDateTimeInput`.
   * @param value Mes, día u hora que se convierte a texto.
   * @returns La cadena con un mínimo de dos dígitos.
   */
  const pad = (value) => String(value).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:00`;
}

/**
 * Devuelve el inicio del primer turno de una actividad para ordenar el listado.
 * @param activity Actividad con `shifts`.
 * @returns Milisegundos del primer inicio, o infinito si no tiene turnos.
 */
function firstStart(activity) {
  const starts = activity.shifts.map((shift) => new Date(shift.startsAt).getTime());
  return starts.length ? Math.min(...starts) : Number.POSITIVE_INFINITY;
}

/**
 * Resume el rango de fechas de los turnos de una actividad.
 * @param activity Actividad con `shifts`.
 * @returns Texto como «16 dic» o «16 dic – 18 dic», o «Sin turnos».
 */
function dateRange(activity) {
  if (activity.shifts.length === 0) return "Sin turnos";
  const times = activity.shifts.map((shift) => new Date(shift.startsAt).getTime());
  const first = shortDateFormat.format(new Date(Math.min(...times)));
  const last = shortDateFormat.format(new Date(Math.max(...times)));
  return first === last ? first : `${first} – ${last}`;
}

const fieldClass = "grid min-w-0 gap-1.5 font-bold";
const helpClass = "text-sm font-normal";
const textareaClass = `${inputClass} min-h-[5.5rem] resize-y`;
const legendClass = "mb-3 font-serif text-lg font-bold text-brand-ink";

/**
 * Fila plegable de una actividad: el resumen (estado, título, fechas, turnos y ocupación) queda siempre visible y
 * la edición se abre bajo demanda.
 * @param props.activity Actividad con turnos e imágenes.
 * @param props.defaultStart Inicio propuesto para un turno nuevo.
 * @param props.defaultEnd Fin propuesto para un turno nuevo.
 * @returns `<article>` con `<details>`.
 */
function ActivityRow({ activity, defaultStart, defaultEnd }) {
  const reserved = activity.shifts.reduce((total, shift) => total + shift.reservedCount, 0);
  const capacity = activity.shifts.every((shift) => shift.capacity !== null)
    ? activity.shifts.reduce((total, shift) => total + shift.capacity, 0)
    : null;
  const shiftCount = activity.shifts.length === 1 ? "1 turno" : `${activity.shifts.length} turnos`;

  return (
    <article className="min-w-0 rounded-lg border border-brand-line bg-brand-surface">
      <details className="group/row">
        <summary className="grid min-h-16 cursor-pointer list-none items-center gap-x-4 gap-y-1 rounded-lg px-4 py-3 hover:bg-brand-panel sm:grid-cols-[auto_minmax(0,1fr)_auto] [&::-webkit-details-marker]:hidden">
          <span className={"w-fit rounded-sm border px-2 py-0.5 text-sm font-bold whitespace-nowrap " + statusBadgeClass[activity.status]}>
            {statusLabels[activity.status]}
          </span>
          <span className="grid min-w-0">
            <span className="font-serif text-lg leading-snug font-bold text-brand-ink">{activity.title}</span>
            <span className="text-sm">
              {dateRange(activity)} · {shiftCount} ·{" "}
              <span className="tabular-nums">{capacity === null ? `${reserved} reservas` : `${reserved}/${capacity} plazas`}</span>
            </span>
          </span>
          <span aria-hidden="true" className="hidden text-sm font-bold text-brand-primary sm:block">
            <span className="group-open/row:hidden">Editar</span>
            <span className="hidden group-open/row:inline">Cerrar</span>
          </span>
        </summary>

        <div className="grid min-w-0 gap-6 border-t border-brand-line p-4 sm:p-5">
          <div className="grid gap-1.5">
            <p className="text-sm font-bold text-brand-primary">{activity.location}</p>
            <p className="max-w-[70ch]">{activity.description}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="me-1 text-sm font-bold">Estado</span>
            {activity.status !== "published" && (
              <form action={setActivityStatusAction}>
                <input type="hidden" name="activityId" value={activity.id} />
                <input type="hidden" name="status" value="published" />
                <button type="submit" className={secondaryButtonClass + compactButtonClass}>Publicar</button>
              </form>
            )}
            {activity.status !== "draft" && (
              <form action={setActivityStatusAction}>
                <input type="hidden" name="activityId" value={activity.id} />
                <input type="hidden" name="status" value="draft" />
                <button type="submit" className={secondaryButtonClass + compactButtonClass}>Pasar a borrador</button>
              </form>
            )}
            {activity.status !== "archived" && (
              <form action={setActivityStatusAction}>
                <input type="hidden" name="activityId" value={activity.id} />
                <input type="hidden" name="status" value="archived" />
                <ConfirmSubmitButton
                  className={dangerButtonClass + compactButtonClass}
                  message={`¿Archivar «${activity.title}»? Dejará de verse en el portal; se conservan reservas y asistencias.`}
                >
                  Archivar
                </ConfirmSubmitButton>
              </form>
            )}
          </div>

          <section className="grid min-w-0 gap-1" aria-label={`Turnos de ${activity.title}`}>
            <h3 className="border-b border-brand-line pb-1.5 font-serif text-base font-bold text-brand-ink">
              Turnos ({activity.shifts.length})
            </h3>
            {activity.shifts.length > 0 ? (
              <ul className="m-0 grid list-none p-0">
                {activity.shifts.map((shift) => (
                  <li
                    className="grid items-center gap-3 border-b border-brand-line/60 py-3 last:border-b-0 md:grid-cols-[minmax(0,1fr)_auto_auto]"
                    key={shift.id}
                  >
                    <div className="grid min-w-0">
                      <strong>{shift.name}</strong>
                      <span className="text-sm">
                        {shortDateFormat.format(new Date(shift.startsAt))} · {timeFormat.format(new Date(shift.startsAt))}–
                        {timeFormat.format(new Date(shift.endsAt))} ·{" "}
                        <span className="tabular-nums">
                          {shift.capacity === null
                            ? `${shift.reservedCount} plazas · sin límite`
                            : `${shift.reservedCount}/${shift.capacity} plazas`}
                        </span>{" "}
                        · {shift.attendedCount} asistencias
                      </span>
                    </div>
                    <form action={updateShiftCapacityAction} className="flex items-center gap-2">
                      <input type="hidden" name="shiftId" value={shift.id} />
                      <label className="flex items-center gap-2 text-sm font-bold">
                        <span aria-hidden="true">Aforo</span>
                        <input
                          className={inputClass + " min-h-10 w-24 py-1.5"}
                          name="capacity"
                          type="number"
                          min={1}
                          max={1000}
                          defaultValue={shift.capacity ?? ""}
                          placeholder="Sin límite"
                          aria-label={`Nuevo aforo (${shift.name})`}
                        />
                      </label>
                      <button type="submit" className={secondaryButtonClass + compactButtonClass}>Guardar</button>
                    </form>
                    <form action={deleteShiftAction}>
                      <input type="hidden" name="shiftId" value={shift.id} />
                      <ConfirmSubmitButton
                        className={dangerButtonClass + compactButtonClass}
                        ariaLabel={`Eliminar turno ${shift.name}`}
                        message={`¿Eliminar el turno «${shift.name}»? Solo es posible si no tiene inscripciones ni historial.`}
                      >
                        Eliminar
                      </ConfirmSubmitButton>
                    </form>
                  </li>
                ))}
              </ul>
            ) : (
              <p>Sin turnos configurados.</p>
            )}
          </section>

          <section className="grid min-w-0 gap-1.5" aria-label={`Imágenes de ${activity.title}`}>
            <h3 className="border-b border-brand-line pb-1.5 font-serif text-base font-bold text-brand-ink">
              Imágenes ({activity.images.length})
            </h3>
            {activity.images.length > 0 ? (
              <ol className="m-0 grid list-none gap-1 p-0 text-sm">
                {activity.images.map((img) => (
                  <li key={img.position}>
                    <strong>#{img.position}</strong> {img.imageAlt}
                  </li>
                ))}
              </ol>
            ) : (
              <p className="text-sm">Sin imágenes.</p>
            )}
          </section>

          <details className="min-w-0 rounded-md border border-brand-line bg-brand-panel">
            <summary className="flex min-h-11 cursor-pointer items-center px-4 font-bold text-brand-primary">
              Añadir turno o imagen
            </summary>
            <div className="grid min-w-0 gap-6 p-4 pt-1 lg:grid-cols-2">
              <form action={addActivityShiftAction} className="grid min-w-0 content-start gap-3 sm:grid-cols-2">
                <h4 className="font-serif font-bold text-brand-ink sm:col-span-2">Nuevo turno</h4>
                <input type="hidden" name="activityId" value={activity.id} />
                <label className={fieldClass}>
                  Nombre del nuevo turno
                  <input className={inputClass} name="name" type="text" required maxLength={80} placeholder="Ej.: Grupo B" />
                </label>
                <label className={fieldClass}>
                  Aforo
                  <input className={inputClass} name="capacity" type="number" min={1} max={1000} required defaultValue={10} />
                </label>
                <label className={fieldClass}>
                  Inicio
                  <input className={inputClass} name="startsAt" type="datetime-local" required defaultValue={defaultStart} />
                </label>
                <label className={fieldClass}>
                  Fin
                  <input className={inputClass} name="endsAt" type="datetime-local" required defaultValue={defaultEnd} />
                </label>
                <div className="sm:col-span-2">
                  <button type="submit" className={secondaryButtonClass}>Añadir turno</button>
                </div>
              </form>
              <form action={addActivityImageAction} className="grid min-w-0 content-start gap-3 sm:grid-cols-2">
                <h4 className="font-serif font-bold text-brand-ink sm:col-span-2">Nueva imagen</h4>
                <input type="hidden" name="activityId" value={activity.id} />
                <label className={fieldClass + " sm:col-span-2"}>
                  URL HTTPS de la imagen
                  <input className={inputClass} name="imageUrl" type="url" required placeholder="https://www.adastrauc3m.es/og-image.png" />
                </label>
                <label className={fieldClass}>
                  Texto alternativo
                  <input className={inputClass} name="imageAlt" type="text" required maxLength={200} />
                </label>
                <label className={fieldClass}>
                  Posición (1 = portada)
                  <input className={inputClass} name="position" type="number" min={1} required defaultValue={activity.images.length + 1} />
                </label>
                <div className="sm:col-span-2">
                  <button type="submit" className={secondaryButtonClass}>Añadir imagen</button>
                </div>
              </form>
            </div>
          </details>
        </div>
      </details>
    </article>
  );
}

/**
 * Next.js llama a esta página de servidor. `listAdminActivities` exige `content_editing` antes de
 * cargar actividades, turnos y galerías. Los formularios enlazan a las Server Actions del panel.
 * @param props Propiedades de la página que proporciona Next.js.
 * @param props.searchParams Promesa con `status` o `error`, códigos que se traducen a avisos de la
 * operación.
 * @returns El alta plegable y el listado de actividades como filas resumen.
 */
export default async function AdminActivitiesPage({ searchParams }) {
  const resolvedSearch = await searchParams;
  const statusCode = typeof resolvedSearch?.status === "string" ? resolvedSearch.status : "";
  const errorCode = typeof resolvedSearch?.error === "string" ? resolvedSearch.error : "";

  const activities = await listAdminActivities();
  const statusMessage = statusMessages.get(statusCode);
  const errorMessage = errorMessages.get(errorCode);
  const defaultStart = defaultDateTimeInput(48);
  const defaultEnd = defaultDateTimeInput(50);
  const createFormOpen = activities.length === 0 || createErrors.has(errorCode);
  const sortedActivities = [...activities].sort((a, b) => firstStart(a) - firstStart(b));

  return (
    <main className={pageClassName}>
      <BackLink href="/admin">Volver al panel</BackLink>
      <PageHeading
        eyebrow="Edición de contenido"
        title="Actividades y turnos"
        description="Crea actividades, ajusta aforos sin afectar a las reservas existentes y gestiona su publicación."
      />

      {statusMessage && (
        <p className={portalFeedbackClassName + " empty:hidden"} role="status">
          {statusMessage}
        </p>
      )}
      {errorMessage && (
        <p className={portalAlertClassName} role="alert">
          {errorMessage}
        </p>
      )}

      <details className={portalPanelClassName + " group/new"} open={createFormOpen}>
        <summary className="flex min-h-12 w-fit cursor-pointer list-none items-center gap-3 font-display text-[0.85rem] text-brand-primary uppercase [&::-webkit-details-marker]:hidden">
          <span
            aria-hidden="true"
            className="grid size-7 place-items-center rounded-sm bg-brand-primary font-sans text-lg leading-none text-brand-surface group-open/new:rotate-45 motion-safe:transition-transform"
          >
            +
          </span>
          Nueva actividad
        </summary>
        <form action={createAdminActivityAction} className="grid min-w-0 gap-6 border-t border-brand-line pt-5">
          <fieldset className="grid min-w-0 gap-4 sm:grid-cols-2">
            <legend className={legendClass}>Actividad</legend>
            <label className={fieldClass + " sm:col-span-2"}>
              Título
              <input className={inputClass} name="title" type="text" required maxLength={160} placeholder="Ej.: Seminario de propulsión" />
            </label>
            <label className={fieldClass + " sm:col-span-2"}>
              Descripción
              <textarea className={textareaClass} name="description" required rows={3} maxLength={2000} />
            </label>
            <label className={fieldClass}>
              Ubicación
              <input className={inputClass} name="location" type="text" required maxLength={160} placeholder="Ej.: Campus de Leganés" />
            </label>
            <label className={fieldClass}>
              Estado inicial
              <select className={inputClass} name="status" defaultValue="published">
                <option value="published">Publicada</option>
                <option value="draft">Borrador</option>
              </select>
            </label>
          </fieldset>

          <fieldset className="grid min-w-0 gap-4 border-t border-brand-line pt-5 sm:grid-cols-2">
            <legend className={legendClass}>Primer turno</legend>
            <label className={fieldClass}>
              Nombre del turno
              <input className={inputClass} name="shiftName" type="text" maxLength={80} placeholder="normal" />
              <span className={helpClass}>Opcional. Si lo dejas vacío se llama «normal».</span>
            </label>
            <label className={fieldClass}>
              Aforo del turno
              <input className={inputClass} name="capacity" type="number" min={1} max={1000} required defaultValue={20} />
            </label>
            <label className={fieldClass}>
              Inicio del turno
              <input className={inputClass} name="startsAt" type="datetime-local" required defaultValue={defaultStart} />
            </label>
            <label className={fieldClass}>
              Fin del turno
              <input className={inputClass} name="endsAt" type="datetime-local" required defaultValue={defaultEnd} />
            </label>
          </fieldset>

          <details className="border-t border-brand-line pt-3">
            <summary className="flex min-h-11 w-fit cursor-pointer items-center font-bold text-brand-primary">Imágenes (opcional)</summary>
            <div className="grid min-w-0 gap-4 pt-3 sm:grid-cols-2">
              <label className={fieldClass}>
                Portada (URL HTTPS)
                <input className={inputClass} name="imageUrl1" type="url" placeholder="https://www.adastrauc3m.es/og-image.png" />
              </label>
              <label className={fieldClass}>
                Texto alternativo de la portada
                <input className={inputClass} name="imageAlt1" type="text" maxLength={200} />
                <span className={helpClass}>Obligatorio si indicas imagen.</span>
              </label>
              <label className={fieldClass}>
                Segunda imagen (URL HTTPS)
                <input className={inputClass} name="imageUrl2" type="url" placeholder="https://www.adastrauc3m.es/logo.png" />
              </label>
              <label className={fieldClass}>
                Texto alternativo de la segunda imagen
                <input className={inputClass} name="imageAlt2" type="text" maxLength={200} />
              </label>
            </div>
          </details>

          <div>
            <button type="submit" className={primaryButtonClass}>Crear actividad</button>
          </div>
        </form>
      </details>

      <section className="grid min-w-0 gap-3" aria-label="Listado administrativo de actividades">
        <TextSpanWrapper2 as="h2" className="border-b border-brand-line pb-2.5 text-xl">
          {`Actividades (${activities.length})`}
        </TextSpanWrapper2>
        <p className="text-sm">Ordenadas por fecha del primer turno. Abre una actividad para cambiar su estado, aforos, turnos e imágenes.</p>
        {sortedActivities.map((activity) => (
          <ActivityRow activity={activity} defaultStart={defaultStart} defaultEnd={defaultEnd} key={activity.id} />
        ))}
      </section>
    </main>
  );
}
