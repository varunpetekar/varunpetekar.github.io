// Single source of truth. Every chart, list and SQL table on the site is built from this file.
const DATA = {
  roles: [
    { org: 'Execiva', title: 'Data Engineer & Analyst', start: '2024-08', end: null, points: [
      "Own a US music-royalty client's data platform end to end, working directly with its CEO, directors and data-team managers.",
      'Built 10 Power BI dashboards (DAX, Power Query, star schema, RLS) on 500 GB+ BigQuery and PostgreSQL tables, including the quarterly income dashboard leadership uses for budget planning.',
      'Automated income analysis with Claude Skills on BigQuery, cutting reports that took days to minutes for 30+ users.',
      'Cut BigQuery spend by about 30% with partitioning, clustering and scheduled queries, plus guardrails against AI-driven cost spikes.',
      'Built CRM automations (HubSpot, Concord) and reports solo for 10+ other US clients, from first call to production, improving reporting efficiency by about 60%.' ] },
    { org: 'Pacecon Technosys', title: 'Application Developer Intern', start: '2024-05', end: '2024-08', points: [
      "Built and deployed the Python API layer connecting the app's frontend and backend, working with the dev team.",
      'Integrated 3 third-party APIs and fixed 15+ critical data bugs, speeding data retrieval by 50%.' ] }
  ],
  education: [
    { name: 'B.Sc. Information Technology', org: 'Pragati College of Arts & Commerce, Mumbai University', start: '2021-07', end: '2024-04', url: 'https://pragaticollegedombivli.org/' },
    { name: 'HSC Commerce', org: 'S. H. Jhondhale Polytechnic, Maharashtra State Board', start: '2019-08', end: '2021-04', url: 'http://vjegpolytechnic.com/' }
  ],
  certs: [
    { name: 'NumPy Programming Mastery: Learn Python for Data Analysis', short: 'NumPy', org: 'Udemy', date: '2025-05', url: 'https://www.udemy.com/certificate/UC-0cba5b8d-3706-4a74-bd4d-01d4dcb76759/' },
    { name: 'Google Cloud Platform (GCP) Fundamentals', short: 'GCP', org: 'Udemy', date: '2025-02', url: 'https://www.udemy.com/certificate/UC-fa55bfaf-0762-455d-9a84-1daba96016a3/' },
    { name: 'Microsoft Power BI: Data Analysis & Visualization', short: 'Power BI', org: 'Udemy', date: '2025-01', url: 'https://www.udemy.com/certificate/UC-41e04513-20af-487c-8450-65305b425855/' }
  ],
  impact: [
    { metric: 'Reporting efficiency', short: 'Reporting efficiency', pct: 60, dir: 'up', org: 'Execiva' },
    { metric: 'Data retrieval speed', short: 'Data retrieval speed', pct: 50, dir: 'up', org: 'Pacecon Technosys' },
    { metric: 'BigQuery spend', short: 'BigQuery spend', pct: 30, dir: 'down', org: 'Execiva' }
  ],
  // First card on the Overview: one tab per target role. Each result is [number, what it means, link, icon]
  fit: [
    { role: 'Data engineer', say: 'I bring large, messy data into one place and keep it correct, affordable and automatic.', results: [
      ['~19 hours', 'to load a 386 GB dataset with nobody watching. By hand it took about 4 days.', '#projects/rights', 'clock'],
      ['~30%', 'lower BigQuery bill for a client, from partitioning and clustering.', '#cost', 'down'],
      ['220', 'data checks passed in a typical weekly load, before anyone sees the numbers.', '#projects/charts', 'shield'] ],
      tools: { py: 'Python', bq: 'BigQuery', sql: 'SQL Server', run: 'Cloud Run', docker: 'Docker' } },
    { role: 'Data analyst', say: 'I turn raw tables into clear reports that leaders use to plan and decide.', results: [
      ['30+ users', 'get income reports in minutes. The same reports used to take days.', '#projects/migration', 'users'],
      ['~60%', 'better reporting efficiency for 10+ US clients.', '#career', 'chart'],
      ['17 pages', 'in one Power BI report on win rates, regions and forecasts.', '#projects/bids', 'file'] ],
      tools: { pbi: 'Power BI', db: 'SQL', excel: 'Excel', py: 'Python', bq: 'BigQuery', claude: 'Claude' } },
    { role: 'Backend', say: 'I build the APIs, secure sign-in and scheduled jobs that other systems rely on.', results: [
      ['5,000+', 'records synced between two business systems every night.', '#projects/concord', 'sync'],
      ['12 partners', 'collected from by one job that keeps going when a server is down.', '#projects/societies', 'server'],
      ['50%', 'faster data retrieval after I integrated 3 APIs and fixed 15+ data bugs.', '#career', 'spark'] ],
      tools: { py: 'Python', fastapi: 'FastAPI', pg: 'PostgreSQL', mcp: 'MCP', docker: 'Docker', run: 'Cloud Run' } }
  ],
  // Invented numbers for the Power BI demo. Never replace these with client data.
  demoBids: {
    months: ['Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'],
    sectors: {
      'Data center': { bids: [6, 7, 5, 8, 9, 11, 10, 12, 13, 12, 14, 15], won: [2, 2, 2, 3, 3, 5, 4, 6, 6, 6, 7, 8] },
      'Healthcare': { bids: [12, 11, 8, 13, 12, 14, 15, 13, 12, 14, 13, 16], won: [4, 3, 2, 4, 5, 5, 4, 5, 4, 5, 6, 6] },
      'Complex construction': { bids: [9, 8, 6, 9, 10, 9, 11, 10, 8, 9, 10, 9], won: [2, 1, 1, 2, 2, 3, 2, 2, 1, 2, 3, 2] }
    }
  },
  // Before and after figures measured on real data while doing the work
  benchmarks: [
    { what: 'BigQuery data billed per song lookup', how: 'Replaced a four-table join with one pre-joined table clustered by recording code.', before: 197, after: 29, unit: 'MB' },
    { what: 'First load of a 50,000-work summary page', how: 'Stopped loading an 18 MB catalogue the page never needed.', before: 14.9, after: 1.8, unit: 's' },
    { what: 'Finding a song’s writers and publishers', how: 'Swapped a rate-limited public API for our own BigQuery mirror. Tested on five songs.', before: 6, after: 1.4, unit: 's' }
  ],
  projects: [
    { id: 'mcp', name: 'MCP servers that connect Claude to company data', short: 'MCP servers', kind: 'Client', figure: '73 tools', unit: 'across three MCP servers',
      text: ['One server gives Claude governed SQL access to the BigQuery warehouse. It accepts read-only queries, estimates the cost of each one first, and asks for confirmation before a large scan.',
        'The second reads YouTube rights and analytics data, with every user signing in through their own Google account. The third finds film and TV productions and matches catalogue tracks to pitch to them.'],
      flow: ['Question in plain English', 'Claude', 'MCP server with cost checks', 'BigQuery, YouTube, HubSpot', 'Answer in minutes'],
      icons: ['chat', 'claude', 'mcp', 'bq youtube hub', 'clock'],
      tools: ['Python', 'MCP', 'Claude', 'BigQuery', 'Cloud Run', 'Docker', 'OAuth', 'HubSpot'] },
    { id: 'migration', name: 'SQL Server to BigQuery migration and AI reporting layer', short: 'BigQuery migration', kind: 'Client', figure: '5+ TB', unit: 'migrated, in 10 tables of 500 GB+ each',
      text: ['Migrated 10 SQL Server tables from .bak backups to BigQuery through Python batch loads and streaming, with schema mapping and row-count validation.',
        'Then connected the warehouse to Claude with MCP servers and Claude Skills that define table relationships, so non-technical staff can query and report on it safely.'],
      flow: ['SQL Server .bak backups', 'Python batch loads and streaming', 'BigQuery', 'MCP servers and Claude Skills', 'Non-technical staff'],
      icons: ['sql', 'py', 'bq', 'mcp claude', 'users'],
      tools: ['Python', 'SQL Server', 'SSMS', 'BigQuery', 'Claude', 'MCP'] },
    { id: 'rights', name: 'Music rights data pipeline', short: 'Rights pipeline', kind: 'Client', figure: '1.15 billion', unit: 'rows in the largest table, 386 GB per load',
      text: ['An automated pipeline that downloads the full US mechanical rights dataset over SFTP, stages it in Cloud Storage and rebuilds 16 BigQuery tables.',
        'It resumes broken downloads, emails its status, logs its own cost and shuts its server down when finished. A job that took about 4 days by hand now takes about 19 hours with nobody watching.'],
      flow: ['SFTP server', 'Resumable parallel download', 'Cloud Storage', 'BigQuery, 16 tables', 'Status email'],
      icons: ['server', 'down', 'gcs', 'bq', 'mail'],
      tools: ['Python', 'BigQuery', 'Cloud Storage', 'Compute Engine', 'Secret Manager', 'SFTP'] },
    { id: 'bids', name: 'Bid win-rate report in Power BI', short: 'Power BI bids', kind: 'Client', figure: '17 pages', unit: 'on win rates, estimators, regions and forecasts',
      text: ['A Power BI report that shows a contractor which bids it wins, where, and with which estimators. It covers sectors such as data centers and healthcare, with maps and forecasting pages.',
        'A Python script cleans the raw exports first: it finds the real header row, fixes dates and assigns each bid to a fiscal year that starts in October.'],
      flow: ['CRM exports in Excel', 'Python cleaning', 'Power BI data model', '17 report pages'],
      icons: ['excel', 'py', 'pbi', 'chart'],
      tools: ['Power BI', 'Python', 'Pandas', 'Excel'], demo: true },
    { id: 'royalty', name: 'Royalty audit platform', short: 'Royalty platform', kind: 'Team', figure: '380+ commits', unit: 'from me, about a third of the codebase history',
      text: ['A platform that scans an artist’s catalogue and shows where royalties are going uncollected. It combines a web dashboard, a backend API, a Python scanning service and PostgreSQL.',
        'I worked on the backend: the public API and its MCP server with OAuth 2.1 sign-in, the monthly catalogue refresh, cost and API monitoring, and the BigQuery performance work. I also worked on the AI-music and derivative-work detection. Teammates led the front end and the Spring Boot foundation.'],
      flow: ['Artist signs up', 'Python scanning service', 'BigQuery and music APIs', 'Backend API and PostgreSQL', 'Web dashboard'],
      icons: ['users', 'py', 'bq music', 'server pg', 'grid'],
      tools: ['Python', 'BigQuery', 'PostgreSQL', 'FastAPI', 'MCP', 'OAuth', 'GitHub Actions', 'REST APIs'] },
    { id: 'charts', name: 'Music chart tracker', short: 'Chart tracker', kind: 'Team', figure: '12 tables', unit: 'refreshed every Friday, with 220 data checks on a typical run',
      text: ['I built a weekly Cloud Run job that collects music charts from web pages and PDFs, checks the data and loads it into BigQuery.',
        'I then added a tracker to the client’s dashboard that matches chart and playlist songs to their catalogue by recording code, work code and fuzzy name matching, so staff can see which of their songs are charting.'],
      flow: ['Chart pages and PDFs', 'Weekly Cloud Run job', 'Data quality checks', 'BigQuery', 'Matches in the dashboard'],
      icons: ['file', 'run', 'shield', 'bq', 'grid'],
      tools: ['Python', 'BigQuery', 'Cloud Run', 'Docker', 'HubSpot'] },
    { id: 'societies', name: 'Royalty statement collector', short: 'Statement collector', kind: 'Client', figure: '12 partners', unit: 'mirrored to Cloud Storage by one serverless job',
      text: ['A Cloud Run job that signs in to 12 royalty societies and partners over SFTP or FTP and copies only the new files to Cloud Storage.',
        'It never deletes anything, retries failed logins, and keeps going when one partner is down. Passwords stay in Secret Manager.'],
      flow: ['12 partner servers', 'SFTP and FTP connections', 'Only new files', 'Cloud Storage'],
      icons: ['server', 'sync', 'filter', 'gcs'],
      tools: ['Python', 'Cloud Run', 'Cloud Storage', 'Secret Manager', 'SFTP'] },
    { id: 'concord', name: 'Concord to HubSpot sync pipeline', short: 'Concord sync', kind: 'Client', figure: '5,000+', unit: 'records synced nightly at 12:00 AM ET',
      text: ['A containerized Python ETL on Cloud Run that moves client and agreement records from the Concord API into mapped HubSpot fields every night.',
        'Error handling, logging and email alerts are built in. It replaced error-prone manual entry.'],
      flow: ['Concord API', 'Python ETL in Docker', 'Cloud Run, nightly', 'Mapped HubSpot fields'],
      icons: ['file', 'py docker', 'run', 'hub'],
      tools: ['Python', 'Docker', 'Cloud Run', 'REST APIs', 'HubSpot'] },
    { id: 'bots', name: 'Desktop bots for software with no API', short: 'Desktop bots', kind: 'Client', figure: '6 bots', unit: 'running days of data entry unattended',
      text: ['The client’s royalty software has no API, so these bots read the screen with computer vision and work it the way a person would.',
        'They create profiles, map songs, composers and titles, and export registration files overnight. Each is packaged so staff can run it without installing Python.'],
      flow: ['Excel or CSV list', 'Screen recognition', 'Royalty software', 'Overnight run'],
      icons: ['excel', 'scan', 'window', 'clock'],
      tools: ['Python', 'OpenCV', 'pywinauto', 'mss', 'PyInstaller'] },
    { id: 'content', name: 'Content automation, YouTube to Instagram', short: 'Content automation', kind: 'Personal', figure: 'Daily', unit: 'scheduled runs with no manual step',
      text: ['Finds trending YouTube gaming Shorts, filters them by length, language and region, and skips anything already logged in Google Sheets.',
        'Gemini writes each caption with creator credit, the Instagram Graph API publishes, and every run ends with a summary email of posts, skips and errors.'],
      flow: ['YouTube Data API', 'Language and region filters', 'Gemini captions', 'Instagram Graph API', 'Summary email'],
      icons: ['youtube', 'filter', 'gemini', 'insta', 'mail'],
      tools: ['Python', 'Gemini', 'GitHub Actions', 'REST APIs', 'Google Sheets'],
      link: { url: 'https://github.com/varunpetekar/ultimate-content-automation', label: 'View the code on GitHub' } },
    { id: 'redline', name: 'REDLINE streaming web app', short: 'REDLINE', kind: 'Personal', figure: '~7,600', unit: 'lines of Python and vanilla JavaScript',
      text: ['An installable web app designed and built solo. One Python server handles the site and its APIs, with a Redis cache that falls back to memory and per-IP rate limiting on TMDB lookups.',
        'The front end has a custom video player with seek-bar previews, quality and audio pickers, saved progress, and TV-remote navigation.'],
      flow: ['TMDB API', 'Python server with rate limiting', 'Redis cache', 'Installable web app'],
      icons: ['tmdb', 'py', 'redis', 'phone'],
      tools: ['Python', 'JavaScript', 'Redis', 'REST APIs', 'Gunicorn', 'Render'],
      link: { url: 'https://redline-vaci.onrender.com/', label: 'Open the live app' } }
  ],
  skills: {
    'Languages': ['SQL', 'Python', 'Pandas', 'NumPy', 'JavaScript'],
    'Warehouses and databases': ['BigQuery', 'PostgreSQL', 'SQL Server', 'MySQL'],
    'Data engineering and cloud': ['Google Cloud', 'Cloud Run', 'Cloud Storage', 'Compute Engine', 'Secret Manager', 'Pub/Sub', 'ETL/ELT', 'SFTP', 'Docker', 'GitHub Actions'],
    'BI and analytics': ['Power BI', 'DAX', 'Power Query', 'Data modeling', 'Row-level security', 'Excel VBA'],
    'AI and automation': ['Claude', 'MCP', 'Gemini', 'Selenium', 'pywinauto', 'OpenCV', 'mss', 'PyInstaller'],
    'Backend and APIs': ['REST APIs', 'FastAPI', 'Flask', 'OAuth 2.1'],
    'Tools': ['Git', 'Jupyter', 'VS Code', 'SSMS', 'Azure Data Studio', 'HubSpot']
  }
};
