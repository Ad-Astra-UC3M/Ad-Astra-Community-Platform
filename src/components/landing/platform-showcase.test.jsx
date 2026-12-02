import assert from "node:assert/strict";
import test from "node:test";
import { renderToStaticMarkup } from "react-dom/server";
import { PlatformShowcase } from "./platform-showcase";

test("PlatformShowcase expone 4 pestañas accesibles del recorrido interactivo y contenido inicial de turnos", () => {
  const html = renderToStaticMarkup(<PlatformShowcase />);

  assert.match(html, /role="tablist"/);
  assert.match(html, /role="tab"[^>]*aria-selected="true"[^>]*>.*Talleres y turnos/s);
  assert.match(html, /role="tab"[^>]*>.*Tarjeta QR digital/s);
  assert.match(html, /role="tab"[^>]*>.*Prácticas e I\+D/s);
  assert.match(html, /role="tab"[^>]*>.*Perfil y talento/s);
  assert.match(html, /role="tabpanel"/);
  assert.match(html, /aria-pressed="true"[^>]*>.*Integración CubeSat/s);
  assert.match(html, /18\/24 plazas \(75%\)/);
  assert.match(html, /11 plazas/);
  assert.doesNotMatch(html, /demo|ficticios|de prueba|Entrar como estudiante/i);
});
