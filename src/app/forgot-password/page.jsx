/**
 * @file Página pública que inicia la recuperación de contraseña. La acción de cuenta decide si procede
 * solicitar el OTP.
 */

import { AccessPage } from "../../components/access-page";
import { primaryButtonClass } from "../../components/form-styles";
import { PendingSubmitButton } from "../../components/pending-submit-button";
import { InstitutionalEmailField } from "../../components/account-code-fields";
import { BackLink } from "../../components/back-link";
import { redirectIfAuthenticated } from "../../server/auth/access";
import { requestPasswordResetAction } from "../auth-actions";

export const metadata = { title: "Recuperar contraseña" };

/**
 * Comprueba que no exista sesión activa, muestra el campo de correo institucional y lo envía a
 * `requestPasswordResetAction`. Si hay sesión vigente, redirige a `/home`.
 *
 * @returns Vista de solicitud de recuperación cuando la petición no está autenticada.
 */
export default async function ForgotPasswordPage() {
  await redirectIfAuthenticated();
  return (
    <AccessPage title="Recuperar contraseña" steps={{ current: 1, labels: ["Solicitar código", "Nueva contraseña"] }}>
      <div className="grid min-w-0 gap-4">
        <p className="rounded-[4px] bg-brand-soft/25 px-4 py-3.5 text-brand-ink">
          Introduce tu correo institucional UC3M para solicitar un código de recuperación de un
          solo uso.
        </p>
        <form action={requestPasswordResetAction} className="grid min-w-0 gap-4">
          <InstitutionalEmailField />
          <PendingSubmitButton className={primaryButtonClass}>Solicitar recuperación</PendingSubmitButton>
        </form>
        <BackLink href="/sign-in">Volver al acceso</BackLink>
      </div>
    </AccessPage>
  );
}
