import { RefObject, useEffect } from 'react';

/**
 * Hook to handle click outside a component.
 *
 * @param refs RefObject or array of RefObjects representing DOM elements
 * @param onClickOutside Callback function to execute when a click occurs outside the component
 * @param ignoreRightClick Boolean to indicate whether to ignore right-click events
 *
 * @example
 * const ref = useRef<HTMLDivElement>(null);
 *
 * useClickOutside(ref, () => {
 *  console.log('Clicked outside');
 * });
 *
 * @example
 * const refs = [useRef<HTMLDivElement>(null), useRef<HTMLDivElement>(null)];
 *
 * useClickOutside(refs, () => {
 *  console.log('Clicked outside');
 * });
 */
export const useClickOutside = (
  refs: RefObject<HTMLElement>[] | RefObject<HTMLElement>,
  onClickOutside: (e: MouseEvent) => void,
  ignoreRightClick: boolean = false,
) => {
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      // Check if it's a right-click event and whether to ignore it
      if (ignoreRightClick && event.button === 2) {
        return;
      }

      // Check if the click occurred outside any of the refs
      if (Array.isArray(refs)) {
        if (!refs.some((ref) => ref.current && ref.current.contains(event.target as Node))) {
          onClickOutside(event);
        }
      } else {
        // Single ref case
        if (refs.current && !refs.current.contains(event.target as Node)) {
          onClickOutside(event);
        }
      }
    };

    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [onClickOutside, refs, ignoreRightClick]);
};
