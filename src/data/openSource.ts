import type { ProjectItem } from './types';
import audioPlayerPreview from '../assets/previews/custom-audio-player.png';
import sliderPreview from '../assets/previews/slider-circular.png';
import blocksPreview from '../assets/previews/custom-blocks.png';

/**
 * Open-source libraries, newest first. Same shape as projects, plus an optional `demo` URL.
 * `description` bullets accept inline links: `[text](https://url)`.
 * While empty, the section and its nav item are not rendered.
 */
export const openSource: ProjectItem[] = [
  {
    date: 'Oct 2026',
    title: 'Slider Circular',
    preview: sliderPreview,
    url: 'https://github.com/avcat/slider-circular',
    demo: 'https://avcat.github.io/slider-circular/',
    icon: 'github',
    technologies: [
      'JavaScript',
      'CSS',
    ],
    description: [
      'Dependency-free circular carousel: swipe, keyboard, dots, accessible',
      'CDN / npm / ES module',
    ],
  },

  {
    date: 'Jul 2026',
    title: 'Custom Audio Player',
    preview: audioPlayerPreview,
    url: 'https://github.com/avcat/custom-audio-player',
    demo: 'https://avcat.github.io/custom-audio-player/',
    icon: 'github',
    technologies: [
      'Web Components',
      'Shadow DOM',
      'JavaScript',
    ],
    description: [
      'Dependency-free <custom-audio-player>: transcript, downloads, analytics events',
      'CDN / npm / ES module',
    ],
  },

  {
    date: 'Dec 2023 — Dec 2026',
    title: 'Custom Blocks',
    preview: blocksPreview,
    url: 'https://github.com/avcat/custom-blocks',
    icon: 'github',
    technologies: [
      'WordPress',
      'ACF Pro',
      'ACF Blocks',
      'PHP',
    ],
    description: [
      'WordPress plugin: folder-based ACF blocks, Git-friendly',
      'Block settings, theme blocks, per-page assets',
    ],
  },
];
