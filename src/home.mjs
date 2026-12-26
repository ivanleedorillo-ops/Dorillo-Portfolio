import { PROJECT_CATALOG, projectSite, email } from './data.mjs';
import { layout, link, icon, gallery, workflow, contactLinks } from './shared.mjs';

// A working example of a feature idea, separate from the project catalog.
const days = [
  [
    'Saturday',
    [
      ['trail', 'Park walk', 'Riverside Park', '9 am'],
      ['art', 'Sketch club', 'Art Studio', '2 pm'],
    ],
  ],
  [
    'Sunday',
    [
      ['art', 'Poster making', 'Library', '10 am'],
      ['trail', 'Sunset hike', 'Hilltop Trail', '5 pm'],
    ],
  ],
];
const diagram = `<figure id="hero-workspace" aria-label="Illustrative weekend guide, from idea to working filter">
<div class="drawing">
<div class="brief paper" data-ws-panel="problem">
<strong>${icon('pencil')} Project idea</strong>
<p>What’s on nearby?</p>
<svg viewBox="0 0 200 80" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
<path d="M3 3q68-4 152 1M3 12h98M3 34v35h66V34zM83 34h86v35H83zM9 61l15-15 12 8 8-5 14 12M90 43h70m-70 10h46m-46 9h55"/>
</svg>
</div>
<svg class="flow" viewBox="0 0 154 80" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="2" aria-hidden="true">
<path stroke-dasharray="5 6" d="M4 31C50 -5 117 3 132 65"/><path d="m119 57 14 11 7-17"/></svg>
<div class="guide paper" data-ws-panel="build">
<div class="guide-title">${icon('calendar')} Weekend guide</div>
<ol class="logic" hidden>
<li>Collect a time and place</li><li>Check the date and time</li><li>Group events by day</li>
</ol>
<div class="schedule">
<div class="days" role="group" aria-label="Choose a day" hidden>${days.map(([day], i) => `<button type="button" aria-controls="events-${i}" aria-pressed="${!i}">${day}</button>`).join('')}</div>
<div aria-live="polite" aria-atomic="true">
${days.map(([day, events], i) => `<ul id="events-${i}" aria-label="${day}" ${i ? 'hidden' : ''}>${events.map(([art, name, place, time]) => `<li><img src="assets/images/${art}.svg" alt=""><span><strong>${name}</strong>${place}</span><b>${time}</b></li>`).join('')}</ul>`).join('')}
</div>
</div></div>
<div class="insight" data-ws-panel="solution"><span>${icon('bulb')}</span><div aria-live="polite" aria-atomic="true"><strong>A plan for the weekend</strong>Find local events by day.</div></div>
</div>
<figcaption><div class="stages" hidden aria-label="Explore the steps" role="group">
${['Idea', 'System', 'Solution'].map((t, i) => `${i ? icon('arrow') : ''}<button type="button" data-ws-stage="${['problem', 'build', 'solution'][i]}">${t}</button>`).join('')}</div>
<span>Illustrative demo</span></figcaption>
</figure>`;

const ideas = [
  ['tools', 'Build an application', 'Prototype a new idea.', 'internal'],
  ['folders', 'Organize information', 'Make records easier to find.', 'analytics'],
  ['loop', 'Simplify a workflow', 'Cut out repeated steps.', 'workflows'],
  ['check', 'Improve a system', 'Find bugs and test fixes.', 'testing'],
];
const capabilities = [
  [
    'internal',
    'tools',
    'Web applications',
    'I build interfaces that guide people through a task, like choosing a media format and tracking a download.',
    '#project-horizondownload',
    'Explore HorizonDownload',
  ],
  [
    'analytics',
    'bars',
    'Data and analytics',
    'I turn raw records into reports that show what changed, down to a single account.',
    'bizmind.html#interactive-demo',
    'See the BIZMIND examples',
  ],
  [
    'workflows',
    'loop',
    'Workflows and systems',
    'I design around each person’s tasks. In ResearchVault, students search the catalog and librarians manage studies.',
    '#project-researchvault',
    'Explore ResearchVault',
  ],
  [
    'ai',
    'spark',
    'AI-assisted tools',
    'I kept AI market commentary separate from calculated scores so readers can compare them.',
    '#project-horizonbias',
    'Explore HorizonBias',
  ],
  [
    'testing',
    'check',
    'Testing and problem-solving',
    'I reproduce problems and test the fix, including how an interrupted workflow resumes.',
    'bizmind.html#validation',
    'Read the recovery notes',
  ],
];
function card([id, item]) {
  const info = `<h3>${item.title}</h3><p>${item.purpose} ${item.role}</p>`;
  const photo = `<a href="${item.image}" class="preview" data-expand><img src="${item.image}" alt="${item.alt}" loading="lazy"><span>${icon('expand')}<span class="sr">Expand image</span></span></a>`;
  const detail =
    id === 'bizmind'
      ? link('bizmind.html', 'View case study', 'link', 'arrow')
      : `<details class="project-info">
 <summary>View project ${icon('arrow')}</summary>
 <div><p>${item.detail}</p><p>${item.evidence}</p><p class="stack">${item.stack}</p>
 <div class="actions">${item.links.map(({ href, label }) => link(href, label)).join('')}</div></div></details>`;
  return `<article class="project-card" ${item.team ? '' : `data-project-categories="${item.categories}"`} id="project-${id}" data-reveal>
 ${photo}<div class="card-content">${info}${detail}</div></article>`;
}
const projects = Object.entries(PROJECT_CATALOG);
const steps = [
  ['Understand', 'I ask who needs this and what success looks like.'],
  ['Plan', 'I break requirements into tasks and set priorities.'],
  ['Build', 'I share a working version for early feedback.'],
  ['Verify', 'I test everyday tasks and investigate unexpected results.'],
  ['Improve', 'I refine the design using feedback and test results.'],
];
const inquiries = [
  'Website or web application',
  'AI-assisted application',
  'Data and analytics',
  'Existing system improvement',
  'Personal project',
  'Collaboration',
  'Employment opportunity',
  'General inquiry',
  'Other',
];
function field(name, label, input) {
  return `<div class="field"><label for="contact-${name}">${label}</label>${input.replace('>', ` id="contact-${name}" name="${name}" required aria-describedby="error-${name}">`)}<span class="error" id="error-${name}"></span></div>`;
}
const form = `<form id="contact-form" action="https://formsubmit.co/${email}" method="post">
<input type="text" name="_honey" tabindex="-1" autocomplete="off" hidden>
<div class="pair">
${field('name', 'Your name', '<input autocomplete="name" minlength="2" maxlength="100">')}
${field('email', 'Email', '<input type="email" autocomplete="email" maxlength="254">')}
</div>
<label>Organization <span>(optional)</span><input name="organization" autocomplete="organization" maxlength="120"></label>
${field('inquiryType', 'Type of inquiry', `<select><option value="">Choose a type</option>${inquiries.map((t) => `<option>${t}</option>`).join('')}</select>`)}
${field('message', 'Tell me about your idea', '<textarea rows="4" minlength="10" maxlength="1200" placeholder="A project, a question or a role you’d like to discuss…"></textarea>')}
<details><summary>Additional details (optional)</summary><label>Anything else you’d like me to know?<textarea name="details" rows="2" maxlength="400"></textarea></label></details>
<p class="fine">Sent via FormSubmit. Please omit sensitive information.</p>
<button class="btn" id="contact-submit" type="submit">Send inquiry ${icon('arrow')}</button>
<div id="contact-status" role="status" aria-live="polite"></div>
</form>`;
export default layout({
  title: 'Ivan Lee Dorillo | Independent Digital Developer',
  description:
    'I’m Ivan Lee Dorillo, an independent digital developer. Explore my web applications, AI-assisted tools and open-source projects, from first idea to testing.',
  body: `<section id="home" class="wrap hero">
 <div><p class="intro"><span></span>Hi, I’m Ivan Lee Dorillo</p>
 <h1>Turning ideas<br> into useful<br> <em>digital experiences.</em></h1>
 <p class="lead">I’m an independent digital developer. I build websites, web apps and AI-assisted tools for individuals, teams and businesses.</p>
 <div class="actions">${link('#contact', 'Let’s build something', 'btn', 'arrow')}${link('#projects', 'Explore my work', 'btn outline', 'down')}</div>
 </div>${diagram}</section>
 <section class="needs"><div class="wrap"><h2>Ideas I can help bring to life</h2><div data-reveal-stagger>
 ${ideas.map(([symbol, title, desc, to]) => `<a href="#${to}" data-reveal>${icon(symbol)}<div><strong>${title}</strong>${desc}</div></a>`).join('')}
 </div></div></section>
 <section id="bizmind" class="wrap section">
 <div class="feature" data-reveal-stagger>
 <div data-reveal><p class="eyebrow">Featured case study</p>
 <h2>BIZMIND</h2><h3>Why did sales fall?</h3>
 <p>I built BIZMIND to check sales files, compare trends and produce forecasts and AI-assisted reports for review.</p>
 <div class="finding" data-reveal><strong>Clifton · Test data, 2024–25</strong>
 Sales fell £113,991.29. One account dropped £171,621.57 while the rest grew £57,630.28. I’d check that account first.</div>
 <div class="actions">${link('bizmind.html', 'Read the case study', 'btn', 'arrow')}${link(projectSite, 'Explore BIZMIND')}</div></div>
 <div data-reveal>${gallery()}<p class="fine">Actual application screens · Synthetic demo data</p></div></div>
 ${workflow}</section>
 <section id="solutions" class="tint"><div class="wrap section two">
 <div><p class="eyebrow">Capabilities</p><h2>What I can bring <em>to your project.</em></h2>
 <p class="cap-intro">I can prototype a new idea or improve an existing tool.</p>
 ${link('#collaborations', 'See team contributions', 'link', 'arrow')}</div>
 <div data-reveal-stagger>${capabilities
   .map(
     ([id, symbol, title, answer, url, label]) => `<article class="service" id="${id}" data-reveal>
 ${icon(symbol)}<div><h3>${title}</h3><p>${answer}</p>${link(url, label, 'link', 'arrow')}</div></article>`,
   )
   .join('')}</div>
 </div></section>
 <section id="projects" class="wrap section">
 <p class="eyebrow">Project library</p><h2>Selected work.</h2>
 <div class="filters" role="group" aria-label="Filter projects" hidden>${Object.entries({
   featured: 'Featured',
   all: 'All projects',
   business: 'Business apps',
   data: 'AI &amp; data',
   web: 'Web apps',
   learning: 'Learning',
 })
   .map(([key, label]) => `<button data-filter="${key}">${label}</button>`)
   .join('')}</div>
 <div role="status" class="sr" id="count"></div>
 <div class="projects" data-reveal-stagger>${projects
   .filter(([, p]) => !p.team)
   .map(card)
   .join('\n')}</div>
 <div id="collaborations"><h2>Team contributions</h2>
 <div class="team" data-reveal-stagger>${projects
   .filter(([, p]) => p.team)
   .map(card)
   .join('\n')}</div></div>
 </section>
 <section class="trust" id="trust"><div class="wrap section" data-reveal>
 <div><p class="eyebrow">Quality checks</p><h2>How I check my work.</h2></div>
 <div><h3>Trace the totals</h3><p>Checking a BIZMIND report against its source revealed gross sales labeled as net. I fixed and documented the import rule.</p>${link('bizmind.html#validation', 'Read the test notes', 'link', 'arrow')}</div>
 <div><h3>Test interrupted work</h3><p>I reproduced a stalled report and verified that recovery published it once without repeating completed steps.</p></div>
 </div></section>
 <section id="process" class="wrap section"><p class="eyebrow">My process</p><h2>Working together.</h2>
 <ol class="timeline">${steps.map(([name, text], i) => `<li class="timeline-step" data-reveal><span class="marker">0${i + 1}</span>${i < 4 ? '<span class="timeline-connector" aria-hidden="true"></span>' : ''}<h3>${name}</h3><p>${text}</p></li>`).join('')}</ol>
 </section>
 <section id="about" class="tint"><div class="wrap section about">
 <img src="assets/images/profile/ivan-dorillo-portrait.webp" alt="Ivan Lee Dorillo" loading="lazy" data-reveal>
 <div data-reveal><p class="eyebrow">About me</p><h2>Hi, I’m <em>Ivan.</em></h2>
 <p>I’m an independent digital developer from Bulacan, Philippines, studying Information Technology at Baliuag Polytechnic College.</p>
 <p>I like figuring out how systems work and where people get stuck. I sketch the steps, prototype with AI assistance, test the result and document what I learn.</p>
 <details><summary>Technical experience</summary>
 <dl><dt>Web development</dt><dd>My projects use HTML, CSS, JavaScript, PHP, Laravel, TypeScript and React. I’m continuing to practice core PHP through small exercises.</dd>
 <dt>Databases and tools</dt><dd>I’ve used MySQL, MariaDB and SQLite in projects. Git, Vite and XAMPP support my development workflow.</dd>
 <dt>AI-assisted development</dt><dd>I use AI to prototype features and explore implementation options. My projects include Gemini integration and mock providers for testing.</dd>
 <dt>System design and workflows</dt><dd>I’m comfortable breaking requirements into steps, tracing data through a system and documenting decisions.</dd>
 <dt>Software testing and debugging</dt><dd>I’m comfortable reproducing issues and checking results manually. My projects also use PHPUnit, Vitest and Playwright.</dd></dl></details>
 </div></div></section>
 <section id="contact" class="wrap section two">
 <div data-reveal><p class="eyebrow">Get in touch</p><h2>Let’s build <em>something together.</em></h2>
 <p>Tell me about a personal project, product idea or system you’d like to improve. I welcome collaborations and job opportunities too.</p>
 ${contactLinks}</div>${form}</section>
 <dialog id="project-modal" aria-labelledby="project-title">
 <div class="dialog-bar"><h2 id="project-title"></h2><button autofocus aria-label="Close project">${icon('close')}</button></div>
 <div class="project-body"></div></dialog>`,
});
