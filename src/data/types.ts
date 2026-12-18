/**
 * Data types for the CV.
 *
 * Text fields marked "inline markdown" may contain links written as
 * `[text](https://url)`. They are rendered with `renderInline()`; everything
 * else in them is HTML-escaped. Only http(s) and mailto URLs become links.
 */

export interface Link {
  title: string;
  url: string;
}

export interface Profile {
  name: string;
  position: string;
}

export interface Contact {
  title: string;
  url: string;
  /** Symbol id in src/icons/icons.svg */
  icon: string;
}

export interface WorkItem {
  date: string;
  company: Link;
  position: string;
  /** URLs of the sites built or maintained; shown in the left column. */
  sites?: string[];
  /** Bullets, inline markdown. */
  description?: string[];
}

/** Used by both Projects and Open source. */
export interface ProjectItem {
  date: string;
  title: string;
  url: string;
  /** Symbol id in src/icons/icons.svg */
  icon: string;
  technologies?: string[];
  /** Bullets, inline markdown. */
  description?: string[];
  /** Live demo URL, shown as an extra link. */
  demo?: string;
  /** Preview card (imported image); replaces the icon when set. */
  preview?: ImageMetadata;
}

export interface EducationItem {
  date: string;
  university: Link;
  specialty: string;
  certificates: Link & { icon: string };
}

export interface SkillGroup {
  domain: string;
  list: string[];
}

export interface LanguageCertificate {
  level: string;
  year?: number;
  url?: string;
}

export interface Language {
  name: string;
  certificates: LanguageCertificate[];
}

/** One entry of `sections` (src/data/sections.ts). */
export type Section =
  | { type: 'Introduction'; title?: undefined; data: Profile }
  | { type: 'Contacts'; title: string; data: Contact[] }
  | { type: 'Work'; title: string; data: WorkItem[] }
  | { type: 'OpenSource'; title: string; data: ProjectItem[] }
  | { type: 'Projects'; title: string; data: ProjectItem[] }
  | { type: 'Education'; title: string; data: EducationItem[] }
  | { type: 'Skills'; title: string; data: SkillGroup[] }
  | { type: 'Languages'; title: string; data: Language[] };
