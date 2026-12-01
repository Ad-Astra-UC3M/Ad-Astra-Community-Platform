import assert from "node:assert/strict";
import test from "node:test";
import { renderToStaticMarkup } from "react-dom/server";
import { CountUp } from "./count-up";

test("CountUp pinta en el servidor la cifra final, sin depender de la animación", () => {
  const html = renderToStaticMarkup(<CountUp value={42} className="metric" />);
  assert.equal(html, '<strong class="metric">42</strong>');
});
