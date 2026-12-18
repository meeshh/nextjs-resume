/**
 * Candidate MB monograms for the logo-preview page. Stroked line art on a
 * 100×100 grid (fill none, round caps and joins). Removed once one is chosen.
 */
export type LogoVariant = {
  id: string;
  name: string;
  monogram: string;
  frame: string;
  favicon: string;
  strokeWidth: number;
  faviconStrokeWidth: number;
};

export const LOGO_VARIANTS: LogoVariant[] = [
  {
    id: 'v1',
    name: 'Diamond, shared stem',
    // M and B share one stem, drawn as a single line
    monogram:
      'M30 64V36L40 52L50 36V64V36H58C65 36 65 50 58 50H50H60C69 50 69 64 60 64H50',
    frame: 'M50 4L96 50L50 96L4 50Z',
    favicon:
      'M14 78V22L32 52L50 22V78V22H64C80 22 80 50 64 50H50H68C86 50 86 78 66 78H50',
    strokeWidth: 2.5,
    faviconStrokeWidth: 10,
  },
  {
    id: 'v2',
    name: 'Hexagon, B tucked into M',
    // B stem sits just inside the M's right leg so the two overlap
    monogram:
      'M20 68V32L36 54L52 32V68M46 28V72M46 28H62C74 28 74 49 62 49H46H64C78 49 78 72 62 72H46',
    frame: 'M50 5L89 27.5V72.5L50 95L11 72.5V27.5Z',
    favicon:
      'M12 76V24L30 52L48 24V76M42 22V78M42 22H62C80 22 80 50 62 50H42H64C84 50 84 78 62 78H42',
    strokeWidth: 2.5,
    faviconStrokeWidth: 8,
  },
  {
    id: 'v3',
    name: 'Circle, swept M with underline',
    monogram:
      'M26 66C26 52 26 40 28 34L40 56L52 34C54 40 54 52 54 66V34H62C72 34 72 49 62 49H54H64C75 49 75 66 62 66H54M30 76H72',
    // circle as two arcs
    frame: 'M4 50A46 46 0 0 1 96 50A46 46 0 0 1 4 50Z',
    favicon:
      'M14 76C14 56 14 38 16 24L33 54L50 24V76V24H64C80 24 80 50 64 50H50H68C86 50 86 76 66 76H50',
    strokeWidth: 2.2,
    faviconStrokeWidth: 9,
  },
];
