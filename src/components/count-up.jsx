"use client";

/**
 * @file Cifra que cuenta desde cero hasta su valor al aparecer en pantalla. El HTML del servidor ya contiene el
 * valor final, de modo que sin JavaScript o con movimiento reducido se lee directamente la cifra real.
 */

import { animate, motion, useInView, useMotionValue, useReducedMotion, useTransform } from "motion/react";
import { useEffect, useRef } from "react";

/**
 * Renderiza un número entero que se anima una vez al entrar en la ventana. `motion` pinta el valor de un
 * `MotionValue` como hijo sin volver a renderizar React; empieza valiendo la cifra final.
 * @param props.value Valor entero final.
 * @param props.className Clases del elemento `<strong>`.
 * @returns Elemento `<strong>` con la cifra.
 */
export function CountUp({ value, className = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const prefersReducedMotion = useReducedMotion();
  const count = useMotionValue(value);
  const rounded = useTransform(count, (latest) => Math.round(latest));

  useEffect(() => {
    if (!inView || prefersReducedMotion || !Number.isFinite(value) || value <= 0) {
      count.set(value);
      return undefined;
    }
    const controls = animate(count, value, {
      from: 0,
      duration: Math.min(1.2, 0.5 + value / 200),
      ease: [0.19, 1, 0.22, 1],
    });
    return () => controls.stop();
  }, [count, inView, prefersReducedMotion, value]);

  return (
    <motion.strong ref={ref} className={className}>
      {rounded}
    </motion.strong>
  );
}
