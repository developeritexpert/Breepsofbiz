import { useRef } from "react";

/** Static ref helper retained for route wrappers without scroll-reveal animations. */
export function useReveal<T extends HTMLElement = HTMLElement>() {
  return useRef<T>(null);
}
