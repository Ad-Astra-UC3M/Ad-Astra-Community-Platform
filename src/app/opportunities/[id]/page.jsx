/**
 * @file Ruta /opportunities/[id]. Presenta una oportunidad publicada y permite gestionar su marcador.
 */

import { Note01Icon } from "@hugeicons/core-free-icons";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BackLink } from "../../../components/back-link";
import { primaryButtonClass, secondaryButtonClass } from "../../../components/form-styles";
import {
  OpportunityBookmark,
  OpportunityDate,
  opportunityStatusMessages,
  opportunityTypeLabels,
} from "../../../components/opportunity-listing";
import { PageHeading, pageClassName } from "../../../components/page-layout";
import {
  portalFeedbackClassName,
  portalMutedPanelClassName,
  PortalIcon,
} from "../../../components/portal-ui";
import AnimatedWordmark from "../../../institutional/components/brand/AnimatedWordmark";
import TextSpanWrapper2 from "../../../institutional/components/ui/TextSpanWrapper2";
import { getVisibleOpportunity } from "../../../server/opportunities/operations";

export const metadata = { title: "Detalle de oportunidad" };

/**
 * Next.js ejecuta este Server Component en la ruta de detalle. Usa getVisibleOpportunity y
 * llama a notFound si la oportunidad no está disponible.
 * @param props.params Promesa con el ID o slug de la oportunidad.
 * @param props.searchParams Promesa con el resultado de la acción de marcador.
 * @returns Detalle con descripción, solicitud y marcador, o la vista 404 de Next.js.
 */
export default async function OpportunityDetailPage({ params, searchParams }) {
  const [{ id }, { status }] = await Promise.all([params, searchParams]);
  const opportunity = await getVisibleOpportunity(id);
  if (!opportunity) notFound();

  const message = opportunityStatusMessages.get(status);
  const typeLabel = opportunityTypeLabels[opportunity.type];

  return (
    <main className={pageClassName}>
      <BackLink href="/opportunities">Volver a oportunidades</BackLink>
      <PageHeading eyebrow={typeLabel} title={opportunity.title} description={opportunity.organization} />
      {message && <p className={portalFeedbackClassName} role="status">{message}</p>}

      <div className="grid min-w-0 items-start gap-6 md:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <div className="grid min-w-0 content-start gap-6">
          {opportunity.imageUrl && opportunity.imageAlt && (
            <figure className="overflow-hidden rounded-lg border border-brand-line">
              <img
                src={opportunity.imageUrl}
                alt={opportunity.imageAlt}
                className="max-h-80 w-full object-cover"
              />
            </figure>
          )}

          <section className="grid gap-3" aria-labelledby="opportunity-details">
            <TextSpanWrapper2 as="h2" id="opportunity-details" className="border-b border-brand-line pb-2.5 text-xl">
              Descripción
            </TextSpanWrapper2>
            <p className="whitespace-pre-line [overflow-wrap:anywhere]">{opportunity.description}</p>
          </section>

          {opportunity.requirements && (
            <section className="grid gap-3" aria-labelledby="opportunity-requirements">
              <TextSpanWrapper2 as="h2" id="opportunity-requirements" className="border-b border-brand-line pb-2.5 text-xl">
                Requisitos
              </TextSpanWrapper2>
              <p className="whitespace-pre-line [overflow-wrap:anywhere]">{opportunity.requirements}</p>
            </section>
          )}

          {opportunity.infoUrl && (
            <section className="grid gap-3" aria-labelledby="opportunity-info">
              <TextSpanWrapper2 as="h2" id="opportunity-info" className="border-b border-brand-line pb-2.5 text-xl">
                Más información
              </TextSpanWrapper2>
              <a
                className={secondaryButtonClass}
                href={opportunity.infoUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Consultar información externa
              </a>
            </section>
          )}
        </div>

        <section className={portalMutedPanelClassName} aria-labelledby="opportunity-apply">
          <h2 id="opportunity-apply" className="flex items-center gap-2.5 border-b border-brand-line pb-2.5">
            <PortalIcon icon={Note01Icon} className="text-brand-primary" size={22} />
            <TextSpanWrapper2 as="span" className="min-w-0">
              Cómo solicitar
            </TextSpanWrapper2>
          </h2>
          <dl className="grid gap-3">
            <div className="border-b border-brand-line pb-2">
              <dt className="font-bold">Organización</dt>
              <dd className="[overflow-wrap:anywhere]">{opportunity.organization}</dd>
            </div>
            {opportunity.location && (
              <div className="border-b border-brand-line pb-2">
                <dt className="font-bold">Ubicación</dt>
                <dd className="[overflow-wrap:anywhere]">{opportunity.location}</dd>
              </div>
            )}
            {opportunity.workModality && (
              <div className="border-b border-brand-line pb-2">
                <dt className="font-bold">Modalidad</dt>
                <dd className="[overflow-wrap:anywhere]">{opportunity.workModality}</dd>
              </div>
            )}
            {opportunity.deadlineAt && (
              <div className="border-b border-brand-line pb-2">
                <dt className="font-bold">Fecha límite</dt>
                <dd><OpportunityDate date={opportunity.deadlineAt} /></dd>
              </div>
            )}
            {opportunity.researchLead && (
              <div className="border-b border-brand-line pb-2">
                <dt className="font-bold">Responsable</dt>
                <dd className="[overflow-wrap:anywhere]">{opportunity.researchLead}</dd>
              </div>
            )}
            {opportunity.publishedAt && (
              <div className="border-b border-brand-line pb-2">
                <dt className="font-bold">Publicada</dt>
                <dd><OpportunityDate date={opportunity.publishedAt} /></dd>
              </div>
            )}
          </dl>
          <p>
            La solicitud se gestiona fuera de Comunidad{" "}
            <AnimatedWordmark inline ariaLabel="Ad Astra" className="ms-0.5 h-[0.76em] align-[-0.05em]" />. Guardar un marcador no envía ninguna candidatura.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            {opportunity.applicationUrl && (
              <a
                className={primaryButtonClass}
                href={opportunity.applicationUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Solicitar en sitio externo
              </a>
            )}
            {opportunity.contactEmail && (
              <a
                className={opportunity.applicationUrl ? secondaryButtonClass : primaryButtonClass}
                href={"mailto:" + opportunity.contactEmail}
                aria-label={`Contactar por correo (${opportunity.contactEmail})`}
              >
                Contactar por correo
              </a>
            )}
            <OpportunityBookmark
              opportunity={opportunity}
              saved={opportunity.bookmarked}
              returnTo={"/opportunities/" + opportunity.id}
            />
          </div>
          {opportunity.contactEmail && (
            <p className="text-sm">
              Correo de contacto: <span className="[overflow-wrap:anywhere]">{opportunity.contactEmail}</span>
            </p>
          )}
          <Link href="/bookmarks" className="justify-self-start">Ver mis marcadores</Link>
        </section>
      </div>
    </main>
  );
}
