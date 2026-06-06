import throttle from "lodash.throttle";
import { useCallback, useEffect } from "react";

import { atom, useAtom } from "../editor-jotai";

const scrollPositionAtom = atom<number>(0);

export const useScrollPosition = <T extends HTMLElement>(
  elementRef: React.RefObject<T | null>,
) => {
  const [scrollPosition, setScrollPosition] = useAtom(scrollPositionAtom);

  const flushScrollPosition = useCallback(() => {
    const { current: element } = elementRef;
    if (element) {
      setScrollPosition(element.scrollTop);
    }
  }, [elementRef, setScrollPosition]);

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

  return { scrollPosition, flushScrollPosition };
};
