import { type RefObject, useEffect } from 'react';

export function useDismiss(
  containerRef: RefObject<HTMLElement | null>,
  onDismiss: () => void,
  isActive: boolean,
) {
  useEffect(() => {
    if (!isActive) {
      return;
    }

    function handlePointerDown(event: PointerEvent) {
      const isOutside =
        event.target instanceof Node && !containerRef.current?.contains(event.target);
      if (isOutside) {
        onDismiss();
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onDismiss();
      }
    }

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [containerRef, onDismiss, isActive]);
}
