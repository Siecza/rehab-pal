import { useSyncExternalStore } from "react";

const getSnapshot = () => {
  if (typeof document === "undefined") {
    return false;
  }

  return document.documentElement.hasAttribute("data-reduce-motion");
};

const getServerSnapshot = () => false;

const subscribe = (callback: () => void) => {
  if (typeof document === "undefined") {
    return () => {};
  }

  const root = document.documentElement;

  const observer = new MutationObserver(() => {
    callback();
  });

  observer.observe(root, {
    attributes: true,
    attributeFilter: ["data-reduce-motion"],
  });

  return () => observer.disconnect();
};

export function useAppReducedMotion() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
