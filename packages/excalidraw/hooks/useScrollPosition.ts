import throttle from "lodash.throttle";
import { useCallback, useEffect } from "react";

import { atom, useAtom } from "../editor-jotai";

const scrollPositionAtom = atom<number>(0);

export const useScrollPosition = <T extends HTMLElement>(
  elementRef: React.RefObject<T | null>,
) => {
  const [scrollPosition, setScrollPosition] = useAtom(scrollPositionAtom);

  useEffect(() => {
    const { current: element } = elementRef;
    if (!element) {
      return;
    }

    const handleScroll = throttle(() => {
      const { scrollTop } = element;
      setScrollPosition(scrollTop);
    }, 200);

    element.addEventListener("scroll", handleScroll);

    return () => {
      handleScroll.cancel();
      element.removeEventListener("scroll", handleScroll);
    };
  }, [elementRef, setScrollPosition]);

  // Bypass the throttle to immediately persist the current scroll position.
  // Call this before any action that may cause a re-render or remount so the
  // mount-restore effect has an up-to-date value.
  const saveScrollPosition = useCallback(() => {
    const { current: element } = elementRef;
    if (element) {
      setScrollPosition(element.scrollTop);
    }
  }, [elementRef, setScrollPosition]);

  return { scrollPosition, saveScrollPosition };
};
