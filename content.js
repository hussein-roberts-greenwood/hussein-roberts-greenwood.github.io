// Everything the site says lives here. Edit this file to update the site.
window.SITE = {
  // contact links: leave '' to hide a button. resume: put resume.pdf in this folder, then set resume: 'resume.pdf'
  contact: {email:'huroberts@clarku.edu', linkedin:'https://www.linkedin.com/in/husseinroberts/', github:'https://github.com/hussein-roberts-greenwood', resume:'resume.pdf'},

  // Ticker pills under the hero: [label, value]
  tape: [
  ['Jobs while in school', '2'], ['Clubs led', '4'], ['Perfume sales', '$100 → $1,000+'], ['Grant proposals reviewed', '170+'], ['Student grants allocated', '$1.5M'],
  ['Perfumes analyzed', '24,063'], ['Patient records cleaned', '1,000+'], ['Aid raised for Haven', '300,000+ dalasis'],
  ['Apple in Bottom Up', 'B · 75/100'], ['GPA', '3.64'], ['Gala audience', '1,000+'], ['Countries lived in', '3']
],

  // Academics column in Time management
  academics: [{c:'#ffb11f', mono:'B.S.', role:'Data Science', org:'Clark University'}, {c:'#ffb11f', mono:'B.S.', role:'Finance', org:'GPA 3.64 · Dean\'s List'}],

  // Time management planets. ring 0 = jobs (inner), ring 1 = clubs (outer). Logos: put img/logos/<k>.png
  orbits: [
  {ring:0, a:200, k:'lib', icon:'book', c:'#4fa8ff', short:'Library', role:'Library Assistant', org:'Clark University, Goddard Library', url:'https://commons.clarku.edu/clarkscarlets'},
  {ring:0, a:20, k:'amb', icon:'key', c:'#2fbf8f', short:'Ambassador', role:'Campus Ambassador', org:'Clark Division of Student Success', url:'https://www.clarku.edu/campus-ambassadors'},
  {ring:1, a:250, k:'dsco', mono:'DSCO', c:'#8b5cf6', short:'DSCO', role:'Vice President', org:'Data Science Collaborative (DSCO)', url:'https://www.clarku.edu/data-science/opportunities-and-services/'},
  {ring:1, a:340, k:'msa', mono:'MSA', c:'#c0222c', short:'MSA', role:'Secretary', org:'Muslim Student Association', url:'https://clarku.edu/life-at-clark/student-clubs-and-organizations'},
  {ring:1, a:70, k:'tie', mono:'TIE', c:'#ff7a1a', short:'TIE', role:'Secretary', org:'Technology, Innovation and Entrepreneurship (TIE)', url:'https://clarku.campuslabs.com/engage/organization/cctie'},
  {ring:1, a:160, k:'bsu', mono:'BSU', c:'#2fb35a', short:'BSU', role:'Community Outreach', org:'Black Student Union', url:'https://www.instagram.com/bsu.clarku/'}
],

  // Project cards. shots = files in img/
  projects: [
  {name:'Bottom Up', code:'https://github.com/hussein-roberts-greenwood/bottom-up', kind:'Stock report card', url:'bottom-up/index.html', host:'bottom-up', shots:['bu-1', 'bu-2', 'bu-3'],
   bg:'#ffd9cf', fg:'#1a1817', ac:'#0d7680', act:'#fff',
   text:'Grades any stock A to F on 40+ checks from classic investing books.', note:'Demo with saved reports', tech:['JavaScript', 'Claude API', 'Web search']},
  {name:'Pitch Coach', code:'https://github.com/hussein-roberts-greenwood/pitch-coach', kind:'Stock pitch trainer', url:'pitch-coach/index.html', host:'pitch-coach', shots:['pc-1', 'pc-2', 'pc-3'],
   bg:'#0f8b96', fg:'#ffffff', ac:'#ffd23f', act:'#14213d',
   text:'Builds a buy-side pitch step by step, then a PM asks the hard questions.', note:'Demo with saved research notes', tech:['JavaScript', 'Claude API']},
  {name:'Fragrance Atlas', code:'https://github.com/hussein-roberts-greenwood/fragrance-atlas', kind:'Data analysis', url:'fragrance-atlas/index.html', host:'fragrance-atlas', shots:['fa-2', 'fa-3', 'fa-4'],
   bg:'#6d3fd6', fg:'#ffffff', ac:'#ffd23f', act:'#14213d',
   text:'24,063 perfumes: which countries get the most stars, how smells changed since 1980, and a make-your-own perfume.', note:'', tech:['Python', 'pandas', 'Regression', 'JavaScript']},
  {name:'ThermoSafe', kind:'Hackathon build', url:'thermosafe/index.html', host:'thermosafe', shots:['ts-1', 'ts-2', 'ts-3'], phone:'ts-phone', cls:'ts',
   bg:'#ff7a1a', fg:'#1d1206', ac:'#14213d', act:'#fff',
   text:'Clip-on heat and heart-rate sensors, a live campus map and one-tap help for outdoor workers.', note:'HackUMass XIV team project · <a href="https://github.com/DarbyCoder/ThermoSafe">Team code</a>', tech:['ESP32', 'JavaScript', 'Gemini API']}
],

  // Programs cards. c = colour, mono = letters in the badge, did = what I do there, pills = short stats
  programs: [
  {mono:'GP', c:'var(--green)', when:'Jul 2026 – now', name:'Greenwood Project', role:'Scholar · Fintech Academy',
   about:'A 12-month program that prepares college students for careers in financial services, with live classes and case work led by industry veterans.',
   label:'What I’m training in',
   did:['Market structure and how the fintech stack works', 'Data-driven decision making, regulation and risk', 'Professional skills: communication, networking and navigating corporate settings', 'Capstone for Pennify: three AI agents for data analysis, compliance and management, after ~30 hands-on AI labs'],
   pills:['Financial services', 'Risk & regulation', 'AI agents'], url:'https://www.greenwoodproject.org/academies#fintech', link:'Greenwood Project'},
  {mono:'MLT', c:'var(--blue)', when:'Dec 2026 – now', name:'MLT Career Prep', role:'Fellow · Management Leadership for Tomorrow',
   about:'A 20+ month career program that runs from sophomore through senior year.',
   label:'What I get',
   did:['One-on-one career coaching', 'Job search guidance and access to top employers', 'A network of MLT alumni'],
   pills:['20+ months', '1:1 coaching'], url:'https://mlt.org/career-prep/', link:'MLT Career Prep'}
],

  // Experience colour tags
  kinds: {fin:['Finance', 'var(--blue)'], data:['Data', 'var(--purple)'], lead:['Leadership', 'var(--orange)'], ent:['Entrepreneurship', 'var(--pink)'], comm:['Community', 'var(--green)']},

  // Experience timeline, newest first. w = dates, r = role, o = organization, d = description, k = kind, links = [text, url], img = optional photo
  experience: [
  {w:'Summer 2027', r:'Incoming Intern', o:'Morgan Stanley Wealth Management, Middleton, MA', k:'fin', links:[['Morgan Stanley', 'https://www.morganstanley.com/']]},
  {w:'Spring 2027', r:'Data Analyst Fellow', o:'Union Capital Boston, Semester in the City', k:'data', links:[['Union Capital', 'http://www.unioncapital.org'], ['Semester in the City', 'https://www.clarku.edu/news/?p=15496']]},
  {w:'2026 – now', r:'Club leadership', o:'4 clubs at Clark', d:'Vice President of DSCO (event turnout up 200%), Secretary of the Muslim Student Association and of Technology, Innovation and Entrepreneurship (TIE), Community Outreach for the Black Student Union.', k:'lead', links:[['DSCO', 'https://www.clarku.edu/data-science/opportunities-and-services/'], ['TIE', 'https://clarku.campuslabs.com/engage/organization/cctie'], ['BSU', 'https://www.instagram.com/bsu.clarku/'], ['Clark clubs', 'https://clarku.edu/life-at-clark/student-clubs-and-organizations']]},
  {w:'Aug 2026 – now', r:'Campus Ambassador', o:'Clark Division of Student Success', d:'Lockouts, safety escorts, building checks, hazard reports and emergency drills across a 4,000+ student campus, with Residential Life and the Dean of Students.', k:'comm', img:'https://cdn.clarku.edu/news/wp-content/uploads/sites/37/2023-Campus-Ambassadors-6.jpg', cap:'Clark Campus Ambassadors · Photo: Clark University', links:[['The program', 'https://www.clarku.edu/campus-ambassadors'], ['Clark article', 'https://www.clarku.edu/news/2023/02/09/campus-ambassadors-help-to-unlock-the-clarkie-spirit/']]},
  {w:'Dec 2026 – now', r:'Career Prep Fellow', o:'Management Leadership for Tomorrow (MLT)', d:'Got into MLT Career Prep, a 20+ month program of one-on-one career coaching that runs through senior year.', k:'lead', links:[['MLT Career Prep', 'https://mlt.org/career-prep/']]},
  {w:'Jul 2026 – now', r:'Scholar, Fintech Cohort', o:'Greenwood Project', d:'Twelve months of training for careers in financial services: market structure, the fintech stack, data-driven decisions, regulation and risk. Capstone: AI agents for data analysis, compliance and management at a fintech.', k:'data', links:[['Greenwood Project', 'https://www.greenwoodproject.org/']]},
  {w:'Apr 2026 – now', r:'Founder', o:'Perfume oil business, Worcester, MA', d:'Turned $100 of seed money into over $1,000 in sales. Track unit costs, margins and sell-through in Excel.', k:'ent', links:[['My Fragrance Atlas', 'fragrance-atlas/index.html']]},
  {w:'Nov 2025 – Mar 2026', r:'Student Representative', o:'Clark Undergraduate Student Council', d:'Reviewed 170+ funding proposals across $1.5M in yearly grants for 2,000+ students.', k:'lead'},
  {w:'Sep 2025 – now', r:'Library Assistant', o:'Clark University, Goddard Library', d:'Digitize archival records, including The Scarlet student newspaper archive, and label them with structured metadata.', k:'data', links:[['The Scarlet archive', 'https://commons.clarku.edu/clarkscarlets']]},
  {w:'Aug – Sep 2024', r:'Medical Data Management Intern', o:'BAFROW Medical Centre, The Gambia', d:'Cleaned and organized a patient database used by 1,000+ patients.', k:'data', links:[['About BAFROW', 'https://w03.ippf.org/node/6286']]},
  {w:'Jul 2023 – now', r:'Co-Founder', o:'Haven, a nonprofit in The Gambia', d:'Raised 300,000+ dalasis in aid and delivered it to 500+ people.', k:'comm'}
]
};
