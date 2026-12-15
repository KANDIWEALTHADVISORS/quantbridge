import type { IpProtocol, PricingPlan, TermMonths, TermOption } from '@/types';

/**
 * Every commercial number the site shows lives here.
 * Nothing in a component may hard-code a rupee figure.
 */
export const pricingConfig = {
  currency: 'INR',
  currencySymbol: '₹',
  gstPercent: 18,
  /** Maximum IPs allowed in a single checkout order (no 5-IP account cap). */
  perOrderMaxIps: 20,
  /** Illustrative stock per protocol shown when handling low-stock checks cleanly. */
  availableStockIps: {
    ipv4: 18,
    ipv6: 40,
  },
  /** Single-invoice PAN threshold (including 18% GST). */
  panThresholdInr: 200_000,
  /** One broker is included with every IP. */
  includedBrokers: 1,
  /** Each additional broker on the same IP (₹50/month + GST, prorated mid-term). */
  extraBrokerMonthlyInr: 50,
  /** Switching a broker on an existing IP (₹50/month prorated, once a day per IP). */
  brokerSwitchFeeInr: 50,
  /** Days before expiry that the dashboard shows the "Expiring soon" badge. */
  expiringSoonDays: 7,
  /** Grace window after expiry in which the same IP can still be renewed. */
  graceDays: 3,
  /** Reminder schedule: 7, 3 and 1 day before expiry. */
  reminderDaysBeforeExpiry: [7, 3, 1],
} as const;

export const terms: TermOption[] = [
  { months: 1, label: '1 month', discountPercent: 0 },
  { months: 3, label: '3 months', discountPercent: 0 },
  { months: 6, label: '6 months', discountPercent: 0 },
  { months: 12, label: '12 months', discountPercent: 0 },
];

export const defaultTermMonths: TermMonths = 1;

const sharedFeatures = ['Used only by you', '1 broker included', 'Ready in minutes', 'GST invoice'];

export const plans: PricingPlan[] = [
  {
    id: 'ipv4',
    name: 'IPv4 static IP',
    monthlyInr: 350,
    tagline: 'The standard choice. Pick this if you’re not sure.',
    features: sharedFeatures,
    cta: 'Get IPv4',
    variant: 'standard',
  },
  {
    id: 'ipv6',
    name: 'IPv6 static IP',
    monthlyInr: 150,
    tagline: 'Costs less. Pick this if your broker supports IPv6.',
    features: sharedFeatures,
    cta: 'Get IPv6',
    variant: 'mint',
  },
];

export function getPlan(protocol: IpProtocol): PricingPlan {
  const plan = plans.find((p) => p.id === protocol);
  if (!plan) throw new Error(`Unknown plan: ${protocol}`);
  return plan;
}

export function getTerm(months: TermMonths): TermOption {
  const term = terms.find((t) => t.months === months);
  if (!term) throw new Error(`Unknown term: ${months}`);
  return term;
}
