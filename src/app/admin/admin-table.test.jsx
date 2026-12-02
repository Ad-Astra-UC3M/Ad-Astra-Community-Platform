import assert from "node:assert/strict";
import test from "node:test";
import { renderToStaticMarkup } from "react-dom/server";
import { AdminTable } from "./admin-table";

test("la tabla administrativa ofrece una región desplazable y encabezados accesibles", () => {
  const html = renderToStaticMarkup(<AdminTable label="Cuentas" headers={["Nombre", "Estado"]}><tr><td>Ana</td><td>Activa</td></tr></AdminTable>);
  assert.match(html, /role="region" aria-label="Cuentas" tabindex="0"/);
  assert.match(html, /md:overflow-x-auto/);
  assert.match(html, /<th scope="col"[^>]*>Nombre<\/th>/);
});

test("en móvil cada celda lleva el nombre de su columna y los roles de tabla se mantienen", () => {
  const html = renderToStaticMarkup(<AdminTable label="Cuentas" headers={["Nombre", "Estado"]}><tr><td>Ana</td><td>Activa</td></tr></AdminTable>);
  assert.match(html, /<tr role="row"><td role="cell" data-label="Nombre">Ana<\/td><td role="cell" data-label="Estado">Activa<\/td><\/tr>/);
  assert.match(html, /class="admin-table /);
});
