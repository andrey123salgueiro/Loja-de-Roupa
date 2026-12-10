import { useEffect, useRef, type RefObject } from 'react';

export function useDialogFocus(
  isOpen: boolean,
  containerRef: RefObject<HTMLElement | null>,
  autoFocusTarget = true
) {
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    previousFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    if (autoFocusTarget && containerRef.current) {
      const focusable = containerRef.current.querySelector<HTMLElement>(
        'input, button, a[href], select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      focusable?.focus();
    }

    return () => {
      previousFocusRef.current?.focus();
      previousFocusRef.current = null;
    };
  }, [isOpen, containerRef, autoFocusTarget]);
}
