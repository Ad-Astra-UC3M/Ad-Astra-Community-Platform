/** @file Comprueba que la infraestructura de movimiento conserva contenido legible en el HTML inicial. */
import assert from "node:assert/strict";
import test from "node:test";
import { renderToStaticMarkup } from "react-dom/server";
import { AppMotion, RouteMotion } from "./app-motion";

test("las transiciones conservan contenido y controles visibles antes de ejecutar JavaScript", () => {
  const html = renderToStaticMarkup(
    <AppMotion><RouteMotion><main><h1>Mis actividades</h1><button>Reservar turno</button></main></RouteMotion></AppMotion>,
  );
  assert.match(html, /<h1>Mis actividades<\/h1>/);
  assert.match(html, /<button>Reservar turno<\/button>/);
  assert.doesNotMatch(html, /opacity:\s*0|visibility:\s*hidden|translateY\(/);
});
