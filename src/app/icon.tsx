import { ImageResponse } from 'next/og';
import { LETTER_WEIGHT, LETTERS_PATH } from '../components/Logo/mark';
import { contrastColor } from '../helpers/colorContrast';
import { getAccentColor } from '../helpers/colors';

export const size = {
  width: 32,
  height: 32,
};
export const contentType = 'image/png';

export default function icon() {
  return new ImageResponse(
    <div tw="w-full h-full flex items-center justify-center">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 100 100"
        width="100%"
        height="100%"
      >
        <circle cx={50} cy={50} r={50} fill={getAccentColor(9)} />
        <path
          // shrink toward the centre so the letters sit inside the disc
          transform="translate(14 14) scale(0.72)"
          d={LETTERS_PATH}
          fill={contrastColor}
          stroke={contrastColor}
          strokeWidth={LETTER_WEIGHT.favicon}
          strokeLinejoin="round"
        />
      </svg>
    </div>,
    {
      ...size,
    },
  );
}
