/** Strip the protocol, `www.` and the trailing slash: `https://www.a.com/` → `a.com`. */
export const sanitizeUrl = (url: string): string =>
  url.replace(/^(https?:\/\/)?(www\.)?/, '').replace(/\/$/, '');

/** Slugify a word or phrase by making it lowercase and replacing spaces with dashes. */
export const slugifyTitle = (text: string): string =>
  text.toLowerCase().trim().replace(/\s+/g, '-');

/** Escape text for use in HTML content and in double-quoted attributes. */
export const escapeHtml = (text: string): string =>
  text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

/** Only these URL schemes become links; anything else stays plain text. */
const SAFE_URL = /^(https?:\/\/|mailto:)/i;

/** `[text](url)` — no nested brackets, no spaces in the URL. */
const INLINE_LINK = /\[([^\]\n]+)\]\(([^)\s]+)\)/g;

/**
 * Render a line of author-written text with inline markdown links into HTML,
 * for use with `set:html`.
 *
 * `[text](https://url)` becomes `<a href="https://url" target="_blank" rel="noopener">text</a>`
 * (mailto links get no target). All other text, the link text and the URL are HTML-escaped.
 * A link with a scheme other than http(s)/mailto is left as escaped plain text.
 */
export const renderInline = (text: string): string => {
  let html = '';
  let last = 0;

  for (const match of text.matchAll(INLINE_LINK)) {
    const [whole, label, url] = match;
    const start = match.index ?? 0;

    html += escapeHtml(text.slice(last, start));

    if (SAFE_URL.test(url)) {
      const target = /^mailto:/i.test(url) ? '' : ' target="_blank" rel="noopener"';
      html += `<a href="${escapeHtml(url)}"${target}>${escapeHtml(label)}</a>`;
    } else {
      html += escapeHtml(whole);
    }

    last = start + whole.length;
  }

  return html + escapeHtml(text.slice(last));
};
