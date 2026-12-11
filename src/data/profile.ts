/*
  Who the site is about. Contact details below are PLACEHOLDERS:
  replace every value marked "replace me" before sharing the site.
*/

export const profile = {
  name: 'Sagar Patidar',
  firstName: 'Sagar',
  lastName: 'Patidar',
  title: 'Full-Stack Developer',
  /** One line a client should remember. */
  pitch: 'I turn spreadsheets and paper routines into software your whole team runs on.',
  about:
    'Most of my work starts the same way: a business that has outgrown its spreadsheets. I build the system that replaces them, with roles, live updates and the rules the team already follows, then stay until it is the thing everyone opens in the morning.',
  contact: {
    email: 'hello@example.com', // replace me
    phone: '', // your phone number; hidden while this is empty
    github: '', // your GitHub URL; the link stays hidden while this is empty
    linkedin: '', // your LinkedIn URL; the link stays hidden while this is empty
  },
}

/** What a client can hire for. Each line is backed by projects on the page. */
export const services = [
  {
    name: 'Operations systems and ERP',
    detail: 'Purchase, store, quality, dispatch and accounts on one data plane, with roles and audit trails.',
  },
  {
    name: 'Spreadsheet migrations',
    detail: 'Off Sheets and Apps Script onto a real database, without stopping the business to do it.',
  },
  {
    name: 'Real-time queues and dashboards',
    detail: 'Token boards, live status screens and worker-fed analytics that update without a refresh.',
  },
  {
    name: 'Multi-tenant SaaS',
    detail: 'Tenant isolation, custom permissions, billing, tax and payroll rules as configuration.',
  },
  {
    name: 'AI-assisted internal tools',
    detail: 'Search, classification and enrichment pipelines that take the manual trawl out of a team’s day.',
  },
  {
    name: 'Stores, marketplaces and mobile apps',
    detail: 'Payments, payouts, courier integrations and React Native apps for both sides of a market.',
  },
]
