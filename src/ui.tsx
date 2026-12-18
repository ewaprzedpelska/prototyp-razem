import type { ReactNode } from 'react';
import { content, type Title } from './content';

// One line-icon family: 24px grid, 2px stroke, round caps and joins.
export type IconName =
  | 'arrowLeft'
  | 'arrowRight'
  | 'pencil'
  | 'check'
  | 'plus'
  | 'receipt'
  | 'wave'
  | 'close';

const paths: Record<IconName, ReactNode> = {
  arrowLeft: <path d="M19 12H5m6-6-6 6 6 6" />,
  arrowRight: <path d="M5 12h14m-6-6 6 6-6 6" />,
  pencil: <path d="M4 20h4L19 9l-4-4L4 16v4Zm10-14 4 4" />,
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  plus: <path d="M12 5v14M5 12h14" />,
  receipt: (
    <>
      <path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3Z" />
      <path d="M9 8h6M9 12h6" />
    </>
  ),
  wave: <path d="M3 12c2-4 4-4 6 0s4 4 6 0 4-4 6 0" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
};

export function Icon({ name, size = 24 }: { name: IconName; size?: number }) {
  return (
    <svg
      className="rz-icon"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {paths[name]}
    </svg>
  );
}

export function Avatar({ who, size = 'md' }: { who: 'me' | 'dad'; size?: 'sm' | 'md' | 'lg' }) {
  return (
    <span className={`rz-av rz-av--${who} rz-av--${size}`} aria-hidden="true">
      {content.people[who].initial}
    </span>
  );
}

export function AvatarPair({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  return (
    <span className="rz-avpair" role="img" aria-label={content.ui.bothAvatars}>
      <Avatar who="me" size={size} />
      <Avatar who="dad" size={size} />
    </span>
  );
}

export function Logo() {
  return (
    <span className="rz-logo">
      {content.brand.name}
      <sup>{content.brand.mark}</sup>
    </span>
  );
}

export function Heading({
  title,
  as: Tag = 'h1',
  className = '',
  id,
}: {
  title: Title;
  as?: 'h1' | 'h2';
  className?: string;
  id?: string;
}) {
  return (
    <Tag className={`rz-h1 ${className}`} id={id}>
      {title.main}
      {title.em && (
        <>
          {' '}
          <em>{title.em}</em>
        </>
      )}
    </Tag>
  );
}

// Soft blurred gradient blob used behind headings and tiles.
export function Blob({ variant }: { variant: string }) {
  return <span className={`rz-blob rz-blob--${variant}`} aria-hidden="true" />;
}
