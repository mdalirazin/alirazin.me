// Minimal Portable Text → HTML renderer for Sanity blog bodies (no dependencies).
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function spans(block) {
  const defs = Object.fromEntries((block.markDefs || []).map((d) => [d._key, d]));
  return (block.children || []).map((ch) => {
    let t = esc(ch.text).replace(/\n/g, '<br>');
    for (const m of ch.marks || []) {
      if (m === 'strong') t = `<strong>${t}</strong>`;
      else if (m === 'em') t = `<em>${t}</em>`;
      else if (m === 'code') t = `<code>${t}</code>`;
      else if (defs[m]?._type === 'link' && defs[m].href) {
        const href = esc(defs[m].href); const ext = /^https?:/.test(defs[m].href) && !defs[m].href.includes('alirazin.me');
        t = `<a href="${href}"${ext ? ' target="_blank" rel="noopener"' : ''}>${t}</a>`;
      }
    }
    return t;
  }).join('');
}

export function toHTML(blocks = []) {
  let html = '', list = null;
  const close = () => { if (list) { html += `</${list}>`; list = null; } };
  for (const b of blocks) {
    if (b._type === 'block' && b.listItem) {
      const tag = b.listItem === 'number' ? 'ol' : 'ul';
      if (list !== tag) { close(); html += `<${tag}>`; list = tag; }
      html += `<li>${spans(b)}</li>`; continue;
    }
    close();
    if (b._type === 'image' && b.url) { html += `<figure><img src="${esc(b.url)}?w=1400&auto=format" alt="${esc(b.alt || '')}" loading="lazy" decoding="async">${b.caption ? `<figcaption class="small muted">${esc(b.caption)}</figcaption>` : ''}</figure>`; continue; }
    if (b._type !== 'block') continue;
    const tag = { h2: 'h2', h3: 'h3', h4: 'h3', blockquote: 'blockquote' }[b.style] || 'p';
    html += `<${tag}>${spans(b)}</${tag}>`;
  }
  close();
  return html;
}
