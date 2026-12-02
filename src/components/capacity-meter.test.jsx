import assert from "node:assert/strict";
import test from "node:test";
import { renderToStaticMarkup } from "react-dom/server";
import { CapacityMeter } from "./capacity-meter";

test("CapacityMeter pinta el valor final en azul y limita el porcentaje", () => {
  const html = renderToStaticMarkup(<CapacityMeter percent={140} />);
  assert.match(html, /data-capacity-meter="100"/);
  assert.match(html, /transform:scaleX\(1\)/);
  assert.match(html, /bg-brand-primary/);
  assert.doesNotMatch(html, /bg-brand-accent/);
});
