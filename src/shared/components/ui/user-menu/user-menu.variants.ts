/**
 * IMPORTS
 */
import { tv } from "tailwind-variants";

const userMenuVariants = tv({
  slots: {
    root: "flex max-w-72 items-center gap-3",
    userInfo: "min-w-0 flex-1",
    userName: "truncate text-sm font-medium text-text",
    userDetail: "truncate text-xs text-muted",
    logout:
      "flex size-9 shrink-0 items-center justify-center rounded-brand text-muted transition-colors hover:bg-surface hover:text-danger disabled:opacity-50",
  },
});

const userAvatarVariants = tv({
  slots: {
    root: "group relative flex size-10 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-full border border-avatar-border bg-primary/15 text-xs font-semibold text-text focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-primary",
    image: "size-full object-cover",
    overlay:
      "absolute inset-0 flex items-center justify-center bg-background/70 text-text opacity-0 transition-opacity group-hover:opacity-100",
    input: "sr-only",
  },
  variants: {
    state: {
      idle: {},
      uploading: { overlay: "opacity-100", root: "cursor-wait" },
    },
  },
  defaultVariants: { state: "idle" },
});

/**
 * EXPORTS
 */
export { userAvatarVariants, userMenuVariants };
