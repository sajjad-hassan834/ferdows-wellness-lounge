import React, { useRef, useState } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface MagneticButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
  target?: string;
  rel?: string;
  ariaLabel?: string;
}

/**
 * Gentle magnetic hover on desktop pointers only.
 * Used exclusively for the primary Book button; respects prefers-reduced-motion.
 */
export function MagneticButton({
  children,
  href,
  onClick,
  className = '',
  target,
  rel,
  ariaLabel,
}: MagneticButtonProps) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLAnchorElement & HTMLButtonElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMove = (e: React.MouseEvent) => {
    if (reduced || !ref.current) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - (rect.left + rect.width / 2)) * 0.18;
    const y = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
    setOffset({ x, y });
  };

  const handleLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  const style: React.CSSProperties = reduced
    ? {}
    : {
        transform: `translate3d(${offset.x.toFixed(1)}px, ${offset.y.toFixed(1)}px, 0)`,
        transition: offset.x === 0 && offset.y === 0 ? 'transform 300ms cubic-bezier(0.22, 1, 0.36, 1)' : 'transform 120ms ease-out',
      };

  const sharedProps = {
    className,
    style,
    onMouseMove: handleMove,
    onMouseLeave: handleLeave,
    'aria-label': ariaLabel,
  };

  if (href) {
    return (
      <a ref={ref} href={href} target={target} rel={rel} {...sharedProps}>
        {children}
      </a>
    );
  }

  return (
    <button ref={ref} type="button" onClick={onClick} {...sharedProps}>
      {children}
    </button>
  );
}
