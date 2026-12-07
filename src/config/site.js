/**
 * OpticTV — central business configuration.
 *
 * Every claim the website makes about the business is read from this file
 * (or ./pricing.js). `null` means "not confirmed yet": the UI hides the value
 * instead of guessing. Only enter facts that are true for OpticTV.
 */

export const site = {
  name: 'OpticTV',
  shortName: 'OpticTV',
  /** Other spellings people type into search (structured data, Google site name). */
  alternateNames: ['Optic TV', 'Optic IPTV', 'OpticTV IPTV', 'Optic TV IPTV', 'optictv.top'],
  /** Date of the last meaningful content update — used as the sitemap lastmod. */
  contentUpdated: '2026-12-07',
  /**
   * Search-engine ownership codes. Paste ONLY the content="…" value:
   *  - google: Search Console → HTML tag
   *  - bing:   Bing Webmaster Tools → msvalidate.01
   *  - yandex: Yandex Webmaster → meta tag
   */
  verification: { google: null, bing: null, yandex: null },
  legalName: null, // registered company name, once confirmed
  /** www is the canonical host. Never mix it with the bare domain. */
  url: 'https://www.optictv.top',
  locale: 'en',
  ogLocale: 'en_US',
  tagline: 'The best IPTV subscription for live sport, films and family TV in up to 4K.',
  description:
    'OpticTV (also written Optic TV or Optic IPTV) is an IPTV subscription for the USA, Canada and Europe with 50,000+ live channels, 200,000+ VOD movies and series, EPG, 1 to 3 screens and 24/7 WhatsApp support.',
  ogImage: '/og/optictv-share.png',
  themeColor: '#0e1014',

  contact: {
    whatsappE164: '+213552069874',
    whatsappDigits: '213552069874',
    email: null, // add a real support mailbox when one exists
  },

  social: [], // real profiles only, e.g. { name: 'Instagram', url: 'https://…' }
};

/**
 * Confirmed business facts. `null` = unconfirmed → hidden on the site.
 * Never fill these with estimates.
 */
export const facts = {
  channelCount: 50000,
  vodCount: 200000,
  serverUptime: '99.9%',
  maxQuality: '4K Ultra HD & Full HD',
  epgAvailable: true,
  catchUpAvailable: null,
  activationTime: null,
  supportHours: '24/7',
  paymentMethods: [],
  refundWindowDays: 5,
  freeTrial: true, // requested over WhatsApp
  jurisdiction: null,
  servingRegions: ['USA', 'Canada', 'Europe'],
};

/** Prefilled WhatsApp messages, by context. */
export const whatsappMessages = {
  general: 'Hi OpticTV, could you tell me more about your IPTV plans?',
  header: 'Hello OpticTV, I have a question before I order.',
  support: 'Hello OpticTV, I need a hand with my setup.',
  help: (topic) => `Hello OpticTV, I checked "${topic}" in your help centre and still need assistance.`,
  installation: (device) => `Hello OpticTV, please help me set up the service on my ${device}.`,
  plan: (planLabel, devices) =>
    `Hi OpticTV, I want the ${planLabel} plan with ${devices} screen${devices > 1 ? 's' : ''}. What are the next steps?`,
  planPrice: (planLabel, devices, price) =>
    `Hi OpticTV, I want the ${planLabel} plan with ${devices} screen${devices > 1 ? 's' : ''} for ${price}. What are the next steps?`,
  channels: 'Hello OpticTV, are the channels I follow part of your line-up?',
  category: (name) => `Hello OpticTV, I would like more information about your ${name} section.`,
  freeTrial: 'Hello OpticTV, I would like a free trial of the service.',
  reseller: (credits, price) =>
    credits
      ? `Hello OpticTV, I am interested in the ${credits}-credit reseller pack (${price}).`
      : 'Hello OpticTV, I would like information about becoming a reseller.',
  resellerDemo: 'Hello OpticTV, can I get a walkthrough of the reseller panel before I buy credits?',
  footer: 'Hello OpticTV, I have a question for your team.',
};
