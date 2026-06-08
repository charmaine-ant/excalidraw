import throttle from "lodash.throttle";
import { useEffect } from "react";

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
      // Persist the final scroll position before the throttled handler is
      // cancelled, so that remounting (e.g. after the sidebar closes on
      // library item insertion) restores the correct position.
      setScrollPosition(element.scrollTop);
      handleScroll.cancel();
      element.removeEventListener("scroll", handleScroll);
    };
  }, [elementRef, setScrollPosition]);

  return scrollPosition;
};
