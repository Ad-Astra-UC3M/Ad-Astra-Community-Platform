import assert from "node:assert/strict";
import test from "node:test";
import { renderToStaticMarkup } from "react-dom/server";
import { PendingSubmitButton } from "./pending-submit-button";

test("PendingSubmitButton conserva el texto como nombre accesible y no muestra progreso en reposo", () => {
  const html = renderToStaticMarkup(
    <form>
      <PendingSubmitButton className="btn">Acceder</PendingSubmitButton>
    </form>,
  );
  assert.match(html, /<button type="submit" class="btn">Acceder<\/button>/);
  assert.doesNotMatch(html, /aria-busy/);
});
