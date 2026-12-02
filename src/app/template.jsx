/** @file Plantilla de App Router: monta la envolvente animada y conserva el shell institucional entre cambios. */
import { RouteMotion } from "../components/app-motion";

/**
 * Next.js remonta la plantilla al cambiar su segmento; RouteMotion también observa el pathname para
 * cubrir navegaciones entre subrutas del mismo segmento sin animar cambios de filtros en la URL.
 * @param props.children Contenido de la página actual.
 * @returns Ruta visible y animada respetando las preferencias del usuario.
 */
export default function Template({ children }) {
  return <RouteMotion>{children}</RouteMotion>;
}
