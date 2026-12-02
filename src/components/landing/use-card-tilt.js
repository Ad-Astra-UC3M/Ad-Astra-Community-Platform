"use client";

/**
 * @file Inclinación contenida de la credencial QR de la portada. En escritorio sigue al ratón solo mientras está
 * encima; en móvil usa el giroscopio (`deviceorientation`) mientras la tarjeta está en pantalla. Límites pensados
 * para que no parezca un efecto de plantilla: como mucho 6°, muelle amortiguado sin rebote, vuelta a plano al salir,
 * sin sombra ni brillo, y nada con movimiento reducido. iOS exige pedir permiso con un gesto: el hook expone
 * `requestGyro` para un botón explícito y no lo pide por su cuenta.
 */

import { useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";

const MAX_TILT = 6;
// Amortiguación casi crítica (ratio ≈ 0,97): llega a su sitio sin pasarse.
const SPRING = { stiffness: 180, damping: 26, mass: 1 };

/**
 * Limita un valor al intervalo simétrico [-max, max].
 * @param value Valor de entrada.
 * @param max Límite absoluto.
 * @returns Valor acotado.
 */
function clamp(value, max) {
  return Math.max(-max, Math.min(max, value));
}

/**
 * Hook de inclinación para la credencial.
 * @returns `ref` para el elemento, `style` con `rotateX`/`rotateY`, manejadores de puntero y estado del giroscopio
 *   (`gyro`: `"off" | "needs-permission" | "on" | "denied"`) con `requestGyro` para iOS.
 */
export function useCardTilt() {
  const reducedMotion = useReducedMotion();
  const ref = useRef(null);
  const rotateX = useSpring(useMotionValue(0), SPRING);
  const rotateY = useSpring(useMotionValue(0), SPRING);
  const [gyro, setGyro] = useState("off");
  const [coarse, setCoarse] = useState(false);

  const reset = useCallback(() => {
    rotateX.set(0);
    rotateY.set(0);
  }, [rotateX, rotateY]);

  // Detecta pantallas táctiles y si el navegador pide permiso para leer la orientación (iOS 13+).
  useEffect(() => {
    if (reducedMotion || typeof window === "undefined" || !("DeviceOrientationEvent" in window)) return;
    const isCoarse = window.matchMedia("(pointer: coarse)").matches;
    setCoarse(isCoarse);
    if (!isCoarse) return;
    setGyro(typeof window.DeviceOrientationEvent.requestPermission === "function" ? "needs-permission" : "on");
  }, [reducedMotion]);

  // Escucha el giroscopio solo con permiso y mientras la tarjeta es visible, para no gastar batería.
  useEffect(() => {
    if (reducedMotion || gyro !== "on" || !ref.current) return undefined;
    let baseline = null;
    let visible = false;

    function handleOrientation(event) {
      if (!visible || event.beta === null || event.gamma === null) return;
      // La primera lectura fija la postura natural con la que se sostiene el móvil.
      baseline ??= { beta: event.beta, gamma: event.gamma };
      rotateX.set(clamp(-(event.beta - baseline.beta) / 4, MAX_TILT));
      rotateY.set(clamp((event.gamma - baseline.gamma) / 4, MAX_TILT));
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (!visible) {
        baseline = null;
        reset();
      }
    });
    observer.observe(ref.current);
    window.addEventListener("deviceorientation", handleOrientation);
    return () => {
      observer.disconnect();
      window.removeEventListener("deviceorientation", handleOrientation);
      reset();
    };
  }, [gyro, reducedMotion, reset, rotateX, rotateY]);

  /** Pide permiso de orientación en iOS; debe llamarse desde un gesto (clic o toque). */
  const requestGyro = useCallback(async () => {
    try {
      const answer = await window.DeviceOrientationEvent.requestPermission();
      setGyro(answer === "granted" ? "on" : "denied");
    } catch {
      setGyro("denied");
    }
  }, []);

  function onPointerMove(event) {
    if (reducedMotion || coarse || event.pointerType !== "mouse" || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    rotateX.set(clamp(-y * 2 * MAX_TILT, MAX_TILT));
    rotateY.set(clamp(x * 2 * MAX_TILT, MAX_TILT));
  }

  return {
    ref,
    // Siempre el mismo objeto para que servidor y cliente pinten igual; con movimiento reducido los valores quedan a 0.
    style: { rotateX, rotateY, transformPerspective: 900 },
    handlers: { onPointerMove, onPointerLeave: reset },
    gyro,
    requestGyro,
  };
}
