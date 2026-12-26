import { layout, link, tabs, workflow, gallery } from './shared.mjs';
import { github, docs, projectSite, ILLUSTRATIVE_DATASETS } from './data.mjs';

const examples = tabs(
  'examples',
  'Test datasets',
  Object.entries(ILLUSTRATIVE_DATASETS).map(([id, d]) => [
    id,
    d.label,
    `<article class="example"><div><p class="eyebrow">${d.label} · Test data</p><h3>${d.title}</h3>
 <p>${d.input}</p>${link(docs + d.source, 'Validation notes')}</div>
 <div><dl class="metrics">${d.metrics.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
 <p>${d.meaning}</p><p><strong>Next check</strong> · ${d.action}</p></div></article>`,
  ]),
);

export default layout({
  study: true,
  title: 'BIZMIND | Sales Analytics Case Study by Ivan Lee Dorillo',
  description:
    'How I built and tested BIZMIND to uncover changes in sales and costs. Explore real interface captures, worked examples, forecasts and limitations.',
  body: `<section class="study-intro wrap section" id="challenge">
 <a class="back" href="index.html#bizmind">← Back to portfolio</a>
 <p class="eyebrow">BIZMIND · Independent project</p>
 <h1>What changed <em>behind the sales total?</em></h1>
 <p class="lead">A shop can sell more and still have less money left after costs. Finding out why means matching discounts, returns and expenses across dozens of spreadsheet columns.</p>
 <p>I built BIZMIND, an open-source, self-hosted application for business owners. I designed the import checks and reporting interface so owners can trace an AI-assisted recommendation back to the sales figures behind it.</p>
 <div class="actions">${link('#interactive-demo', 'Explore the test results', 'btn', 'down')}${link(projectSite, 'Explore BIZMIND')}</div>
 </section>
 <section class="tint" id="solution"><div class="wrap section">
 <div class="split-heading" id="approach"><h2>From file <em>to action.</em></h2>
 <p>Check sales and margin, identify account changes, compare historical trends, explore forecasts and review a written action plan.</p></div>
 ${workflow}
 <div class="showcase" data-reveal><p>Actual screens and PDF pages · Synthetic demo data and mock reports</p>${gallery(true)}</div>
 </div></section>
 <section class="wrap section" id="interactive-demo" data-reveal>
 <p class="eyebrow">Worked examples</p>
 <h2>Three questions the data can answer.</h2>
 <p>These are precomputed results from test files. They describe no customer outcomes. Each next check is a suggestion for the person reviewing the report.</p>
 ${examples}
 </section>
 <section class="trust" id="validation"><div class="wrap section">
 <div><p class="eyebrow">Development and testing</p><h2>What I had to fix.</h2></div>
 <div data-reveal><h3>Gross sales counted as net</h3>
 <p>An early import picked the wrong revenue column. I gave explicit headers priority and checked the arithmetic. Across Copperline’s full file, $7,553,248.66 gross less discounts and returns reconciled to $7,035,620.23 net, including a partial final month.</p>
 ${link(docs + 'V1_4_FINANCIAL_VALIDATION.md', 'Reconciliation record')}</div>
 <div data-reveal><h3>A report stopped mid-run</h3>
 <p>A large report exceeded the local database’s packet limit. After adjusting the limit, I verified that the interrupted mock run retained four stages and published once. Three consecutive browser runs also completed.</p>
 <p class="fine">Source · Local V1.6.4 recovery log, December 21, 2026.</p></div>
 </div></section>
 <section class="wrap section two" id="limitations">
 <div><p class="eyebrow">Limits and safeguards</p><h2>Where judgment <em>matters.</em></h2></div>
 <div class="notes">
 <h3>Missing information changes the answer.</h3><p>Missing costs limit profit analysis. A gap in a file can mean a store closed or a record went missing. Check coverage before comparing periods.</p>
 <h3>Forecasts have error.</h3><p>With enough history, BIZMIND tests projections against past periods. A new competitor or a sudden closure can change future sales.</p>
 <h3>People decide what to do.</h3><p>AI can misread context. Check suggestions against invoices, customer conversations and operating conditions. An association cannot establish a cause.</p>
 <details id="features"><summary>Architecture and review workflow</summary>
 <p>Laravel calculates totals with decimal arithmetic and tests forecasts using only earlier observations at each cutoff. React and TypeScript present results. A Phaser Pixel Office shows progress from the database queue.</p>
 <p>Mira checks the data. Jon and Lina draft sales and growth observations from aggregate evidence. Amara reviews their claims and Dev assembles the plan. The report validator checks totals, evidence and scheduling before publication.</p>
 <p>Owners can review an executive summary, a comprehensive report or an action plan and export a PDF.</p></details>
 <details><summary>Recorded test results and version scope</summary>
 <p>The V1.6.4 local candidate has 21 report consistency checks. The local December 21, 2026 recovery log records 232 SQLite tests, 13 MariaDB tests, 50 frontend tests and 29 office tests passing. The recovery exercise used a mock provider. These checks do not establish the accuracy of future predictions or AI advice.</p>
 <p>The public showcase identifies V1.6.2. The test counts describe local development.</p>
 ${link(docs + 'PROJECT_STATE.md', 'Earlier public test records')}</details>
 <div class="actions">${link(github + '/BIZMIND', 'View repository')}${link('index.html#contact', 'Let’s talk', 'btn', 'arrow')}</div></div>
 </section>`,
});
