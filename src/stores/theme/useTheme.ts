import { useDark, useToggle } from "@vueuse/core";

/**
 * Global Dark Mode state.
 * Centralized here so it can be shared across the config and components.
 */
export const isDark = useDark({
  selector: "html",
  attribute: "data-theme",
  valueDark: "dark",
  valueLight: "light",
  storageKey: "aastu-theme-preference",
});

export const toggleDark = useToggle(isDark);
