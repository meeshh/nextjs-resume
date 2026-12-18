import { gold, goldDark } from '@radix-ui/colors';
import { Theme } from 'edit-me/types/Config';
import { Metadata } from 'next';
import { LOGO_VARIANTS, LogoVariant } from 'src/components/Logo/variants';
import { getAccentColor, getNeutralColor } from 'src/helpers/colors';
import { fullName } from 'src/helpers/utils';

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

type Colorway = { name: string; frame: string; letters: string };

const colorways = (theme: Theme): Colorway[] => [
  {
    name: 'gold',
    frame: theme === Theme.Light ? gold.gold9 : goldDark.gold9,
    letters: theme === Theme.Light ? gold.gold11 : goldDark.gold11,
  },
  {
    name: 'accent',
    frame: getAccentColor(9, theme),
    letters: getNeutralColor(12, theme),
  },
];

function Mark({
  variant,
  size,
  frame,
  letters,
  favicon = false,
  showFrame = true,
}: {
  variant: LogoVariant;
  size: number;
  frame: string;
  letters: string;
  favicon?: boolean;
  showFrame?: boolean;
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 100"
      width={size}
      height={size}
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {showFrame && <path d={variant.frame} stroke={frame} strokeWidth={1.5} />}
      <path
        d={favicon ? variant.favicon : variant.monogram}
        stroke={letters}
        strokeWidth={favicon ? variant.faviconStrokeWidth : variant.strokeWidth}
      />
    </svg>
  );
}

function Cell({
  variant,
  theme,
  colorway,
}: {
  variant: LogoVariant;
  theme: Theme;
  colorway: Colorway;
}) {
  const bg = getNeutralColor(1, theme);
  const fg = getNeutralColor(12, theme);
  const muted = getNeutralColor(11, theme);
  return (
    <div style={{ background: bg, color: fg, padding: 16, width: 632 }}>
      <p style={{ fontSize: 12, color: muted, marginBottom: 12 }}>
        {theme} / {colorway.name}
      </p>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 16,
          marginBottom: 16,
        }}
      >
        <Mark variant={variant} size={36} {...colorway} />
        {[32, 16].map((px) => (
          <div
            key={px}
            style={{
              width: px,
              height: px,
              borderRadius: '50%',
              background: colorway.frame,
              display: 'flex',
            }}
          >
            <Mark
              variant={variant}
              size={px}
              frame={colorway.frame}
              letters={bg}
              favicon
              showFrame={false}
            />
          </div>
        ))}
      </div>
      <div
        style={{
          width: 600,
          height: 315,
          background: bg,
          border: `1px solid ${getNeutralColor(6, theme)}`,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: 48,
        }}
      >
        <Mark variant={variant} size={70} {...colorway} />
        <div style={{ marginTop: 24, fontSize: 44, fontWeight: 700 }}>
          {fullName}
        </div>
        <div style={{ marginTop: 8, fontSize: 18, color: muted }}>
          Professional Résumé
        </div>
      </div>
    </div>
  );
}

export default function LogoPreviewPage() {
  return (
    <main style={{ padding: 24, background: '#888' }}>
      {LOGO_VARIANTS.map((variant) => (
        <section key={variant.id} style={{ marginBottom: 48 }}>
          <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 12 }}>
            {variant.name} ({variant.id})
          </h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
            {[Theme.Light, Theme.Dark].flatMap((theme) =>
              colorways(theme).map((colorway) => (
                <Cell
                  key={`${theme}-${colorway.name}`}
                  variant={variant}
                  theme={theme}
                  colorway={colorway}
                />
              )),
            )}
          </div>
        </section>
      ))}
    </main>
  );
}
