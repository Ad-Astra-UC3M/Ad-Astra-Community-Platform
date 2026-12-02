"use client";

/**
 * @file Campos de cuenta compartidos por las pantallas de acceso. Sus nombres coinciden con las claves de FormData
 * que lee auth-actions.ts. Mejoras tomadas de `contest/antigravity` y depuradas con la revisión anti «AI slop»:
 * aviso del dominio UC3M mientras se escribe, botón para mostrar u ocultar la clave y seis marcas que siguen los
 * dígitos del código. Ninguna lleva animación de entrada ni amarillo: son estados, no adornos, y sin JavaScript
 * los campos siguen funcionando como antes.
 */

import { Mail01Icon, SecurityCheckIcon, ShieldKeyIcon, Tick01Icon, ViewIcon, ViewOffIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useState } from "react";
import { inputClass } from "./form-styles";

const labelClass = "grid min-w-0 gap-1.5 font-bold";
const uc3mEmail = /^[^\s@]+@(?:[a-z0-9-]+\.)*uc3m\.es$/i;

function FieldName({ icon, children }) {
  return (
    <span className="inline-flex items-center gap-2">
      <HugeiconsIcon icon={icon} size={18} aria-hidden="true" className="shrink-0 text-brand-primary" />
      {children}
    </span>
  );
}

/**
 * Renderiza el campo email del formulario de cuenta. Cuando el texto termina en un dominio `uc3m.es` aparece, bajo
 * el campo, una confirmación breve que también se anuncia a lectores de pantalla. No valida: el servicio decide.
 *
 * @param props.defaultValue - Correo sugerido que la página puede leer de la cookie temporal.
 * @param props.className - Clases de disposición para el formulario que contiene el campo.
 */
export function InstitutionalEmailField({ defaultValue, className = "" }) {
  const [draft, setDraft] = useState(typeof defaultValue === "string" ? defaultValue : "");
  const recognized = uc3mEmail.test(draft.trim());
  return (
    <div className={`relative grid min-w-0 ${className}`}>
      <label className={labelClass}>
        <FieldName icon={Mail01Icon}>Correo institucional UC3M</FieldName>
        <input
          name="email"
          type="email"
          placeholder="nombre@alumnos.uc3m.es"
          autoComplete="email"
          maxLength={254}
          defaultValue={defaultValue}
          onChange={(event) => setDraft(event.currentTarget.value)}
          required
          className={inputClass}
        />
      </label>
      <p aria-live="polite" className="absolute top-0 right-0 text-sm text-brand-primary">
        {recognized && (
          <span className="inline-flex items-center gap-1.5">
            <HugeiconsIcon icon={Tick01Icon} size={14} aria-hidden="true" />
            Dominio UC3M
          </span>
        )}
      </p>
    </div>
  );
}

/**
 * Campo de contraseña para las acciones de acceso, registro y recuperación, con un botón que alterna su visibilidad.
 * El botón se llama «Mostrar clave» / «Ocultar clave» para no competir con la etiqueta «Contraseña» del campo.
 * @param props.name - Clave de FormData que distingue la contraseña y su confirmación.
 * @param props.label - Etiqueta del campo.
 * @param props.autoComplete - Indica al navegador si debe recuperar o sugerir una contraseña.
 * @param props.className - Clases de disposición para el formulario que contiene el campo.
 */
export function PasswordField({
  name = "password",
  label = "Contraseña",
  autoComplete = "current-password",
  className = "",
}) {
  const [visible, setVisible] = useState(false);
  return (
    <div className={`relative grid min-w-0 ${className}`}>
      <label className={labelClass}>
        <FieldName icon={ShieldKeyIcon}>{label}</FieldName>
        <input
          name={name}
          type={visible ? "text" : "password"}
          autoComplete={autoComplete}
          minLength={8}
          maxLength={128}
          required
          className={inputClass + " pe-12"}
        />
      </label>
      <button
        type="button"
        onClick={() => setVisible((current) => !current)}
        aria-label={visible ? "Ocultar clave" : "Mostrar clave"}
        aria-pressed={visible}
        className="absolute right-0.5 bottom-0.5 grid size-11 place-items-center rounded-sm text-brand-primary transition-colors duration-150 hover:bg-brand-panel hover:text-brand-ink"
      >
        <HugeiconsIcon icon={visible ? ViewOffIcon : ViewIcon} size={18} aria-hidden="true" />
      </button>
    </div>
  );
}

/**
 * Renderiza el campo otp con teclado numérico y autocompletado de código, y seis marcas que se rellenan en azul al
 * escribir cada dígito. El servicio comprueba el valor al recibirlo.
 *
 * @param props.label - Texto visible que identifica si el código es de verificación o recuperación.
 */
export function AccountCodeField({ label }) {
  const [digits, setDigits] = useState(0);
  return (
    <label className={labelClass}>
      <FieldName icon={SecurityCheckIcon}>{label}</FieldName>
      <span className="relative block max-w-56">
        <input
          name="otp"
          type="text"
          inputMode="numeric"
          autoComplete="one-time-code"
          pattern="[0-9]{6}"
          maxLength={6}
          onChange={(event) => setDigits(event.currentTarget.value.replace(/\D/g, "").slice(0, 6).length)}
          required
          placeholder="000000"
          className={inputClass + " pb-4 text-center font-sans text-lg tabular-nums"}
        />
        <span aria-hidden="true" data-otp-digits={digits} className="pointer-events-none absolute inset-x-4 bottom-2 grid grid-cols-6 gap-1.5">
          {Array.from({ length: 6 }, (_, index) => (
            <span
              key={index}
              className={"h-0.5 rounded-sm transition-colors duration-150 " + (index < digits ? "bg-brand-primary" : "bg-brand-line/60")}
            />
          ))}
        </span>
      </span>
    </label>
  );
}
