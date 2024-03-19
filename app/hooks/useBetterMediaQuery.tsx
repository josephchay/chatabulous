import { useEffect, useState } from "react";

/**
 * Custom hook to handle media queries with better hydration support.
 *  * Modified from link below
 *  * @see https://observablehq.com/@werehamster/avoiding-hydration-mismatch-when-using-react-hooks
 * @param mediaQueryString - The media query string to match.
 * @returns boolean - Indicates whether the media query matches the current viewport.
 */
export default function useBetterMediaQuery(mediaQueryString: string): boolean | null {
  const [matches, setMatches] = useState<boolean | null>(null);

  useEffect(() => {
    const mediaQueryList = window.matchMedia(mediaQueryString);
    const listener = () => setMatches(!!mediaQueryList.matches);
    listener();
    mediaQueryList.addEventListener("change", listener);
    return () => mediaQueryList.removeEventListener("change", listener);
  }, [mediaQueryString]);

  return matches;
}
