import { RefObject, useEffect } from 'react';

/**
 * Hook to handle click outside a component.
 *
 * @param refs
 * @param onClickOutside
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
) => {
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (Array.isArray(refs)) {
        // Check if the click occurred outside any of the refs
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

    document.addEventListener('click', handleClickOutside);

    return () => {
      document.removeEventListener('click', handleClickOutside);
    };
  }, [onClickOutside, refs]);
};
