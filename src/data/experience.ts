/**
 * Experience on Home, newest first. Copy is verbatim from Main.html and the
 * resume. `tools` is optional; entries without it show no tools line.
 */
export interface Job {
  when: string;
  org: string;
  role: string;
  /** Shown in small mono under the role, like the resume's job headers. */
  tools?: string[];
  did: string;
}

export const EXPERIENCE: Job[] = [
  {
    when: 'June 2026 to Present',
    org: 'Disney Cruise Line',
    role: 'Revenue Analytics and Insights Intern',
    tools: ['Python', 'SQL', 'Snowflake', 'Oracle', 'Tableau', 'Streamlit', 'XGBoost', 'dbt'],
    did: 'Built a dilution forecasting app for 8 ships and a team of 30, automated a manual fraud reporting process, and rebuilt a weekly batch load that recovered 500K+ guest records.',
  },
  {
    when: 'Oct 2025 to Present',
    org: '180 Degrees Consulting',
    role: 'Team Lead, UC Irvine',
    did: "ROI and retention models across 5+ client projects, including a homepage redesign that helped lift a nonprofit's annual donations 23%.",
  },
  {
    when: 'May 2024 to Aug 2025',
    org: '4M Color Nursery',
    role: 'Data Analyst Intern',
    tools: ['SQL (PostgreSQL)', 'Excel', 'HubSpot'],
    did: 'A buy vs. grow framework from 7 years of sales that cut procurement costs 10%+, and a cohort analysis that lifted sales from lapsed accounts 13%+.',
  },
];
