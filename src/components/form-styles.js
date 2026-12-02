// Los botones comparten una respuesta táctil: color y elevación con `ease-astra` y una ligera compresión al
// pulsar. La compresión solo usa `transform`, no altera el tamaño del objetivo táctil (mín. 48 px).
const buttonClass =
  "inline-flex min-h-12 max-w-full cursor-pointer items-center justify-center gap-2 justify-self-start rounded-[4px] border px-5 py-2.5 text-center font-display text-[0.79rem] leading-snug uppercase no-underline transition-[color,background-color,border-color,box-shadow,transform] duration-200 ease-astra motion-safe:active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-60 disabled:active:scale-100";

export const primaryButtonClass =
  buttonClass + " border-brand-primary bg-brand-primary text-brand-surface hover:border-brand-ink hover:bg-brand-ink hover:text-brand-surface";

export const secondaryButtonClass =
  buttonClass + " border-brand-primary bg-brand-surface text-brand-primary hover:bg-brand-panel hover:text-brand-ink";

export const accentButtonClass =
  buttonClass + " border-brand-accent bg-brand-accent text-brand-ink hover:border-brand-surface hover:bg-brand-surface";

export const inputClass =
  "min-h-12 w-full min-w-0 rounded-[4px] border border-brand-control bg-brand-surface px-3 py-2.5 font-normal text-brand-ink placeholder:text-brand-ink/45 placeholder:italic transition-[border-color,box-shadow,background-color] duration-200 ease-astra hover:border-brand-primary focus:border-brand-primary focus:shadow-[0_0_0_4px_rgb(76_82_179/0.14)]";

// Acciones que borran, archivan, revocan o desactivan: contorno en tinta (no azul) para separarlas de las acciones
// normales sin introducir un color ajeno a la paleta. Se acompañan de `ConfirmSubmitButton` y de un texto de
// consecuencia visible.
export const dangerButtonClass =
  buttonClass + " border-brand-ink bg-transparent text-brand-ink underline-offset-4 hover:bg-brand-ink hover:text-brand-surface";

// Variante compacta para filas de gestión densas (40 px de alto, por encima del mínimo táctil de 24 px).
export const compactButtonClass = " min-h-10 px-3 py-1.5 text-[0.7rem]";
