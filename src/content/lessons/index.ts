import type { ComponentType } from "react";

/**
 * Written lessons, keyed by lesson slug (see src/content/syllabus.ts).
 * Example:
 *   "mechanics-1": () => import("./mechanics-1.mdx"),
 * Lessons not listed here render the placeholder template.
 */
export const LESSON_BODIES: Record<string, () => Promise<{ default: ComponentType }>> = {
  "positional-1": () => import("./positional-1.mdx"),
  "positional-2": () => import("./positional-2.mdx"),
  "positional-3": () => import("./positional-3.mdx"),
  "positional-4": () => import("./positional-4.mdx"),
  "positional-5": () => import("./positional-5.mdx"),
  "positional-6": () => import("./positional-6.mdx"),
  "positional-7": () => import("./positional-7.mdx"),
  "positional-8": () => import("./positional-8.mdx"),
  "positional-9": () => import("./positional-9.mdx"),
  "cosmology-1": () => import("./cosmology-1.mdx"),
  "cosmology-2": () => import("./cosmology-2.mdx"),
  "cosmology-3": () => import("./cosmology-3.mdx"),
};
