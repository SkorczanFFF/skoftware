import type { ProjectEntry } from '@/locale/types';

const STORE_URL = 'https://chromewebstore.google.com/';

type Link = { href: string; label: string; name: string; store: boolean };

/**
 * A project's live links: its `liveLinks` that have an address, else `live` under its `liveLabel` or `demoLabel`.
 * `label` is the portfolio's word; `name` says what each of several is, then which one: "web demo (app)",
 * "Chrome Web Store (tab)" (the CV, the links' accessible names); `store`: a browser's store.
 */
export const projectLiveLinks = (
  project: ProjectEntry,
  demoLabel: string,
): Link[] =>
  (project.liveLinks
    ? project.liveLinks.map((link) => ({
        href: link.href,
        label: link.label,
        name: `${link.liveLabel ?? demoLabel} (${link.label})`,
      }))
    : [
        {
          href: project.live,
          label: project.liveLabel ?? demoLabel,
          name: project.liveLabel ?? demoLabel,
        },
      ]
  ).flatMap(({ href, label, name }) =>
    href ? [{ href, label, name, store: href.startsWith(STORE_URL) }] : [],
  );
