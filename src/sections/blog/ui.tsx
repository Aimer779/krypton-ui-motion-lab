import { useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import { Link } from 'react-router';

/* Shared easing — design.md "expo-ish" primary curve */
export const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const FONT = {
  anton: "'Anton', 'Arial Narrow', sans-serif",
  grotesk: "'Space Grotesk', 'Helvetica Neue', Arial, sans-serif",
  mono: "'IBM Plex Mono', 'SFMono-Regular', Menlo, monospace",
} as const;

export const COLORS = {
  black: '#000000',
  ink: '#0a0a0a',
  white: '#ffffff',
  blue: '#1a3cff',
  red: '#ff2a2a',
  cyan: '#00e5ff',
  g100: '#161616',
  g300: '#2b2b2b',
  g400: '#3a3a3a',
  g500: '#555555',
  g600: '#777777',
  g700: '#999999',
  g800: '#bbbbbb',
  hairline: 'rgba(255,255,255,0.12)',
} as const;

export const antonStyle: CSSProperties = { fontFamily: FONT.anton };
export const groteskStyle: CSSProperties = { fontFamily: FONT.grotesk };
export const monoStyle: CSSProperties = { fontFamily: FONT.mono };

/** PageLabel — mono 11px g700 flanked by two 24px hairlines (design.md 7.7) */
export function PageLabel({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-center gap-3">
      <span aria-hidden className="h-px w-6" style={{ background: COLORS.hairline }} />
      <span
        style={{ ...monoStyle, color: COLORS.g700 }}
        className="text-[11px] uppercase tracking-[0.05em]"
      >
        {children}
      </span>
      <span aria-hidden className="h-px w-6" style={{ background: COLORS.hairline }} />
    </div>
  );
}

type CapsuleButtonProps = {
  children: ReactNode;
  to?: string;
  onClick?: () => void;
  type?: 'button' | 'submit';
  busy?: boolean;
  disabled?: boolean;
  arrow?: boolean;
  className?: string;
};

/** CapsuleButton — design.md 7.4. Inverts on hover, scale .95 on tap, optional ↗ arrow. */
export function CapsuleButton({
  children,
  to,
  onClick,
  type = 'button',
  busy = false,
  disabled = false,
  arrow = false,
  className = '',
}: CapsuleButtonProps) {
  const cls = [
    'group inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border-[1.5px] px-9 py-3.5 text-[12px] font-bold uppercase tracking-[0.25em]',
    'transition-all blg-t250 ease-out active:scale-95',
    busy
      ? 'pointer-events-none border-dashed text-[#777777]'
      : 'border-solid text-white hover:bg-white hover:text-black',
    className,
  ].join(' ');
  const style: CSSProperties = {
    ...groteskStyle,
    borderColor: busy ? COLORS.g600 : COLORS.white,
  };
  const inner = (
    <>
      <span>{children}</span>
      {arrow && (
        <span
          aria-hidden
          className="-translate-x-1.5 opacity-0 transition-all blg-t250 group-hover:translate-x-0 group-hover:opacity-100"
        >
          ↗
        </span>
      )}
    </>
  );
  if (to && !busy && !disabled) {
    return (
      <Link to={to} className={cls} style={style} onClick={onClick}>
        {inner}
      </Link>
    );
  }
  return (
    <button type={type} onClick={onClick} disabled={disabled || busy} className={cls} style={style}>
      {inner}
    </button>
  );
}

/** Tag capsule — mono 10px, 1px g400 border, radius 999px, padding 5px 14px */
export function TagCapsule({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <span
      style={{ ...monoStyle, borderColor: COLORS.g400, color: COLORS.g700 }}
      className={`inline-flex items-center rounded-full border px-[14px] py-[5px] text-[10px] uppercase tracking-[0.05em] ${className}`}
    >
      {children}
    </span>
  );
}

type ImgWithFallbackProps = {
  src: string;
  alt: string;
  className?: string;
};

/** Image with design.md fallback: --ink panel + crosshair ornament if missing. */
export function ImgWithFallback({ src, alt, className = '' }: ImgWithFallbackProps) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center ${className}`}
        style={{ background: COLORS.ink }}
      >
        <span
          aria-hidden
          style={{ ...groteskStyle, color: COLORS.g400 }}
          className="select-none text-[16px] leading-none"
        >
          +
        </span>
      </div>
    );
  }
  return (
    <img
      src={src}
      alt={alt}
      draggable={false}
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
