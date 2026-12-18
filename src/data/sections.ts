import type { Section } from './types';
import { profile } from './profile';
import { contacts } from './contacts';
import { work } from './work';
import { openSource } from './openSource';
import { projects } from './projects';
import { education } from './education';
import { skills } from './skills';
import { languages } from './languages';

/**
 * The CV, top to bottom. This is the only place that sets the section order.
 * The nav is built from the titles of the sections that are rendered.
 */
export const sections: Section[] = [
  { type: 'Introduction', data: profile },
  { type: 'Contacts', title: 'Contacts', data: contacts },
  { type: 'Work', title: 'Work Experience', data: work },
  { type: 'OpenSource', title: 'Open Source', data: openSource },
  { type: 'Skills', title: 'Skills', data: skills },
  { type: 'Projects', title: 'Personal Projects', data: projects },
  { type: 'Education', title: 'Education', data: education },
  { type: 'Languages', title: 'Languages', data: languages },
];

/** A section with no entries renders nothing (no title, no nav item). */
const hasContent = (section: Section): boolean =>
  !Array.isArray(section.data) || section.data.length > 0;

export const renderedSections: Section[] = sections.filter(hasContent);

/** Titles for the nav, in page order. */
export const navTitles: string[] = renderedSections.flatMap(section =>
  section.title ? [section.title] : [],
);
