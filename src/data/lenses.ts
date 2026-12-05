import type { LENS_KEYS } from '../content.config';

export type LensKey = (typeof LENS_KEYS)[number];

interface Lens {
  key: LensKey;
  /** Full name, used on Home and the Projects filter. */
  name: string;
  /** Short name on chips. */
  chip: string;
  /** CSS custom property suffix in global.css (--c-<token>, -ink, -tint, -soft). */
  token: 'analytics' | 'data' | 'strategy';
  num: string;
  blurb: string;
  /** Hand-labelled links under the lens on Home (Main.html). */
  homeLinks: { label: string; slug: string }[];
}

export const LENSES: Record<LensKey, Lens> = {
  analytics: {
    key: 'analytics',
    name: 'Analytics',
    chip: 'Analytics',
    token: 'analytics',
    num: '01',
    blurb: 'Experiments, forecasting and machine learning on real and public data.',
    homeLinks: [
      { label: 'A/B Testing', slug: 'ab-testing' },
      { label: 'NASA Turbofan RUL', slug: 'nasa-turbofan-rul' },
      { label: 'Dilution Forecasting', slug: 'disney-dilution-forecasting' },
      { label: 'Housing Market', slug: 'california-housing' },
      { label: '4M Buy vs. Grow', slug: '4m-color-nursery' },
      { label: 'EY-Parthenon', slug: 'ey-parthenon' },
    ],
  },
  'data-engineering': {
    key: 'data-engineering',
    name: 'Data Engineering',
    chip: 'Data Eng',
    token: 'data',
    num: '02',
    blurb: 'Pipelines, containerized jobs and internal tools that keep data current.',
    homeLinks: [
      { label: 'Fraud Data Pipeline', slug: 'disney-fraud-pipeline' },
      { label: 'Dilution Forecasting App', slug: 'disney-dilution-forecasting' },
      { label: 'Housing on Kubernetes', slug: 'california-housing' },
    ],
  },
  strategy: {
    key: 'strategy',
    name: 'Strategy',
    chip: 'Strategy',
    token: 'strategy',
    num: '03',
    blurb: 'Case competitions and consulting, from messy question to recommendation.',
    homeLinks: [
      { label: 'EY-Parthenon, 1st of 40', slug: 'ey-parthenon' },
      { label: 'Bain, 3rd of 43', slug: 'bain' },
      { label: 'Anchor, 1st place', slug: 'anchor' },
      { label: '4M Account Cohorts', slug: '4m-color-nursery' },
    ],
  },
};

export const LENS_ORDER: LensKey[] = ['analytics', 'data-engineering', 'strategy'];
