"use client";

/**
 * @file Icono animado de marcador (`Bookmark01`). Usa las primitivas de `@animate-ui/react/icons`
 * (mismo contexto, variantes y respeto al movimiento reducido que el resto) con el dibujo
 * `Bookmark01Icon` de `@hugeicons/core-free-icons` (licencia MIT, © 2025 Hugeicons).
 */

import { getVariants, IconWrapper, useAnimateIconContext } from "@animate-ui/react/icons";
import { motion } from "motion/react";

const bookmarkPath =
  "M4.5 18.212V8.23515C4.5 5.53157 4.5 4.17979 5.32376 3.33989C6.14752 2.5 7.47335 2.5 10.125 2.5H13.875C16.5267 2.5 17.8525 2.5 18.6762 3.33989C19.5 4.17979 19.5 5.53158 19.5 8.23515V18.212C19.5 20.1274 19.5 21.0852 18.8987 21.4076C18.2975 21.7301 17.5234 21.1875 15.9753 20.1024L14.1245 18.805C13.0964 18.0843 12.5824 17.724 12 17.724C11.4176 17.724 10.9036 18.0843 9.87552 18.805L8.02469 20.1024C6.47657 21.1875 5.70252 21.7301 5.10126 21.4076C4.5 21.0852 4.5 20.1274 4.5 18.212Z";

export const animations = {
  default: {
    ribbon: {
      initial: { scaleY: 1, y: 0 },
      animate: {
        scaleY: [1, 1.08, 0.96, 1],
        y: [0, 1.2, -0.6, 0],
        transition: { duration: 0.48, ease: "easeInOut" },
      },
    },
  },
};

/**
 * Trazo SVG del marcador conectado al contexto de animación de Animate UI.
 * @param props Propiedades geométricas y atributos SVG del icono.
 * @returns Icono SVG animado del marcador.
 */
function IconComponent({ size, ...props }) {
  const { controls } = useAnimateIconContext();
  const variants = getVariants(animations);

  return (
    <motion.svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <motion.path
        d={bookmarkPath}
        style={{ transformBox: "fill-box", transformOrigin: "top center" }}
        variants={variants.ribbon}
        initial="initial"
        animate={controls}
      />
    </motion.svg>
  );
}

/**
 * Icono de marcador que responde a `AnimateIcon` o a la propiedad `animate`.
 * @param props Propiedades de Animate UI (`size`, `animate`, `animateOnHover`…) y SVG.
 * @returns Envuelto `IconWrapper` del marcador animado.
 */
export function Bookmark01(props) {
  return <IconWrapper icon={IconComponent} {...props} />;
}
