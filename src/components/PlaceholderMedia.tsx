import { Camera, Film } from 'lucide-react';

type PlaceholderMediaProps = {
  label: string;
  alt: string;
  kind?: 'photo' | 'video';
  aspect?: string;
  tone?: 'forest' | 'sand' | 'river';
  className?: string;
  sublabel?: string;
  compact?: boolean;
};

/**
 * Clearly labelled placeholder frame until verified Riverbug Padas media is supplied.
 * Uses subtle topographic contour lines in the Sabah palette rather than stock imagery.
 */
export function PlaceholderMedia({
  label,
  alt,
  kind = 'photo',
  aspect = 'aspect-[4/3]',
  tone = 'forest',
  className = '',
  sublabel = 'Replace with verified Riverbug photo',
  compact = false,
}: PlaceholderMediaProps) {
  const styles =
    tone === 'sand'
      ? {
          bg: 'bg-[#E9DFC9]',
          line: 'stroke-[#183B32]/14',
          text: 'text-[#183B32]',
          muted: 'text-[#202824]/70',
          border: 'border-[#183B32]/18',
          iconWrap: 'bg-[#183B32]/8 text-[#183B32]',
        }
      : tone === 'river'
        ? {
            bg: 'bg-[#214D40]',
            line: 'stroke-[#F5F1E8]/14',
            text: 'text-[#F5F1E8]',
            muted: 'text-[#F5F1E8]/75',
            border: 'border-[#F5F1E8]/18',
            iconWrap: 'bg-[#F5F1E8]/10 text-[#D9C7A3]',
          }
        : {
            bg: 'bg-[#183B32]',
            line: 'stroke-[#D9C7A3]/16',
            text: 'text-[#F5F1E8]',
            muted: 'text-[#D9C7A3]/85',
            border: 'border-[#D9C7A3]/22',
            iconWrap: 'bg-[#F5F1E8]/10 text-[#D9C7A3]',
          };

  const Icon = kind === 'video' ? Film : Camera;
  const resolvedSublabel =
    kind === 'video' && sublabel === 'Replace with verified Riverbug photo'
      ? 'Replace with verified Riverbug video'
      : sublabel;

  return (
    <div
      role="img"
      aria-label={alt}
      className={`relative w-full overflow-hidden ${aspect} ${styles.bg} ${className}`}
    >
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 640 420"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <path
          d="M-40 310 C110 260, 190 360, 340 280 C470 210, 540 270, 690 210"
          className={styles.line}
          strokeWidth="1.5"
        />
        <path
          d="M-40 250 C100 190, 210 300, 360 220 C490 150, 550 205, 690 155"
          className={styles.line}
          strokeWidth="1.5"
        />
        <path
          d="M-40 190 C130 120, 240 245, 390 160 C510 95, 565 145, 690 100"
          className={styles.line}
          strokeWidth="1.5"
        />
        <path
          d="M-40 370 C130 330, 220 400, 380 340 C500 295, 580 340, 690 290"
          className={styles.line}
          strokeWidth="1.5"
        />
        <path
          d="M120 -20 C160 110, 40 180, 190 290 C310 380, 260 440, 300 470"
          className={styles.line}
          strokeWidth="1"
          strokeDasharray="6 8"
        />
      </svg>

      <div
        className={`relative z-10 flex h-full w-full flex-col items-center justify-center border border-dashed ${styles.border} text-center ${
          compact ? 'p-4' : 'p-6 sm:p-8'
        }`}
      >
        <div
          className={`mb-3 flex h-10 w-10 items-center justify-center rounded-full ${styles.iconWrap}`}
        >
          <Icon className="h-5 w-5" aria-hidden="true" />
        </div>
        <p
          className={`max-w-[28ch] font-medium tracking-tight ${
            compact ? 'text-xs sm:text-sm' : 'text-sm sm:text-base'
          } ${styles.text}`}
        >
          {label}
        </p>
        <p className={`mt-1.5 text-xs ${styles.muted}`}>{resolvedSublabel}</p>
      </div>
    </div>
  );
}
