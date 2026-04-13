const TRIGGERS = [
  'Work Stress',
  'Traffic',
  'Family Conflict',
  'Financial Pressure',
  'Sleep Deprivation',
  'Loneliness',
  'Health Issues',
  'Social Media',
  'Rejection',
  'Unfair Treatment',
  'Noise',
  'Crowds',
  'Interruptions',
  'Feeling Disrespected',
  'Perfectionism',
  'Overwhelm',
  'Hunger',
  'Physical Pain',
  'Comparison',
  'Loss of Control',
] as const;

export type Trigger = (typeof TRIGGERS)[number];

export default TRIGGERS;
