"use client";

/** @file Movimiento compartido: preferencias del usuario y continuidad breve entre rutas, con HTML visible. */
import { MotionConfig, useAnimate, useReducedMotion } from "motion/react";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Comparte la preferencia de movimiento con todas las animaciones del shell y las páginas.
 * @param props.children Contenido de servidor que RootLayout inserta sin convertirlo en cliente.
 * @returns Proveedor Motion sin elementos adicionales en el documento.
 */
export function AppMotion({ children }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

/**
 * Anima una distancia corta al cambiar de ruta, incluidas subrutas que comparten plantilla. El servidor entrega la ruta visible;
 * solo tras el montaje se aplica transform, por lo que un fallo de JS no puede ocultar contenido.
 * @param props.children Página actual, recibida desde la plantilla de Next.js.
 * @returns Contenedor de ruta con una entrada de 260 ms, sin animación al reducir movimiento o imprimir.
 */
export function RouteMotion({ children }) {
  const [scope, animate] = useAnimate();
  const reducedMotion = useReducedMotion();
  const pathname = usePathname();

  useEffect(() => {
    if (reducedMotion || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const controls = animate(scope.current, { transform: ["translateY(8px)", "translateY(0px)"] }, {
      duration: 0.26,
      ease: [0.19, 1, 0.22, 1],
    });
    return () => {
      controls.stop();
      scope.current?.style.removeProperty("transform");
    };
  }, [animate, reducedMotion, scope, pathname]);

  return <div ref={scope} className="min-w-0 print:transform-none">{children}</div>;
}
