import type {
  FaqItem,
  ProcessStep,
  ProjectEntry,
  ServiceEntry,
  SideProjectEntry,
} from './entries';

/**
 * Landing-page sections: hero, services, tech strip, why-me, process, FAQ
 * and the portfolio grid.
 */
export type MarketingStrings = {
  heroH1Line1: string;
  heroH1Line2: string;
  heroSubtitle: string;
  heroCtaPrimary: string;
  heroCtaSecondary: string;
  heroTrust: string[];
  heroErrorFallback: string;

  servicesSectionTitle: string;
  /** Pricing is individual — every card shows this instead of a figure. */
  servicesPricingNote: string;
  /** Label for the section-level CTA under the services grid → /#contact. */
  servicesCtaLabel: string;
  services: ServiceEntry[];

  techStripLead: string;

  whyMeSectionTitle: string;
  whyMeHeading: string;
  whyMeBody: string;
  whyMePoints: string[];

  processSectionTitle: string;
  processSteps: ProcessStep[];

  faqSectionTitle: string;
  faqClose: string;
  faqItems: FaqItem[];

  portfolioTitle: string;
  portfolioRepo: string;
  portfolioLiveDemo: string;
  portfolioMore: string;
  portfolioLess: string;
  projects: ProjectEntry[];
  /** The last panel: smaller projects, then every repository on GitHub. */
  portfolioOtherTitle: string;
  portfolioOtherIntro: string;
  portfolioOtherAll: string;
  sideProjects: SideProjectEntry[];
};
