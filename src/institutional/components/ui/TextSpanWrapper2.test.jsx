import assert from "node:assert/strict";
import test from "node:test";
import { renderToStaticMarkup } from "react-dom/server";
import TextSpanWrapper2 from "./TextSpanWrapper2";

test("TextSpanWrapper2 acepta etiqueta as, tamaño personalizado y aplana hijos en array", () => {
  const name = "Lucía";
  const html = renderToStaticMarkup(
    <TextSpanWrapper2 as="h2" className="text-3xl sm:text-5xl">
      {"Hola, "}
      {name}
    </TextSpanWrapper2>,
  );
  assert.match(html, /^<h2\b/);
  assert.match(html, /class="[^"]*\btext-3xl\b[^"]*\bsm:text-5xl\b/);
  assert.match(html, /aria-label="Hola, Lucía"/);
  assert.match(html, /<span class="sr-only[^"]*">Hola, Lucía<\/span>/);
  assert.doesNotMatch(html, /Hola,\s*,/);
  assert.match(html, /<span aria-hidden="true" class="inline">/);
  assert.match(html, /ease-astra/);
  assert.match(html, /motion-reduce:transition-none/);
});

test("TextSpanWrapper2 soporta hijos numéricos y etiqueta span manteniendo la accesibilidad", () => {
  const html = renderToStaticMarkup(
    <TextSpanWrapper2 as="span" animateOnLoad className="text-xl">
      {["Actividades (", 4, ")"]}
    </TextSpanWrapper2>,
  );
  assert.match(html, /^<span\b/);
  assert.match(html, /class="[^"]*\btext-xl\b/);
  assert.match(html, /<span class="sr-only[^"]*">Actividades \(4\)<\/span>/);
  // La entrada al cargar es una animación CSS: el HTML del servidor ya deja las letras en su sitio.
  assert.doesNotMatch(html, /motion-safe:translate-y-full/);
  assert.match(html, /motion-safe:animate-\[astra-letter-up_0\.75s_var\(--ease-astra\)_backwards\]/);
  assert.match(html, /animation-delay:0s/);
  assert.match(html, /print:hidden/);
});

test("TextSpanWrapper2 contrae por defecto los espacios entre palabras para que no queden al inicio de línea", () => {
  // Un espacio con `whitespace-pre-wrap` sobrevive al salto de línea y desplaza la palabra siguiente
  // («Hola, Ad / ␠Astra»); un espacio de texto normal desaparece al ajustar, como en la landing.
  const text = "Tu cara.  Tu universo.";
  const collapsed = renderToStaticMarkup(<TextSpanWrapper2>{text}</TextSpanWrapper2>);
  const preserved = renderToStaticMarkup(
    <TextSpanWrapper2 collapseWhitespace={false}>{text}</TextSpanWrapper2>,
  );

  assert.match(preserved, /class="whitespace-pre-wrap">  <\/span>/);
  assert.match(collapsed, /<\/span> <span class="inline-block whitespace-nowrap">/);
  assert.doesNotMatch(collapsed, /whitespace-pre-wrap/);
  assert.match(collapsed, /aria-label="Tu cara\.  Tu universo\."/);
});

test("TextSpanWrapper2 soporta animateOnViewport para revelar titulares al entrar en pantalla", () => {
  const html = renderToStaticMarkup(
    <TextSpanWrapper2 as="h2" animateOnViewport className="text-2xl">
      Todo en un mismo espacio
    </TextSpanWrapper2>,
  );
  assert.match(html, /^<h2\b/);
  assert.match(html, /class="[^"]*\btext-2xl\b/);
  assert.match(html, /aria-label="Todo en un mismo espacio"/);
  assert.match(html, /<span class="sr-only[^"]*">Todo en un mismo espacio<\/span>/);
  // El HTML del servidor deja el titular visible: la entrada en viewport la anima WAAPI ya en cliente.
  assert.doesNotMatch(html, /motion-safe:translate-y-full/);
  assert.match(html, /data-entrance-glyph="true"/);
  assert.match(html, /motion-reduce:translate-y-0/);
  assert.match(html, /print:translate-y-0/);
});

test("TextSpanWrapper2 nunca serializa una capa primaria oculta o desplazada", () => {
  for (const props of [{ animateOnLoad: true }, { animateOnViewport: true }, {}]) {
    const html = renderToStaticMarkup(<TextSpanWrapper2 {...props}>Comunidad visible sin JavaScript</TextSpanWrapper2>);
    assert.doesNotMatch(html, /motion-safe:translate-y-full|opacity-0|opacity:0/);
  }
});
