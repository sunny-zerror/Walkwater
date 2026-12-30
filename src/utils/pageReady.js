import { useSyncExternalStore } from "react";

// Counts the pages that have become live (first load, or a skeleton replaced by the real page).
// Scroll reveals change the page's HTML, so they may only start after React has taken the page over.
let count = 0;
const listeners = new Set();

export const announcePage = () => {
  count += 1;
  listeners.forEach((listener) => listener());
};

const subscribe = (listener) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

export const usePageCount = () => useSyncExternalStore(subscribe, () => count, () => 0);
