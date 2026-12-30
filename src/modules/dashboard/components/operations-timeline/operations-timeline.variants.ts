/**
 * IMPORTS
 */
import { tv } from "tailwind-variants";

const operationsTimelineVariants = tv({
  slots: {
    aside: "flex flex-wrap items-center gap-4",
    filter: "w-44",
    live: "flex items-center gap-2 text-xs text-muted",
    liveDot: "size-2 animate-pulse rounded-full bg-success",
    // Feed: um post abaixo do outro, na largura toda do card.
    feed: "flex w-full flex-col gap-3",
    empty: "rounded-brand border border-dashed border-border px-6 py-10 text-center text-sm text-muted",
    skeletonPost: "flex flex-col gap-3 rounded-brand-lg border border-border p-4",
    skeletonHeader: "flex items-center gap-3",
    skeletonAvatar: "size-9 shrink-0 rounded-full",
    skeletonAuthor: "h-4 w-1/3",
    skeletonCaption: "h-4 w-2/3",
    footer: "mt-6 flex justify-center",
  },
});

// Post compacto: quem fez (com o selo da ação) e a legenda, sobre um fundo suave na cor da ação.
const timelinePostCardVariants = tv({
  slots: {
    root: "flex flex-col gap-3 rounded-brand-lg border border-border bg-surface p-4",
    header: "flex items-center gap-3",
    avatar:
      "flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-primary/15 text-xs font-semibold text-primary ring-2 ring-avatar-border",
    avatarImage: "size-full object-cover",
    identity: "flex min-w-0 flex-1 flex-col",
    author: "truncate text-sm font-semibold text-text",
    time: "text-xs text-muted",
    badge: "flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium",
    caption: "flex flex-col gap-1",
    description: "text-sm text-text",
    descriptionAuthor: "font-semibold",
    detail: "line-clamp-2 text-xs text-muted",
    // Início, fim e duração da atividade, lado a lado.
    period: "grid grid-cols-3 gap-3 rounded-brand border border-border bg-background/60 px-3 py-2",
    periodItem: "flex min-w-0 flex-col gap-0.5",
    periodLabel: "text-[11px] uppercase tracking-wide text-muted",
    periodValue: "truncate text-xs font-medium text-text tabular-nums",
    periodValueOngoing: "truncate text-xs font-medium text-info",
  },
  variants: {
    tom: {
      primary: {
        root: "bg-[radial-gradient(120%_140%_at_0%_0%,color-mix(in_oklab,var(--brand-primary)_12%,transparent),transparent_60%)]",
        badge: "border-primary/30 bg-primary/15 text-primary",
      },
      info: {
        root: "bg-[radial-gradient(120%_140%_at_0%_0%,color-mix(in_oklab,var(--brand-info)_12%,transparent),transparent_60%)]",
        badge: "border-info/30 bg-info/15 text-info",
      },
      success: {
        root: "bg-[radial-gradient(120%_140%_at_0%_0%,color-mix(in_oklab,var(--brand-success)_12%,transparent),transparent_60%)]",
        badge: "border-success/30 bg-success/15 text-success",
      },
      warning: {
        root: "bg-[radial-gradient(120%_140%_at_0%_0%,color-mix(in_oklab,var(--brand-warning)_12%,transparent),transparent_60%)]",
        badge: "border-warning/30 bg-warning/15 text-warning",
      },
      danger: {
        root: "bg-[radial-gradient(120%_140%_at_0%_0%,color-mix(in_oklab,var(--brand-danger)_12%,transparent),transparent_60%)]",
        badge: "border-danger/30 bg-danger/15 text-danger",
      },
    },
  },
});

/**
 * EXPORTS
 */
export { operationsTimelineVariants, timelinePostCardVariants };
