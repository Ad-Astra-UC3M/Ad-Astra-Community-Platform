import assert from "node:assert/strict";
import test from "node:test";
import { renderToStaticMarkup } from "react-dom/server";
import { HomeShortcuts } from "./home-shortcuts";

test("HomeShortcuts renderiza los cuatro accesos base del estudiante sin mostrar administración", () => {
  const html = renderToStaticMarkup(<HomeShortcuts showAdmin={false} />);

  assert.match(html, /href="\/qr-card"[^>]*>.*Tarjeta QR.*Para validar tu asistencia/s);
  assert.match(html, /href="\/opportunities"[^>]*>.*Oportunidades.*Prácticas e investigación/s);
  assert.match(html, /href="\/bookmarks"[^>]*>.*Mis marcadores.*Oportunidades guardadas/s);
  assert.match(html, /href="\/profile"[^>]*>.*Mi perfil.*Datos y preferencias/s);
  assert.doesNotMatch(html, /href="\/admin"/);
  assert.match(html, /ease-astra/);
  assert.match(html, /motion-reduce:transform-none/);
});

test("HomeShortcuts añade Panel de gestión cuando showAdmin es verdadero", () => {
  const html = renderToStaticMarkup(<HomeShortcuts showAdmin />);

  assert.match(html, /href="\/admin"[^>]*>.*Panel de gestión.*Herramientas de administración/s);
});
