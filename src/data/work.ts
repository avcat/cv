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
      'Built and maintained a large WordPress project: Blade, Tailwind, back-end features, API integrations',
      'Built 20+ sites for US storage facilities on CodeIgniter 3',
      'Maintained 20+ WordPress environments on WP Engine',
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
      'CI/CD for a legacy project: Git, deploys on GitHub Actions, Composer, Vite',
      'ACF Blocks plugin for Git-friendly block development',
      'Integrations: Google Search Console, Contact Form 7 with Apix and Pipedrive; CF7 templates and configs tracked in Git',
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
      'Maintained 8 corporate subdomains: new features, pages, plugins',
      'Case Studies and Testimonials sorted by visitor location',
      'New content system on ACF Blocks; improved the legacy Content Builder',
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
      'Built and maintained the whole front-end of flormar.co.il',
      'Site performance optimization',
      'Newsletter plugin and email development',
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
      'Full WordPress sites from design to hosting',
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
