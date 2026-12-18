import type { ProjectItem } from './types';
import accesaPreview from '../assets/previews/accesa-weather.png';
import literaryPreview from '../assets/previews/literary-note.png';
import hshPreview from '../assets/previews/home-sweet-home.png';

/**
 * `description` bullets accept inline links: `[text](https://url)`.
 */
export const projects: ProjectItem[] = [
  {
    date: 'Apr 2023',
    title: 'Accesa Weather',
    preview: accesaPreview,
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
    preview: literaryPreview,
    url: 'https://lynote.netlify.app/blog',
    icon: 'literary-note',
    technologies: [
      'SvelteKit',
      'Sanity.io',
    ],
    description: [
      'Literature blog: article navigation, footnotes, own design and parser',
    ],
  },

  {
    date: 'Nov 2021',
    title: 'Home Sweet Home',
    preview: hshPreview,
    url: 'https://hsh.kiev.ua',
    icon: 'hsh',
    technologies: [
      'WordPress',
      'WooCommerce',
      'Rank Math',
      'WP Rocket',
      'Telegram',
      'Nova Poshta',
    ],
    description: [
      'Skewer shop with original design',
    ],
  },
];
