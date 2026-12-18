import type { ProjectItem } from './types';

/**
 * `description` bullets accept inline links: `[text](https://url)`.
 */
export const projects: ProjectItem[] = [
  {
    date: 'Dec 2023',
    title: 'Custom Blocks',
    url: 'https://github.com/avcat/custom-blocks',
    icon: 'github',
    technologies: [
      'WordPress',
      'ACF',
      'ACF Blocks',
      'Git',
    ],
    description: [
      'WordPress plugin, that utilizes ACF Blocks',
      'Component-based approach, easy to use and maintain, Git-friendly',
    ],
  },

  {
    date: 'Apr 2023',
    title: 'Accessa Weather',
    url: 'https://avcat.github.io/accesa-weather/',
    icon: 'github',
    technologies: [
      'Vue',
      'Weather API',
      'Local Storage',
    ],
    description: [
      'Weather widget',
    ],
  },

  {
    date: 'Dec 2022',
    title: 'Literary Note',
    url: 'https://lynote.netlify.app/blog',
    icon: 'literary-note',
    technologies: [
      'SvelteKit',
      'Sanity.io',
    ],
    description: [
      'Literature blog',
      'Article navigation, footnotes, own design and parser',
    ],
  },

  {
    date: 'Nov 2022',
    title: 'Ideals Weekends',
    url: 'https://github.com/avcat/ideals-weeknds',
    icon: 'github',
    technologies: [
      'WordPress',
      'Docker',
      'Composer',
      'Gulp',
    ],
    description: [
      'WordPress setup',
    ],
  },

  {
    date: 'Aug 2022',
    title: 'Reenbit Messenger',
    url: 'https://avcat.github.io/reenbit-messenger/',
    icon: 'github',
    technologies: [
      'React',
      'Chuck Norris Jokes API',
    ],
    description: [
      'Simple chat-like app, similar to Telegram',
    ],
  },

  {
    date: 'Nov 2021',
    title: 'Home Sweet Home',
    url: 'https://hsh.kiev.ua',
    icon: 'hsh',
    technologies: [
      'WordPress',
      'Woocommerce',
      'RankMath',
      'WPRocket',
      'Telegram',
      'NovaPoshta',
    ],
    description: [
      'Skewers shop with original design',
    ],
  },
];
