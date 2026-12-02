import assert from "node:assert/strict";
import test from "node:test";
import { renderToStaticMarkup } from "react-dom/server";
import { ConfirmSubmitButton } from "./confirm-submit-button";

test("ConfirmSubmitButton es un botón de envío que conserva texto y nombre accesible", () => {
  const html = renderToStaticMarkup(
    <ConfirmSubmitButton message="¿Seguro?" className="danger" ariaLabel="Eliminar turno Grupo A">
      Eliminar
    </ConfirmSubmitButton>,
  );
  assert.match(html, /<button type="submit" class="danger" aria-label="Eliminar turno Grupo A">Eliminar<\/button>/);
});
