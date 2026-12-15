import { CONTACT_EMAIL, CONTACT_PHONE_DISPLAY } from '@/lib/site';

import type { Dictionary } from '@/locale/types';

import {
  caseStudies,
  experiences,
  projects,
  services,
  sideProjects,
} from './data/en';

export const en: Dictionary = {
  seoTitle:
    'SKOFTWARE | Maciej Skorus - Creative Fullstack Developer | Web Apps, Services & 3D',
  seoSiteName: 'SKOFTWARE | Maciej Skorus - Creative Fullstack Developer',
  seoDescription:
    'Creative fullstack developer from Poland. Web applications, digital services, 3D experiences, and mobile apps. React, Next.js, TypeScript, Python, AWS. B2B invoices, worldwide availability.',

  notFoundTitle: 'Page Not Found',
  notFoundBack: 'Back to Home',

  navHome: 'Home',
  navPortfolio: 'Portfolio',
  navContact: 'Contact',
  toggleMenu: 'Toggle Menu',
  navMenuLabel: 'Main navigation',

  heroH1Line1: 'Ideas in.',
  heroH1Line2: 'Software out.',
  heroSubtitle:
    'Websites, web and mobile apps, AI and 3D integrations — built around your business, not a template. From idea to launch to maintenance. One contractor, VAT invoicing.',
  heroCtaPrimary: 'Describe your idea — quote in 48 h',
  heroCtaSecondary: 'See the tech showcase',
  heroTrust: ['VAT invoicing', 'Silesia & remote', 'PL / EN support'],
  heroErrorFallback: '3D scene could not be loaded.',

  footerCopyright: '© {year} SKOFTWARE Maciej Skorus',
  footerResume: 'RESUME',
  footerResumeOnline: 'VIEW ONLINE',
  footerResumeDownload: 'DOWNLOAD PDF',
  footerHeading: "LET'S TALK.",
  footerNarrative:
    'Seeking a partner to translate complex requirements into elegant technical solutions? Reach out to start a conversation about your next venture.',
  footerDirectLabel: 'Direct Communication',
  footerNetworkLabel: 'Network',
  footerInvoiceNote: 'VAT invoices',

  navServices: 'Services',
  servicesSectionTitle: 'SERVICES',
  servicesPricingNote: 'Individual pricing',
  servicesCtaLabel: 'Describe your project',
  services,

  techStripLead:
    'I build on technology with support and a community behind it — not on whatever is trending this season.',

  whyMeSectionTitle: 'WHY ME',
  whyMeHeading: 'One maker. From idea to upkeep.',
  whyMeBody:
    'No middlemen, no hand-offs — you talk to the person who writes the code. A creative fullstack with hands-on work across web and mobile apps, internal systems, 3D, and AI model integration.',
  whyMePoints: [
    'You talk to the person who writes the code',
    'From idea, through delivery, to upkeep',
    'Code your team can keep building on',
  ],

  processSectionTitle: 'HOW I WORK',
  processSteps: [
    {
      title: 'Conversation & brief',
      description:
        'You describe the project and the goal — I ask questions and flag risks before we start.',
    },
    {
      title: 'Quote & plan',
      description:
        'You get a clear scope, a quote, and a timeline — before you commit.',
    },
    {
      title: 'Build with previews',
      description:
        'I work in stages and show progress as it goes — you see what is taking shape and can steer.',
    },
    {
      title: 'Launch & upkeep',
      description:
        'Deployment, handover, and — if you want — ongoing development and technical support.',
    },
  ],

  faqSectionTitle: 'FAQ',
  faqClose: 'Close answer',
  faqItems: [
    {
      icon: 'Tag',
      q: 'How much does a project cost?',
      a: 'I quote every project individually — it depends on scope and complexity. Tell me what you want to build and I will come back with a concrete quote and timeline.',
    },
    {
      icon: 'Receipt',
      q: 'Do you issue VAT invoices?',
      a: 'Yes. I operate as a registered business (SKOFTWARE Maciej Skorus) and issue VAT invoices.',
    },
    {
      icon: 'MapPin',
      q: 'Do you work remotely or on-site?',
      a: 'Remotely with clients worldwide, and on-site in the Silesia region of Poland.',
    },
    {
      icon: 'Code',
      q: 'Which technologies do you work with?',
      a: 'React, Next.js, TypeScript, Node.js, Python, Three.js, React Native, and in the cloud AWS (serverless) and Docker. I pick the stack to fit the problem, not the other way around.',
    },
    {
      icon: 'Wrench',
      q: 'Do you handle maintenance after launch?',
      a: 'Yes — feature development, optimization, and ongoing support are a dedicated service (Maintenance & growth).',
    },
    {
      icon: 'Language',
      q: 'What language do we communicate in?',
      a: 'Polish and English.',
    },
  ],

  experiences,

  portfolioTitle: 'PORTFOLIO',
  portfolioRepo: 'repo',
  portfolioLiveDemo: 'live demo',
  portfolioMore: 'Show full description',
  portfolioLess: 'Collapse description',
  projects,
  portfolioOtherTitle: 'More projects',
  portfolioOtherIntro: 'Smaller tools, made for my own use.',
  portfolioOtherAll: 'All repositories on GitHub',
  sideProjects,

  navCaseStudies: 'Case studies',
  caseStudiesSectionTitle: 'CASE STUDIES',
  caseStudiesLead:
    'Problems I ran into in my own projects and at work, and how I solved them. Each write-up covers the context, the problem, the approach, the solution and the result.',
  caseStudiesRead: 'Read the case study',
  caseStudiesLabel: 'Case study list',
  caseStudies,

  caseStudyKind: {
    personal: 'Personal project',
    work: 'Day job',
    client: 'Client work',
  },
  caseStudyYearLabel: 'When',
  caseStudyRoleLabel: 'Role',
  caseStudyStackLabel: 'Stack',
  caseStudyLinksLabel: 'Links',
  caseStudyRepo: 'repo',
  caseStudyLive: 'live demo',

  caseStudyProblemTitle: 'Problem',
  caseStudyApproachTitle: 'Approach',
  caseStudySolutionTitle: 'Solution',
  caseStudyOutcomeTitle: 'Result',
  caseStudyLessonsTitle: 'What I learned',
  caseStudyGalleryPrev: 'Previous screenshot',
  caseStudyGalleryNext: 'Next screenshot',
  caseStudyGalleryClose: 'Close',

  caseStudyPrev: 'Previous',
  caseStudyNext: 'Next',
  caseStudyAll: 'All case studies',
  caseStudyCtaHeading: 'Facing something similar?',
  caseStudyCtaBody:
    'Describe what you are up against. I will come back with an approach, a quote and a timeline.',
  caseStudyCtaButton: 'Describe your project',

  portfolioCaseStudy: 'case study',
  servicesCaseStudy: 'See the case study',

  contactPhone: CONTACT_PHONE_DISPLAY,
  contactEmail: CONTACT_EMAIL,
  contactCompanyInfo: 'Creative Fullstack Developer - Available for projects',
  contactLocation: 'Silesia, Poland',
  contactInvoiceInfo: 'Worldwide',

  resumeHeaderAbout: 'ABOUT',
  resumeHeaderContact: 'CONTACT',
  resumeHeaderLanguagesTitle: 'LANGUAGES',
  resumeLanguageEnglish: 'English – B2',
  resumeLanguageRussian: 'Russian – A2',
  resumeLanguagePolish: 'Polish – native',
  resumeHeaderLinks: 'LINKS',
  resumeHeaderHobbies: 'HOBBIES',
  resumeHeaderExperience: 'EXPERIENCE',
  resumeHeaderEducation: 'EDUCATION',
  resumeHeaderSelectedProjects: 'SELECTED PROJECTS',
  resumeHeaderSkills: 'SKILLS AND TOOLS',
  resumeHeaderDownload: 'DOWNLOAD',
  resumeHeaderPrint: 'PRINT',
  resumeAboutMe:
    'Creative fullstack developer with hands-on experience in web and mobile applications, internal systems and 3D. Well-versed in the medical industry – from dedicated web applications (advanced content editors, print and PDF export, API integrations, a design system), document and scan processing pipelines and improvements to existing systems, to national and international congresses and conferences, for which I delivered applications (VOD, virtual booths, mobile apps) and provided on-site IT support, also on business trips. Shipped an NFT auction system and a dApp tied to a 3D MOBA game built in Unity. From vanilla JS through frontend and backend frameworks and relational and non-relational databases to Docker and serverless on AWS – comfortable across the full stack, including AI/LLM model integration. Particularly drawn to creative frontend work and WebGL. Personally passionate about modding and creating useful, unconventional solutions.',
  resumeEducation: {
    university: 'University of Silesia – Faculty of Science and Technology',
    field: 'Web Application Programming',
    degree: 'Bachelor of Engineering (inż.)',
    dates: 'October 2017 – June 2021',
  },
  resumePageTitle:
    'SKOFTWARE - Maciej Skorus - Resume - Creative Fullstack Developer',
  resumeAltPhoto: 'Maciej Skorus, Fullstack Developer',
  resumeHobbies: [
    'bass guitar',
    'cars',
    'music',
    'traveling',
    'technology',
    'pottery',
  ],
  resumeRodo:
    'I consent to the processing of the personal data provided in this document for the purposes of the recruitment process, in accordance with Regulation (EU) 2016/679 of the European Parliament and of the Council of 27 April 2016 (GDPR) and the Polish Personal Data Protection Act of 10 May 2018 (Journal of Laws 2018, item 1000).',
  resumeRepo: 'repository',
  resumeDemo: 'web demo',
  resumeAtsHeadline: 'Creative Fullstack Developer',
  resumeAtsMethodsTitle: 'METHODS AND PRACTICES',
  resumeAtsMethods: [
    'Agile / Scrum',
    'CI/CD (GitHub Actions, AWS CodePipeline)',
    'Infrastructure as code (AWS CDK)',
    'Git',
    'Unit testing (Jest, Vitest, pytest)',
    'Technical and handover documentation',
    'AI/LLM model integration',
  ],

  cookieTitle: 'I value your privacy',
  cookieDescription:
    'This site uses cookies to analyze traffic and improve your experience. You can choose which categories to allow.',
  cookieAcceptAll: 'Accept All',
  cookieRejectAll: 'Reject All',
  cookieSavePreferences: 'Save Preferences',
  cookieSettings: 'Settings',
  cookieNecessaryTitle: 'Strictly Necessary',
  cookieNecessaryDescription:
    'Essential for the website to function. These cannot be disabled.',
  cookieAnalyticsTitle: 'Analytics',
  cookieAnalyticsDescription:
    'Help me understand how visitors interact with the site. All data is anonymized.',
  cookiePolicyTitle: 'Cookie Policy',
  cookiePolicyIntro:
    'This Cookie Policy explains how SKOFTWARE Maciej Skorus ("we", "us", "our") uses cookies and similar technologies on {domain} ("the Website"). This policy is designed to comply with the EU General Data Protection Regulation (GDPR, Regulation 2016/679), the ePrivacy Directive (2002/58/EC, as amended), and applicable national implementations.',
  cookiePolicyWhatAreCookiesTitle: '1. What Are Cookies?',
  cookiePolicyWhatAreCookies:
    'Cookies are small text files that are placed on your device when you visit a website. They are widely used to make websites work efficiently, provide information to site owners, and improve the user experience. Similar technologies include localStorage (which stores data locally in your browser without an expiration date) and analytics scripts that collect anonymized usage data.',
  cookiePolicyControllerTitle: '2. Data Controller',
  cookiePolicyController:
    'The data controller responsible for the processing of your personal data through this Website is: SKOFTWARE Maciej Skorus, Silesia, Poland, NIP: {vatId}. For any questions regarding this policy or your data, contact: {email}.',
  cookiePolicyCookiesWeUseTitle: '3. Cookies and Technologies We Use',
  cookiePolicyCookiesWeUseIntro:
    'Below is a complete list of cookies and similar technologies used on this Website, organized by category:',
  cookiePolicyTableName: 'Name',
  cookiePolicyTableProvider: 'Provider',
  cookiePolicyTablePurpose: 'Purpose',
  cookiePolicyTableCategory: 'Category',
  cookiePolicyTableType: 'Type',
  cookiePolicyTableDuration: 'Duration',
  cookieTypeHttp: 'HTTP cookie',
  cookieTypeScript: 'Cookieless script',
  cookieDurationSession: 'Session',
  cookieDurationDays: '{days} days',
  cookiePolicyCookieCC: 'cookie_consent',
  cookiePolicyCookieCCPurpose:
    'Stores your cookie consent preferences (which categories you accepted or rejected).',
  cookiePolicyCookieVercelAnalytics: 'Vercel Web Analytics',
  cookiePolicyCookieVercelAnalyticsPurpose:
    'Collects anonymized, aggregated page view and visitor data. Cookieless — uses a daily-rotating anonymized hash instead of persistent identifiers. No personally identifiable information is stored.',
  cookiePolicyCookieVercelSpeed: 'Vercel Speed Insights',
  cookiePolicyCookieVercelSpeedPurpose:
    'Measures Core Web Vitals performance metrics (LCP, FID, CLS). Cookieless — collects only technical performance data with no user identification.',
  cookiePolicyLegalBasisTitle: '4. Legal Basis for Processing',
  cookiePolicyLegalBasis:
    'Strictly necessary cookies (consent storage) are set based on our legitimate interest in providing a functional website (Art. 6(1)(f) GDPR) and are exempt from consent requirements under Art. 5(3) of the ePrivacy Directive. Analytics technologies are only activated after you provide explicit consent (Art. 6(1)(a) GDPR, Art. 5(3) ePrivacy Directive). You may withdraw your consent at any time. Withdrawing consent does not affect the lawfulness of processing carried out before the withdrawal.',
  cookiePolicyManageTitle: '5. How to Manage Your Consent',
  cookiePolicyManage:
    'You can change or withdraw your cookie preferences at any time by clicking the button below. This will reopen the cookie preferences panel where you can toggle individual categories on or off.',
  cookiePolicyManageBrowser:
    "You can also manage cookies through your browser settings. Most browsers allow you to block or delete cookies. Please note that blocking strictly necessary cookies may impair the functionality of the Website. For instructions, refer to your browser's help documentation.",
  cookiePolicyResetButton: 'Open Cookie Preferences',
  cookiePolicyThirdPartyTitle: '6. Third-Party Services',
  cookiePolicyThirdParty:
    'When you consent to the Analytics category, anonymized data is processed by Vercel Inc. (San Francisco, USA) through their Web Analytics and Speed Insights services. Vercel acts as a data processor on our behalf. For details on how Vercel handles data, see: Vercel Privacy Policy (vercel.com/legal/privacy-policy). No other third-party cookies or tracking technologies are used on this Website. All fonts are self-hosted — no requests are made to external font services.',
  cookiePolicyRightsTitle: '7. Your Rights Under the GDPR',
  cookiePolicyRightsIntro:
    'Under the GDPR, you have the following rights regarding your personal data:',
  cookiePolicyRightAccess:
    'Right of access — obtain a copy of your data (Art. 15)',
  cookiePolicyRightRectification:
    'Right to rectification — correct inaccurate data (Art. 16)',
  cookiePolicyRightErasure:
    'Right to erasure — request deletion of your data (Art. 17)',
  cookiePolicyRightRestriction:
    'Right to restriction of processing — limit how your data is used (Art. 18)',
  cookiePolicyRightPortability:
    'Right to data portability — receive your data in a structured format (Art. 20)',
  cookiePolicyRightObject:
    'Right to object — object to processing based on legitimate interest (Art. 21)',
  cookiePolicyRightWithdraw:
    'Right to withdraw consent at any time, without affecting the lawfulness of prior processing (Art. 7(3))',
  cookiePolicyRightComplaint:
    'Right to lodge a complaint with a supervisory authority (Art. 77). In Poland, the supervisory authority is: Prezes Urzędu Ochrony Danych Osobowych (UODO), ul. Stawki 2, 00-193 Warszawa, uodo.gov.pl.',
  cookiePolicyRightsOutro:
    'To exercise any of these rights, contact us at: {email}.',
  cookiePolicyTransfersTitle: '8. International Data Transfers',
  cookiePolicyTransfers:
    'If you consent to analytics, anonymized data may be transferred to Vercel Inc. in the United States. Vercel participates in the EU-U.S. Data Privacy Framework, providing adequate safeguards for data transfers outside the EEA in accordance with Art. 45 GDPR.',
  cookiePolicyChangesTitle: '9. Changes to This Policy',
  cookiePolicyChanges:
    'We may update this Cookie Policy from time to time to reflect changes in the technologies we use or applicable regulations. Any updates will be posted on this page with a revised "Last Updated" date. We encourage you to review this policy periodically.',
  cookiePolicyLastUpdated: 'Last updated: July 28, 2026',
  cookiePolicyBackHome: 'Back to Home',

  opensInNewTab: '(opens in a new tab)',
  screenshotOf: 'Screenshot of {title}',
  screenshotAltView: 'Screenshot of {title} — alternate view',
  scrollToTop: 'Scroll to top',
  scrollToServices: 'Go to the services section',
  backToHome: 'SKOFTWARE — back to home',
  switchLanguage: 'Switch to Polish',
  techStripLabel: 'Technologies',
  portfolioLabel: 'Portfolio projects',
  portfolioViews: 'Screenshots',
  portfolioShowView: 'Show screenshot {n}',
  portfolioRailLabel: 'Project list',
};
