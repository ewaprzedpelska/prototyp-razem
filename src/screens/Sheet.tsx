import { useEffect, useRef, type ReactNode } from 'react';

// Bottom sheet with a scrim. Moves focus inside on open, closes on Escape.
export function Sheet({
  labelledBy,
  onClose,
  children,
  className = '',
}: {
  labelledBy: string;
  onClose: () => void;
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    ref.current?.focus();
    return () => previous?.focus?.();
  }, []);

  return (
    <>
      <div className="rz-scrim" onClick={onClose} aria-hidden="true" />
      <section
        ref={ref}
        className={`rz-sheet ${className}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
        tabIndex={-1}
        onKeyDown={(e) => {
          if (e.key === 'Escape') onClose();
        }}
      >
        <span className="rz-sheet__grabber" aria-hidden="true" />
        {children}
      </section>
    </>
  );
}
