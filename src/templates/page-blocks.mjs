// Reusable HTML block helpers for Syntax Browser static pages

export function escapeHtml(str = '') {
  return String(str).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[c]));
}

export function callout(title, bodyHtml, variant = '') {
  const cls = variant ? `callout ${variant}` : 'callout';
  return `<div class="${cls}"><strong>${escapeHtml(title)}:</strong> ${bodyHtml}</div>`;
}

export function cardGrid(items, cols = 3) {
  const colClass = cols === 4 ? 'grid-4' : cols === 2 ? 'grid-2' : 'grid-3';
  const cards = items.map((item) => `
    <div class="card">
      ${item.icon ? `<div class="card-icon" aria-hidden="true">${item.icon}</div>` : ''}
      ${item.badge ? `<span class="badge ${item.badgeClass || ''}" style="margin-bottom:10px;">${escapeHtml(item.badge)}</span>` : ''}
      <h3>${item.href ? `<a href="${item.href}">${escapeHtml(item.title)}</a>` : escapeHtml(item.title)}</h3>
      <p>${item.body}</p>
      ${item.cta ? `<div style="margin-top:14px;"><a href="${item.cta.href}" class="btn btn-secondary btn-sm">${escapeHtml(item.cta.label)} →</a></div>` : ''}
    </div>
  `).join('');
  return `<div class="grid ${colClass}">${cards}</div>`;
}

export function dataTable(headers, rows) {
  const ths = headers.map((h) => `<th>${escapeHtml(h)}</th>`).join('');
  const trs = rows.map((row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join('')}</tr>`).join('');
  return `<div class="table-wrap"><table><thead><tr>${ths}</tr></thead><tbody>${trs}</tbody></table></div>`;
}

export function codeBlock(code, lang = 'text', label = '') {
  return `
    <div class="code-block">
      <div class="code-block-head">
        <span>${escapeHtml(label || lang.toUpperCase())}</span>
        <button type="button" class="code-copy-btn" aria-label="Copy code">Copy</button>
      </div>
      <pre><code class="language-${escapeHtml(lang)}">${escapeHtml(code)}</code></pre>
    </div>
  `;
}

export function faqList(items) {
  return items.map((item) => `
    <details class="faq-item">
      <summary>${escapeHtml(item.q)}</summary>
      <div class="faq-body">${item.a}</div>
    </details>
  `).join('');
}

export function syntaxForm({ id, title, submitLabel, noticeText, fields }) {
  const fieldHtml = fields.map((f) => {
    const req = f.required ? 'required' : '';
    const star = f.required ? ' <span aria-hidden="true" style="color:var(--accent);">*</span>' : '';
    let control = '';
    if (f.type === 'textarea') {
      control = `<textarea class="form-control" id="${f.id}" name="${f.id}" rows="${f.rows || 4}" placeholder="${escapeHtml(f.placeholder || '')}" ${req}></textarea>`;
    } else if (f.type === 'select') {
      const opts = (f.options || []).map((o) => `<option value="${escapeHtml(o)}">${escapeHtml(o)}</option>`).join('');
      control = `<select class="form-control" id="${f.id}" name="${f.id}" ${req}>${opts}</select>`;
    } else {
      control = `<input class="form-control" type="${f.type || 'text'}" id="${f.id}" name="${f.id}" placeholder="${escapeHtml(f.placeholder || '')}" ${req} />`;
    }
    return `
      <div class="form-group">
        <label for="${f.id}">${escapeHtml(f.label)}${star}</label>
        ${control}
        <span class="form-error" data-error-for="${f.id}" role="alert"></span>
      </div>
    `;
  }).join('');

  return `
    <div class="card" style="padding:28px;">
      ${title ? `<h2 style="margin-top:0;">${escapeHtml(title)}</h2>` : ''}
      <form id="${id}" class="syntax-form" data-syntax-form novalidate>
        ${fieldHtml}
        <div>
          <button type="submit" class="btn btn-primary">${escapeHtml(submitLabel || 'Submit')}</button>
        </div>
        <div class="form-notice" hidden role="status" aria-live="polite">
          <strong>Submission Notice:</strong> ${noticeText}
        </div>
      </form>
    </div>
  `;
}

export function tocBox(sections) {
  if (!sections || sections.length < 2) return '';
  const links = sections.map((s) => `<li><a href="#${s.id}">${escapeHtml(s.title)}</a></li>`).join('');
  return `
    <nav class="card" aria-label="On this page" style="margin-bottom:28px;">
      <h2 style="margin-top:0;font-size:1rem;">On This Page</h2>
      <ul style="margin:0;padding-left:20px;">${links}</ul>
    </nav>
  `;
}

export function relatedResources(links) {
  if (!links || !links.length) return '';
  const items = links.map((l) => `
    <a href="${l.href}" class="card" style="padding:18px;">
      <strong style="display:block;margin-bottom:4px;color:var(--text);">${escapeHtml(l.title)} →</strong>
      <span style="font-size:0.86rem;color:var(--text-muted);">${escapeHtml(l.desc || '')}</span>
    </a>
  `).join('');
  return `
    <section class="related-box" aria-label="Related Resources">
      <h2>Related Resources</h2>
      <div class="grid grid-3">${items}</div>
    </section>
  `;
}
