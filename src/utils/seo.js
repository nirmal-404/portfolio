/**
 * Updates or inserts a head tag and returns a cleanup callback to restore
 * the previous attribute value (or remove the element if it was newly added).
 */
export function upsertHeadTag(selector, createTag, attrName, value) {
  const existing = document.head.querySelector(selector);
  const el = existing || createTag();
  const prevValue = el.getAttribute(attrName);

  if (!existing) {
    document.head.appendChild(el);
  }
  el.setAttribute(attrName, value);

  return () => {
    if (!existing) {
      el.remove();
    } else if (prevValue !== null) {
      el.setAttribute(attrName, prevValue);
    }
  };
}

/**
 * Applies page-level title, description, canonical URL, and Open Graph / Twitter
 * meta tags, restoring the previous tags on unmount.
 */
export function applyRouteSeo({ title, description, url, image }) {
  const prevTitle = document.title;
  document.title = title;

  const cleanups = [
    upsertHeadTag(
      'meta[name="description"]',
      () => {
        const meta = document.createElement('meta');
        meta.setAttribute('name', 'description');
        return meta;
      },
      'content',
      description
    ),
    upsertHeadTag(
      'meta[property="og:title"]',
      () => {
        const meta = document.createElement('meta');
        meta.setAttribute('property', 'og:title');
        return meta;
      },
      'content',
      title
    ),
    upsertHeadTag(
      'meta[property="og:description"]',
      () => {
        const meta = document.createElement('meta');
        meta.setAttribute('property', 'og:description');
        return meta;
      },
      'content',
      description
    ),
    upsertHeadTag(
      'meta[name="twitter:title"]',
      () => {
        const meta = document.createElement('meta');
        meta.setAttribute('name', 'twitter:title');
        return meta;
      },
      'content',
      title
    ),
    upsertHeadTag(
      'meta[name="twitter:description"]',
      () => {
        const meta = document.createElement('meta');
        meta.setAttribute('name', 'twitter:description');
        return meta;
      },
      'content',
      description
    ),
  ];

  if (url) {
    cleanups.push(
      upsertHeadTag(
        'meta[property="og:url"]',
        () => {
          const meta = document.createElement('meta');
          meta.setAttribute('property', 'og:url');
          return meta;
        },
        'content',
        url
      ),
      upsertHeadTag(
        'link[rel="canonical"]',
        () => {
          const link = document.createElement('link');
          link.setAttribute('rel', 'canonical');
          return link;
        },
        'href',
        url
      )
    );
  }

  if (image) {
    cleanups.push(
      upsertHeadTag(
        'meta[property="og:image"]',
        () => {
          const meta = document.createElement('meta');
          meta.setAttribute('property', 'og:image');
          return meta;
        },
        'content',
        image
      )
    );
  }

  return () => {
    document.title = prevTitle;
    cleanups.forEach((restore) => restore());
  };
}
