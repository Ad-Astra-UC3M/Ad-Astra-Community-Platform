"use client";

/**
 * @file Rejilla de accesos directos del inicio (`/home`) con iconos Hugeicons animados al pasar
 * el puntero o pulsar el acceso mediante `@animate-ui/react/icons`.
 */

import { AnimateIcon } from "@animate-ui/react/icons";
import { ArrowRight01Icon } from "@hugeicons/core-free-icons";
import Link from "next/link";
import { Bookmark01 } from "./animate-ui/icons/hugeicons/bookmark-01";
import { DashboardSquare01 } from "./animate-ui/icons/hugeicons/dashboard-square-01";
import { QrCode } from "./animate-ui/icons/hugeicons/qr-code";
import { Rocket01 } from "./animate-ui/icons/hugeicons/rocket-01";
import { User } from "./animate-ui/icons/hugeicons/user";
import { PortalIcon } from "./portal-ui";

const studentShortcuts = [
  {
    href: "/qr-card",
    label: "Tarjeta QR",
    description: "Para validar tu asistencia",
    Icon: QrCode,
  },
  {
    href: "/opportunities",
    label: "Oportunidades",
    description: "Prácticas e investigación",
    Icon: Rocket01,
  },
  {
    href: "/bookmarks",
    label: "Mis marcadores",
    description: "Oportunidades guardadas",
    Icon: Bookmark01,
  },
  {
    href: "/profile",
    label: "Mi perfil",
    description: "Datos y preferencias",
    Icon: User,
    highlighted: true,
  },
];

const adminShortcut = {
  href: "/admin",
  label: "Panel de gestión",
  description: "Herramientas de administración",
  Icon: DashboardSquare01,
  highlighted: true,
};

/**
 * Renderiza la lista de tarjetas de acceso directo del portal con microelevación y animación del icono
 * en interacción manteniendo compatibilidad con `prefers-reduced-motion`.
 * @param props Propiedades de configuración de la rejilla.
 * @param props.showAdmin Activa la tarjeta adicional hacia `/admin` para cuentas con capacidades.
 * @returns Lista `<ul>` con tarjetas enlazadas a los módulos principales.
 */
export function HomeShortcuts({ showAdmin = false }) {
  const shortcuts = showAdmin ? [...studentShortcuts, adminShortcut] : studentShortcuts;

  return (
    <ul className="grid grid-cols-1 gap-2.5 min-[480px]:grid-cols-2 sm:gap-3">
      {shortcuts.map(({ href, label, description, Icon, highlighted }, index) => (
        <li
          key={href}
          className="min-w-0 motion-safe:animate-[astra-rise_0.7s_var(--ease-astra)_both]"
          style={{ animationDelay: `${0.25 + index * 0.06}s` }}
        >
          <AnimateIcon animateOnHover animateOnTap completeOnStop asChild>
            <Link
              href={href}
              className={
                "group/shortcut grid h-full min-h-[5.2rem] grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2.5 rounded-sm border border-brand-line border-s-4 border-s-brand-primary p-3.5 text-brand-ink no-underline transition-all duration-200 ease-astra hover:border-brand-primary hover:bg-brand-panel hover:shadow-[0_10px_24px_-16px_rgb(47_51_103/0.6)] active:scale-[0.985] motion-safe:hover:-translate-y-0.5 motion-reduce:transform-none sm:p-4 " +
                (highlighted ? "bg-brand-soft/30" : "bg-brand-surface")
              }
            >
              <Icon size={20} strokeWidth={1.8} className="shrink-0 text-brand-primary" aria-hidden="true" focusable="false" />
              <span className="grid gap-0.5">
                <strong className="underline underline-offset-4">{label}</strong>
                <span className="text-[0.92rem]">{description}</span>
              </span>
              <PortalIcon
                icon={ArrowRight01Icon}
                className="text-brand-primary transition-transform duration-200 ease-astra group-hover/shortcut:translate-x-0.5 motion-reduce:transform-none"
              />
            </Link>
          </AnimateIcon>
        </li>
      ))}
    </ul>
  );
}
