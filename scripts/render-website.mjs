const siteBase = 'https://nhanus.github.io/holter-diary/';
export const languages = ['de', 'en'];
export const pages = ['home', 'guide', 'faq'];

export function pagePath(page, lang) {
  return (lang === 'en' ? 'en/' : '') + (page === 'home' ? '' : page + '/');
}

export function publicUrl(page, lang) {
  return siteBase + pagePath(page, lang);
}

const logo = `<svg viewBox="0 0 40 32" fill="none" aria-hidden="true">
  <path d="M2 17h9l4-11 8 22 5-14 3 3h7" stroke="currentColor" stroke-width="2.8"
    stroke-linecap="round" stroke-linejoin="round"/>
</svg><span>holter<span class="light"> diary</span></span>`;
const arrow = '<span aria-hidden="true">↗</span>';

export function renderPage(page, lang, t, version) {
  const path = pagePath(page, lang);
  const root = '../'.repeat(path.split('/').filter(Boolean).length) || './';
  const languageRoot = root + pagePath('home', lang);
  const url = (target = '', hash = '') => languageRoot + target + hash;

  function example() {
    const images = [
      { type: 'diary', label: t.appSample, link: t.enlargeApp, alt: t.screenDescription, width: 786, height: 2000 },
      { type: 'report', label: t.reportSample, link: t.enlargeReport, alt: t.reportDescription, width: 1191, height: 1684 },
    ];
    return `<figure class="example">
      <figcaption>
        <strong>${t.exampleTitle}</strong>
        <p>${t.sample}</p>
      </figcaption>
      ${images.map(({type, label, link, alt, width, height}) => {
        const image = `${root}screenshots/${type}-${lang}-${version}.png`;
        return `<a class="example-link" href="${image}" aria-label="${link}">
          <span class="example-label"><strong>${label}</strong><span>${link} ${arrow}</span></span>
          <span class="example-crop ${type}-crop">
            <img src="${image}" alt="${alt}" width="${width}" height="${height}">
          </span>
        </a>`;
      }).join('')}
    </figure>`;
  }

  function openApp() {
    return `<a class="button primary" href="${root}app/?lang=${lang}">${t.open} ${arrow}</a>`;
  }

  function home() {
    return `<section class="hero wrap">
      <div class="hero-copy">
        <h1>${t.hero}</h1>
        <p class="intro">${t.intro}</p>
        <div class="hero-actions">
          ${openApp()}
          <a class="text-link" href="${url('guide/')}">${t.guide} <span aria-hidden="true">→</span></a>
        </div>
        <ul class="benefits" role="list">
          ${t.benefits.map(benefit => `<li><span class="check" aria-hidden="true">✓</span>${benefit}</li>`).join('')}
        </ul>
      </div>
      ${example()}
      <div class="hero-meta">
        <p class="scope">${t.scope}</p>
        <span class="version">${t.beta} ${version}</span>
      </div>
    </section>
    <section class="flow wrap">
      <h2>${t.flowTitle}</h2>
      <ol class="flow-list">
        ${t.steps.map(([number, title, text]) => `
          <li><span class="step-number">${number}</span><div><h3>${title}</h3><p>${text}</p></div></li>
        `).join('')}
      </ol>
    </section>
    <section class="report-section">
      <div class="wrap report-layout">
        <h2>${t.reportTitle}</h2>
        <div>
          <p>${t.reportBody}</p>
          <p>${t.reportExtra}</p>
          <a class="text-link" href="${url('guide/', '#step-5')}">${t.exportHelp} <span aria-hidden="true">→</span></a>
        </div>
      </div>
    </section>
    <section class="privacy wrap">
      <div class="privacy-symbol" aria-hidden="true">
        <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2">
          <rect x="11" y="21" width="26" height="21" rx="4"/>
          <path d="M16 21v-7a8 8 0 0 1 16 0v7M24 29v5"/>
        </svg>
      </div>
      <div>
        <h2>${t.privacyTitle}</h2>
        <p>${t.privacyBody}</p>
        <a class="text-link" href="${url('faq/', '#question-5')}">${t.privacyLink} <span aria-hidden="true">→</span></a>
      </div>
    </section>
    <section class="bottom-cta wrap">
      <h2>${t.startTitle}</h2>
      ${openApp()}
    </section>`;
  }

  const platforms = ['android', 'iphone'];
  const disclosureIcon = '<span class="disclosure-icon" aria-hidden="true"></span>';

  function installLinks() {
    return `<nav class="install-links" aria-label="${t.installTitle}">
      ${platforms.map((platform, index) => {
        const hash = '#install-' + platform;
        return `<a class="text-link" href="${page === 'guide' ? hash : url('guide/', hash)}">${t.installLabels[index]}</a>`;
      }).join('')}
    </nav>`;
  }

  function guide() {
    const install = `${openApp()}
      <div class="install-options">
        <h3>${t.installTitle}</h3>
        ${installLinks()}
        ${t.installSteps.map((steps, index) => `<section class="install-platform" id="install-${platforms[index]}" aria-labelledby="install-title-${platforms[index]}">
          <h4 id="install-title-${platforms[index]}">${t.installLabels[index]}</h4>
          <ol>${steps.map(step => `<li>${step}</li>`).join('')}</ol>
          ${platforms[index] === 'iphone' ? `<p>${t.iphoneInstallTip}</p>` : ''}
        </section>`).join('')}
        <p class="install-after">${t.installAfter}</p>
      </div>`;

    return `<div class="wrap">
      <header class="content-heading">
        <p class="eyebrow">${t.nav[1]}</p>
        <h1>${t.guideTitle}</h1>
        <p class="intro">${t.guideIntro}</p>
      </header>
      <div class="guide-layout">
        <aside>
          <nav aria-label="${t.guideSide}">
            <p class="eyebrow">${t.guideSide}</p>
            ${t.guideParts.map((title, index) => `
              <a href="#step-${index + 1}"><span>0${index + 1}</span>${title}</a>
            `).join('')}
          </nav>
        </aside>
        <div class="guide-steps">
          ${t.guideContent.map(([title, text, note], index) => `
            <section id="step-${index + 1}" class="guide-step">
              <span class="step-number">0${index + 1}</span>
              <h2>${title}</h2>
              <p>${text}</p>
              ${index === 0 ? install : ''}
              ${note ? `<div class="guide-note">${note}</div>` : ''}
              ${index === 4 ? `<a class="text-link" href="${url('faq/', '#question-10')}">${t.updateHelpLink} ${arrow}</a>` : ''}
            </section>
          `).join('')}
          <section class="caution"><h3>${t.cautionTitle}</h3><p>${t.caution}</p></section>
        </div>
      </div>
    </div>
    <section class="bottom-cta wrap">
      <h2>${t.questionTitle}</h2>
      <a class="button secondary" href="${url('faq/')}">${t.nav[2]} ${arrow}</a>
    </section>`;
  }

  function faq() {
    const topics = ['start', 'notes', 'data'];
    const questionsByTopic = [[0, 2, 1, 9, 10, 3], [11, 12, 13], [4, 5, 6, 14, 7, 15, 8]];
    return `<div class="wrap">
      <header class="content-heading">
        <p class="eyebrow">${t.nav[2]}</p>
        <h1>${t.faqTitle}</h1>
        <p class="intro">${t.faqIntro}</p>
        <a class="text-link" href="#question-10">${t.updateHelpLink} ${arrow}</a>
        <nav class="faq-topics" aria-label="${t.guideSide}">
          ${topics.map((topic, index) => `<a href="#faq-${topic}">${t.faqGroups[index]}</a>`).join('')}
        </nav>
      </header>
      <div class="faq-layout">
        ${questionsByTopic.map((questions, group) => `
          <section class="faq-group" id="faq-${topics[group]}">
            <h2>${t.faqGroups[group]}</h2>
            <div>
              ${questions.map(index => { const [question, answer, steps, note] = t.faqs[index]; return `
                <details id="question-${index + 1}">
                  <summary>${question}${disclosureIcon}</summary>
                  <div class="faq-answer"><p>${answer}</p>${index === 2 ? installLinks() : ''}${steps ? `<ol>${steps.map(step => `<li>${step}</li>`).join('')}</ol>` : ''}${note ? `<p>${note}</p>` : ''}</div>
                </details>
              `; }).join('')}
            </div>
          </section>
        `).join('')}
      </div>
      <section class="bottom-cta">
        <div><h2>${t.questionTitle}</h2><p>${t.questionBody}</p></div>
        <a class="button secondary" href="${url('guide/')}">${t.backGuide} ${arrow}</a>
      </section>
    </div>`;
  }
  const renderContent = { home, guide, faq };
  const descriptions = { home: t.intro, guide: t.guideIntro, faq: t.faqIntro };
  return `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${t.titles[page]}</title>
  <meta name="description" content="${descriptions[page]}">
  <link rel="canonical" href="${publicUrl(page, lang)}">
  ${languages.map(language => `<link rel="alternate" hreflang="${language}" href="${publicUrl(page, language)}">`).join('\n  ')}
  <link rel="icon" href="${root}app/icon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="${root}style.css">
  <script defer src="${root}site.js"></script>
</head>
<body data-page="${page}">
  <a class="skip" href="#content">${t.skip}</a>
  <header class="site-header">
    <div class="wrap header-inner">
      <a class="brand" href="${url()}" aria-label="Holter Diary">${logo}</a>
      <nav class="main-nav" aria-label="${lang === 'de' ? 'Hauptnavigation' : 'Main navigation'}">
        ${pages.map((name, index) => `
          <a href="${url(index === 0 ? '' : name + '/')}" ${page === name ? 'aria-current="page"' : ''}>${t.nav[index]}</a>
        `).join('')}
      </nav>
      <nav class="language" aria-label="${t.language}">
        ${languages.map(language => `
          <a href="${root}${pagePath(page, language)}" lang="${language}" hreflang="${language}" ${lang === language ? 'aria-current="true"' : ''}>${language.toUpperCase()}</a>
        `).join('')}
      </nav>
    </div>
  </header>
  <main id="content" tabindex="-1">${renderContent[page]()}</main>
  <footer>
    <div class="wrap footer-main">
      <div><a class="brand" href="${url()}" aria-label="Holter Diary">${logo}</a><p>${t.footer}</p></div>
      <div class="footer-links">
        <a href="https://github.com/nhanus/holter-diary">${t.project} ${arrow}</a>
        <a href="https://github.com/nhanus/holter-diary/releases">${t.releases} ${arrow}</a>
        <a href="https://github.com/nhanus/holter-diary/blob/main/LICENSE">${t.license} ${arrow}</a>
      </div>
    </div>
    <div class="wrap footer-bottom"><span>${t.beta} ${version}</span><p>${t.footerNote}</p></div>
  </footer>
</body>
</html>
`;
}
