import assert from "node:assert/strict";
import test from "node:test";
import { renderToStaticMarkup } from "react-dom/server";
import { AccountCodeField, InstitutionalEmailField, PasswordField } from "./account-code-fields";

test("InstitutionalEmailField reconoce un correo UC3M sugerido y no avisa con otro dominio", () => {
  assert.match(renderToStaticMarkup(<InstitutionalEmailField defaultValue="ana@alumnos.uc3m.es" />), /Dominio UC3M reconocido/);
  assert.doesNotMatch(renderToStaticMarkup(<InstitutionalEmailField defaultValue="ana@gmail.com" />), /Dominio UC3M reconocido/);
});

test("PasswordField oculta la clave por defecto y su botón no usa la palabra «Contraseña»", () => {
  const html = renderToStaticMarkup(<PasswordField />);
  assert.match(html, /type="password"/);
  assert.match(html, /aria-label="Mostrar clave"/);
  assert.match(html, /aria-pressed="false"/);
});

test("AccountCodeField empieza sin dígitos y sin espaciado de letras", () => {
  const html = renderToStaticMarkup(<AccountCodeField label="Código de verificación" />);
  assert.match(html, /data-otp-digits="0"/);
  assert.doesNotMatch(html, /tracking-/);
});
