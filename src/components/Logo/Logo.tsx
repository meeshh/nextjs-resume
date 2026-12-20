import { LETTER_WEIGHT, LETTERS_PATH } from './mark';

interface LogoProps {
  className?: string;
}

/** Decorative: whatever wraps it names it. Letters take `currentColor`. */
export const Logo: React.FC<LogoProps> = ({ className }) => (
  <svg aria-hidden className={className} viewBox="0 0 100 100">
    <path
      d={LETTERS_PATH}
      fill="currentColor"
      stroke="currentColor"
      strokeWidth={LETTER_WEIGHT.nav}
      strokeLinejoin="round"
    />
  </svg>
);
