"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

/** Like framer-motion's useReducedMotion, but always `false` on the first
    render. The server can't know the visitor's setting, so this keeps the
    first browser render identical to the server HTML (no hydration error),
    then switches to the plain version right after the page loads. */
export function useReducedMotionAfterMount() {
  const reduced = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted && !!reduced;
}
