import type { WorkItem } from './types';

/**
 * `description` bullets accept inline links: `[text](https://url)`.
 */
export const work: WorkItem[] = [
  {
    date: 'Mar 2026',
    company: {
      title: 'Drewl',
      url: 'https://drewl.com/',
    },
    position: 'Full-Stack Engineer',
    description: [
      'earthdate.org: new design; moved from Drupal on Cloudflare to WordPress on WP Engine (505 episodes migrated)',
      'ACF block framework: [Custom Blocks](https://github.com/avcat/custom-blocks)',
      'Audio player: [Custom Audio Player](https://github.com/avcat/custom-audio-player)',
      'Circular slider: [Slider Circular](https://github.com/avcat/slider-circular)',
      'Support and maintenance of sites on WordPress, Nuxt, Laravel, BigCommerce, Strapi, Webflow',
    ],
    sites: [
      'https://www.earthdate.org/',
    ],
  },

  {
    date: 'Dec 2023 — Mar 2026',
    company: {
      title: 'Limestone Digital',
      url: 'https://limestonedigital.com/',
    },
    position: 'PHP/WordPress Developer',
    description: [
      'Created and maintained a big project on WordPress, Blade, Tailwind, lots of back-end functionality and integrations with different APIs',
      'Created 20+ sites for American storage facilities with Codeigniter 3',
      'Maintained 20+ WordPress environments on WPEngine',
    ],
    sites: [
      'https://www.diamondleague.com/',
    ],
  },

  {
    date: 'Dec 2024 — Dec 2025',
    company: {
      title: 'Boostylabs',
      url: 'https://boostylabs.com/',
    },
    position: 'WordPress Developer',
    description: [
      'Created CI/CD infrastructure for the legacy project: Git, CD on Github Actions, composer, vite',
      'Created ACF Blocks plugin for the legacy project, that allows to use ACF Blocks in Git-friendly way',
      'Added integrations, such as Google Search Console, Contact Form 7 with Apix and Pipedrive',
      'Added functionality to track CF7 templates and configs in Git',
    ],
    sites: [
      'https://boostylabs.com/',
    ],
  },

  {
    date: 'Mar 2023 — Dec 2023',
    company: {
      title: 'Redwerk',
      url: 'https://redwerk.com/',
    },
    position: 'PHP/WordPress Developer',
    description: [
      'Wide maintenance of 8 corporate subdomains, implementation of new functionality, pages, plugin development',
      'Implemented sorting of Case Studies and Testimonials based on user\'s location',
      'Created a new content system, based on ACF Blocks',
      'Improved legacy Content Builder',
    ],
    sites: [
      'https://redwerk.com/',
      'https://qawerk.com/',
      'https://bugcrawl.qawerk.com/',
    ],
  },

  {
    date: 'Sep 2021 — Feb 2023',
    company: {
      title: 'Zipy',
      url: 'https://www.zipy.co.il/',
    },
    position: 'WordPress Developer',
    description: [
      'Created and maintained the whole front-end part of flormar.co.il',
      'Site optimization and performance',
      'Newsletter plugin and email development',
      'Adding new features, fixing bugs',
    ],
    sites: [
      'https://flormar.co.il/',
      'https://www.wona.co.il/',
    ],
  },

  {
    date: 'Nov 2020 — Aug 2021',
    company: {
      title: 'DevPro',
      url: 'https://devpro.agency/',
    },
    position: 'Junior WordPress Developer',
    description: [
      'Full WordPress site development from design to hosting',
      'Adding functionality',
      'Fixing bugs',
    ],
    sites: [
      'https://beit-grand.odessa.ua/',
      'https://bavaria.od.ua/',
      'https://grili.com.ua/',
      'https://med-spa.od.ua/',
      'https://www.keentegro.com/',
      'https://bellaesthetic.com.ua/',
      'https://delicate.od.ua/',
    ],
  },
];
