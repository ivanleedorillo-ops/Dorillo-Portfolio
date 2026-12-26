export const github = 'https://github.com/ivanleedorillo-ops';
export const projectSite = 'https://ivanleedorillo-ops.github.io/BIZMIND/';
export const docs = github + '/BIZMIND/blob/main/docs/';
export const email = 'ivanleedorillo@gmail.com';
export const linkedin = 'https://www.linkedin.com/in/ivan-lee-dorillo-0585aa426/';

export const PROJECT_CATALOG = {
  bizmind: {
    title: 'BIZMIND',
    categories: 'featured,business,data,web',
    image: 'assets/images/bizmind/office-preview.webp',
    alt: 'Isometric Pixel Office with five analysis workstations',
    purpose: 'Explain changes in sales.',
    role: 'I built the import and reporting workflow.',
    links: [{ href: 'bizmind.html', label: 'Read case study' }],
  },
  horizonbias: {
    title: 'HorizonBias',
    categories: 'featured,data,web',
    image: 'assets/images/projects/horizon-bias.webp',
    alt: 'HorizonBias landing page with a sample spot gold summary',
    purpose: 'Compare gold market trends across seven timeframes.',
    role: 'I built the scoring dashboard and AI panel.',
    detail:
      'Market researchers can compare completed price intervals, inspect what changed since the last update and export a snapshot. Separating the calculation from the economic commentary keeps each score traceable.',
    evidence:
      'The local demo uses dated sample prices. History tests cover repeated observations. Live feeds need provider access. This research tool offers no trading advice, signals or execution.',
    stack: 'Laravel · MySQL · Alpine.js · PHPUnit',
    links: [{ href: github + '/HorizonBias', label: 'GitHub' }],
  },
  horizondownload: {
    title: 'HorizonDownload',
    categories: 'featured,web',
    image: 'assets/images/projects/horizon-download.webp',
    alt: 'HorizonDownload link input and media analysis screen',
    purpose: 'Prepare authorized video or audio for download.',
    role: 'I built a queue that combines separate video and audio tracks.',
    detail:
      'People with permission to save public media can choose an available format, follow progress and retrieve a file with a temporary link. Processing takes place outside the page so long jobs can be tracked and cancelled.',
    evidence:
      'The repository records 222 PHPUnit tests and 90 browser runs. Automated fixtures cannot predict platform changes. The public preview is static and the worker runs locally.',
    stack: 'Laravel · Alpine.js · FFmpeg · yt-dlp · Playwright',
    links: [
      { href: github + '/HorizonDownload', label: 'GitHub' },
      { href: 'https://ivanleedorillo-ops.github.io/HorizonDownload/', label: 'Public preview' },
    ],
  },
  researchvault: {
    title: 'ResearchVault',
    categories: 'business,web',
    image: 'assets/images/projects/research-vault.webp',
    alt: 'School research catalog with search and browse controls',
    purpose: 'Find approved student research.',
    role: 'I helped build the catalog and librarian tools.',
    detail:
      'The challenge is keeping public discovery separate from staff work. Students can search the catalog while administrators have separate paper and file management screens.',
    evidence:
      'The repository includes separate search and administration routes and file handling. This academic project is still in development.',
    stack: 'Laravel · Blade · MySQL',
    links: [{ href: github + '/ResearchVault', label: 'GitHub' }],
  },
  secretwall: {
    title: 'SecretWall',
    categories: 'web',
    image: 'assets/images/projects/secret-wall.webp',
    alt: 'SecretWall community homepage with a Post Secret button',
    purpose: 'Share thoughts anonymously.',
    role: 'I built the posting flow and category filters.',
    detail:
      'This personal project lets visitors submit messages and browse recent posts. The design challenge was making it easy to switch from reading to writing.',
    evidence:
      'The screenshot shows the posting entry point. The original free host could not be verified. Avoid sharing private information.',
    stack: 'PHP · MySQL · HTML · CSS',
    links: [],
  },
  craigslist: {
    title: 'Craigslist Redesign',
    categories: 'learning',
    image: 'assets/images/projects/craigslist-redesign.webp',
    alt: 'Classifieds concept with prominent search and location controls',
    purpose: 'Make local classifieds easier to search.',
    role: 'I designed and built a search-first homepage.',
    detail:
      'For people browsing local listings, I moved location selection and search ahead of the dense category list. The capture shows how the posting and sign-in actions fit alongside them.',
    evidence:
      'Independent design exercise. The prototype is archived and has no measured usability results or affiliation with Craigslist.',
    stack: 'HTML · CSS · Interface design',
    links: [],
  },
  phplearning: {
    title: 'PHP Learning Journey',
    categories: 'learning',
    image: 'assets/images/projects/php-learning-journey.webp',
    alt: 'PHP Learning Journey introduction and lesson navigation',
    purpose: 'Practice backend development.',
    role: 'I wrote and organized PHP exercises.',
    detail:
      'I break each topic into a practice task so I can revisit individual concepts and follow how values move through a program.',
    evidence:
      'The repository records variables and data types as complete. Its broader syllabus includes forms and MySQL. This is an ongoing learning log.',
    stack: 'PHP · XAMPP · Git',
    links: [{ href: github + '/PHP-Learning-Journey', label: 'GitHub' }],
  },
  cornercravings: {
    title: 'Corner Cravings',
    team: true,
    image: 'assets/images/projects/corner-cravings.webp',
    alt: 'Corner Cravings restaurant landing page and menu link',
    purpose: 'A restaurant ordering prototype.',
    role: 'I adapted Figma layouts for mobile and connected customer and staff order screens.',
    detail:
      'Customers need to browse a menu on a phone while staff need to follow incoming orders. I contributed responsive layouts and ordering flows to Rheywin Darantan’s team repository.',
    evidence:
      'Five of my pull requests were merged. The prototype demonstrates an ordering journey without establishing live order fulfillment.',
    stack: 'HTML · CSS · JavaScript · GitHub pull requests',
    links: [{ href: 'https://github.com/rheywindarantan-web/Corner-Cravings', label: 'Team repository' }],
  },
  ohanabiz: {
    title: 'Ohana Biz',
    team: true,
    image: 'assets/images/projects/ohana-biz.webp',
    alt: 'Ohana business services portal with client sign-in',
    purpose: 'A portal where clients track document requests.',
    role: 'I contributed to the team project.',
    detail:
      'The team brought service information, registration and sign-in together so clients could find the right service and follow document progress.',
    evidence:
      'The public site shows service and account entry points. Signed-in workflows require an account.',
    stack: 'PHP · HTML · CSS',
    links: [{ href: 'https://ohanabiz.xo.je/index.php', label: 'Public site' }],
  },
};

export const BIZMIND_SHOWCASE_TABS = {
  office: {
    label: 'Pixel Office',
    file: 'hq-workspace-light',
    dark: 'hq-workspace-dark',
    alt: 'Isometric Pixel Office with the analysis queue beside the workstations',
    caption: 'Follow each stage of a sales review in the Pixel Office.',
  },
  analytics: {
    label: 'Analytics',
    file: 'ui-analytics',
    alt: 'HarvestMart sales showing 876 receipts and 21.14% gross margin',
    caption: 'Check the dates covered before comparing revenue and gross profit.',
  },
  forecast: {
    label: 'Forecast',
    file: 'ui-forecast',
    alt: 'Revenue history ending in a shaded four-week projection',
    caption: 'Compare historical sales with a four-week estimate and its range.',
  },
  report: {
    label: 'Report',
    file: 'ui-report-cover',
    alt: 'Mock strategic report open at the executive summary',
    caption: 'Switch between the executive overview, full report and action plan.',
  },
  import: {
    label: 'CSV import',
    file: 'ui-import',
    alt: 'HarvestMart import review showing recognized headers and data quality',
    caption: 'Review how the file was read before accepting its totals.',
  },
  executive: {
    label: 'Executive PDF',
    file: 'executive',
    alt: 'Copperline executive overview with provisional revenue, contribution and costs',
    caption: 'The executive PDF flags incomplete coverage beside the headline figures.',
  },
  action: {
    label: 'Action plan',
    file: 'action',
    alt: 'Action plan listing checks, owners, timing and decision criteria',
    caption: 'The plan pairs recommendations with an owner and a way to check progress.',
  },
};
export const BIZMIND_STAGE_DETAILS = [
  ['Upload', 'Review a sales CSV.'],
  ['Analyze', 'Check totals and trends.'],
  ['Review', 'Question the findings.'],
  ['Plan', 'Choose a next step.'],
];
export const ILLUSTRATIVE_DATASETS = {
  copperline: {
    label: 'Copperline',
    title: 'Sales rose. What was left over?',
    input:
      '734 summary rows across three channels from 2022 to 2026. This comparison uses complete calendar years for online sales.',
    metrics: [
      ['2024 net sales', '$380,451.51'],
      ['2025 net sales', '$474,054.43'],
      ['2024 contribution', '$56,654.32'],
      ['2025 contribution', '−$18,133.81'],
    ],
    meaning:
      'After product, shipping and marketing costs, the online channel went from a surplus to a loss. This measure excludes other overhead.',
    action: 'Check discount rules, shipping invoices and ad spend before extending the promotion.',
    source: 'V1_4_FINANCIAL_VALIDATION.md',
  },
  clifton: {
    label: 'Clifton',
    title: 'Was the sales decline widespread?',
    input: '4,524 invoices and credits from 2021 to 2025, grouped by anonymous account for this comparison.',
    metrics: [
      ['2024 net sales', '£461,347.99'],
      ['2025 net sales', '£347,356.70'],
      ['One account', '−£171,621.57'],
      ['Other accounts', '+£57,630.28'],
    ],
    meaning:
      'Net sales fell £113,991.29. One account more than explains the decline. The rest grew together. The records alone cannot explain why orders changed.',
    action: 'Review order history with the account lead before changing prices across the business.',
    source: 'V1_6_1_ANALYSIS_RUN_LIFECYCLE.md',
  },
  harvestmart: {
    label: 'HarvestMart',
    title: 'Can we compare this year with last year?',
    input: '960 sales lines from December 2025 through November 2026. The file covers one year.',
    metrics: [
      ['Receipts', '876'],
      ['Net sales', '₱713,601.55'],
      ['Gross profit', '₱150,884.55'],
      ['Gross margin', '21.14%'],
    ],
    meaning:
      'Product costs support a gross margin calculation. The file has no prior year to compare, so annual growth stays unavailable.',
    action: 'Obtain the previous year’s export and confirm both periods cover the same trading dates.',
    source: 'PROJECT_STATE.md',
  },
};
