/* wx23: Training en dos pistas (Recruiters / Technical team) */
(function(){
  if(window.__wx23) return; window.__wx23=1;
  var orig=window.renderTraining; if(typeof orig!=='function') return;
  var F='"Instrument Sans",system-ui,sans-serif', H='"Bricolage Grotesque","Instrument Sans",sans-serif';
  var css=
  '.wx23-tabs{display:flex;gap:8px;margin:18px 0 6px;flex-wrap:wrap}'+
  '.wx23-tab{font:600 14px '+F+';padding:10px 18px;border-radius:12px;border:1px solid #d9e2ee;background:#fff;color:#35506b;cursor:pointer}'+
  '.wx23-tab small{display:block;font:400 12px '+F+';color:#6b7c90;margin-top:2px}'+
  '.wx23-tab.on{background:#12263a;border-color:#12263a;color:#fff}.wx23-tab.on small{color:#c9d6e6}'+
  '.wx23-sec{background:#fff;border:1px solid #d9e2ee;border-radius:16px;padding:22px 26px;margin:0 0 16px;max-width:980px}'+
  '.wx23-sec h3{font:700 19px '+H+';color:#12263a;margin:0 0 6px}'+
  '.wx23-sec p,.wx23-sec li{font:400 14.5px/1.65 '+F+';color:#35506b}'+
  '.wx23-sec ul{margin:8px 0 0;padding-left:20px}.wx23-sec code{font:12.5px ui-monospace,Menlo,monospace;background:#eef3f9;border-radius:5px;padding:1px 6px;color:#12263a}'+
  '.wx23-rack{display:flex;flex-direction:column;gap:8px;margin-top:12px}'+
  '.wx23-row{display:grid;grid-template-columns:150px 1fr;gap:12px;align-items:stretch}'+
  '.wx23-lbl{border-radius:12px;background:#12263a;color:#fff;font:700 13px '+F+';display:flex;align-items:center;justify-content:center;text-align:center;padding:10px;letter-spacing:.02em}'+
  '.wx23-cells{display:flex;gap:8px;flex-wrap:wrap}'+
  '.wx23-cell{flex:1 1 150px;border:1px solid #d9e2ee;background:#f6f9fd;border-radius:12px;padding:10px 12px;font:400 12.5px/1.45 '+F+';color:#35506b}'+
  '.wx23-cell b{display:block;font:700 13.5px '+F+';color:#12263a;margin-bottom:2px}'+
  '.wx23-tbl{width:100%;border-collapse:collapse;margin-top:10px;font:400 13.5px/1.5 '+F+'}'+
  '.wx23-tbl th{text-align:left;font:700 11.5px '+F+';letter-spacing:.07em;text-transform:uppercase;color:#6b7c90;padding:8px 10px;border-bottom:1px solid #d9e2ee}'+
  '.wx23-tbl td{padding:9px 10px;border-bottom:1px solid #eef3f9;color:#35506b;vertical-align:top}.wx23-tbl td:first-child{font-weight:600;color:#12263a;white-space:nowrap}'+
  '.wx23-new{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:12px;margin-top:12px}'+
  '.wx23-new div{border:1px solid #d9e2ee;border-radius:12px;background:#f6f9fd;padding:12px 14px;font:400 13px/1.5 '+F+';color:#35506b}'+
  '.wx23-new b{display:block;font:700 14px '+H+';color:#12263a;margin-bottom:2px}'+
  '@media(max-width:800px){.wx23-row{grid-template-columns:1fr}}';
  var st=document.createElement('style'); st.id='wx23-css'; st.textContent=css; document.head.appendChild(st);

  function isLead(){ try{ return /admin|lead/i.test(String(userRole)); }catch(e){ return false; } }

  var NEWBLOCK='<div class="wx23-sec" id="wx23-new"><h3>What is new since the videos were recorded</h3><p>The videos below show the earlier look of the platform; the steps are the same. These are the changes to know about:</p><div class="wx23-new">'+
  '<div><b>New look</b>One typeface and spacing across every screen, a Day / Night switch in the top bar.</div>'+
  '<div><b>Job description in the header</b>Open any position: the Job description pill sits under the title and opens the PDF in a preview inside the page.</div>'+
  '<div><b>Intake, Intelligence, Assessment</b>Cleaner cards. Intelligence explains its 3 steps: the AI reads the intake, proposes criteria, you approve.</div>'+
  '<div><b>Assessments list</b>Search by candidate, email or position, filter by status, select several rows and delete them in one go (asks for confirmation).</div>'+
  '<div><b>Candidates</b>Names are tidied on screen only (the database is not changed). Select candidates and use "Invite to apply..." to prepare a message per person; it copies or exports, it never sends by itself.</div>'+
  '<div><b>Client view</b>Moving a candidate to another stage in the client portal is instant.</div>'+
  '<div><b>WhatsApp</b>Messages, templates and attachments (images, audio, documents) from the candidate drawer; review the queue before anything is sent.</div>'+
  '<div><b>Background check</b>Candidates upload ID and CURP in a secure page; the recruiter owner gets an email with the verification result.</div>'+
  '</div></div>';

  function tr(a,b){ return '<tr><td>'+a+'</td><td>'+b+'</td></tr>'; }
  var TECH=
  '<div class="wx23-sec"><h3>What WeAI is</h3><p>WeAI is Wexpand\'s recruiting platform: one Postgres database, a set of server functions that do the AI and integration work, and a plain web front end. There is no separate API server and no build step. The browser talks directly to Supabase, and the AI and external services run as Edge Functions.</p></div>'+
  '<div class="wx23-sec"><h3>The rack: what runs where</h3><p>Read it top to bottom: a request starts with a person and ends in a database row or an outside service.</p><div class="wx23-rack">'+
    '<div class="wx23-row"><div class="wx23-lbl">People</div><div class="wx23-cells"><div class="wx23-cell"><b>Recruiters and leads</b>Sign in with Google at the WeAI web app.</div><div class="wx23-cell"><b>Candidates</b>Careers site, video interview, background-check and portfolio pages; WhatsApp and email.</div><div class="wx23-cell"><b>Clients</b>Private client-view link with a per-position token.</div></div></div>'+
    '<div class="wx23-row"><div class="wx23-lbl">Front end (Vercel)</div><div class="wx23-cells"><div class="wx23-cell"><b>WeAI app</b>Single <code>index.html</code> plus patch files <code>wx*.js</code> loaded from <code>agents2.js</code>.</div><div class="wx23-cell"><b>Careers site</b>Public vacancies and apply form.</div><div class="wx23-cell"><b>Client view</b>Separate project; shows only candidates marked visible.</div><div class="wx23-cell"><b>Video interviews</b>Candidate recording app.</div></div></div>'+
    '<div class="wx23-row"><div class="wx23-lbl">Backend (Supabase)</div><div class="wx23-cells"><div class="wx23-cell"><b>Postgres + pgvector</b>All data, RLS on every table, embeddings for matching.</div><div class="wx23-cell"><b>Edge Functions</b>About 70 Deno functions: parsing, scoring, emails, WhatsApp, client view.</div><div class="wx23-cell"><b>Auth</b>Google sign-in; roles admin, lead, recruiter.</div><div class="wx23-cell"><b>Storage</b>Buckets for CVs, assessment PDFs, portfolios, WhatsApp media.</div><div class="wx23-cell"><b>Scheduled jobs</b>About 28 pg_cron jobs call functions on a timer.</div></div></div>'+
    '<div class="wx23-row"><div class="wx23-lbl">Outside services</div><div class="wx23-cells"><div class="wx23-cell"><b>Gemini</b>CV reading, fit scoring, assessment generation.</div><div class="wx23-cell"><b>Gmail</b>Candidate and recruiter emails.</div><div class="wx23-cell"><b>WhatsApp Cloud API</b>Messages and media, webhook back into Supabase.</div><div class="wx23-cell"><b>Hireflix, RecruitCRM, ReadWe</b>Video, legacy CRM sync, meeting transcripts.</div></div></div>'+
  '</div></div>'+
  '<div class="wx23-sec"><h3>How it was built</h3><ul>'+
    '<li><b>Front end:</b> vanilla JavaScript, no framework. The base is one large <code>index.html</code>. Every later improvement ships as a small file <code>wxNN.js</code> that <code>agents2.js</code> loads at startup. Removing its loader line is the rollback for that patch.</li>'+
    '<li><b>Data access:</b> the browser calls Supabase with <code>sb.from</code>, <code>sb.rpc</code> and <code>sb.functions.invoke</code>. Security lives in the database (RLS and security-definer functions), not in the page.</li>'+
    '<li><b>AI work:</b> Edge Functions in Deno. They read candidate data, call Gemini, and write results back (match scores, summaries, assessment content). Everything the AI produces is a draft a person approves.</li>'+
    '<li><b>Model:</b> a trained scoring model with recruiter feedback; <code>model_versions</code> keeps each retrain, which runs monthly.</li>'+
    '<li><b>Schema changes:</b> applied as named migrations in Supabase, never by hand-editing production tables.</li>'+
  '</ul></div>'+
  '<div class="wx23-sec"><h3>Where each thing is stored</h3><table class="wx23-tbl"><tr><th>Data</th><th>Where</th></tr>'+
    tr('Candidates, applications, positions','Postgres tables <code>candidates</code>, <code>applications</code>, <code>positions</code>; stage changes are logged with who and when.')+
    tr('Skills and matching','<code>skills</code>, <code>skill_aliases</code>, <code>candidate_skills</code>; embeddings in pgvector columns; scores in <code>application_match</code>.')+
    tr('CVs and portfolios','Supabase Storage bucket for CV uploads (public URLs).')+
    tr('Assessment PDFs, WTIM, matrix','Storage bucket for assessment documents; the URL is saved on the application.')+
    tr('Job description PDF','Public Storage URL saved on the position.')+
    tr('WhatsApp media','Private bucket; sent with short-lived signed URLs.')+
    tr('Video interviews','Interview submissions table and Hireflix links.')+
    tr('Settings and platform notes','<code>app_settings</code> and <code>platform_updates</code>.')+
    tr('Secrets and API keys','Supabase Edge Function secrets and Vercel environment variables. Never in code, chat or the database.')+
    tr('Confidential positions','Separate protected tables; hidden from users without access.')+
  '</table></div>'+
  '<div class="wx23-sec"><h3>What runs on its own</h3><ul>'+
    '<li>Every 30 minutes: search and matching refresh, CV fit scoring for recent applications.</li>'+
    '<li>Hourly: reminder emails. Daily: RecruitCRM sync. Monthly: scoring model retrain.</li>'+
    '<li>Webhooks: WhatsApp messages in, welcome email when an application is created.</li>'+
    '<li>Rule: nothing messages real candidates unless a person reviewed and approved it.</li>'+
  '</ul></div>'+
  '<div class="wx23-sec"><h3>Domains</h3><table class="wx23-tbl"><tr><th>Address</th><th>What it is</th></tr>'+
    tr('weai.wexpandmx.com','The recruiting app for the team.')+
    tr('careerspipeline.wexpandmx.com','Public careers site and apply flow.')+
    tr('candidatepipeline.wexpandmx.com','Client view (candidates shared with a client).')+
    tr('bgc.wexpandmx.com','Background-check portal for candidates.')+
  '</table></div>'+
  '<div class="wx23-sec"><h3>Runbook: the things you will actually do</h3><ul>'+
    '<li><b>Ship a front-end change:</b> add or edit a <code>wxNN.js</code> file in GitHub and add its loader to <code>agents2.js</code>. Vercel redeploys in about 1 to 2 minutes. Hard-reload to see it.</li>'+
    '<li><b>A commit did not deploy:</b> make a tiny follow-up commit (a comment) to <code>agents2.js</code>.</li>'+
    '<li><b>Roll back:</b> remove the loader line, or in Vercel promote the previous deployment.</li>'+
    '<li><b>Something is wrong in production:</b> look at Edge Function logs in Supabase first, then Vercel runtime logs.</li>'+
    '<li><b>Change data safely:</b> read first, change a small batch, verify, and ask before deleting anything permanently.</li>'+
  '</ul></div>'+
  '<div class="wx23-sec"><h3>Technical day-1 checklist</h3><ul>'+
    '<li>Sign in, open a position and read its 5 tabs; open the same data in Supabase to see the tables behind each tab.</li>'+
    '<li>Open <code>agents2.js</code> in GitHub and follow one patch file from loader to screen.</li>'+
    '<li>Find one Edge Function in Supabase and read its logs for a real run.</li>'+
    '<li>Read the project documents: current architecture, target architecture, gap analysis and roadmap.</li>'+
    '<li>Ask your lead before touching anything that sends messages or deletes data.</li>'+
  '</ul></div>';

  function setHero(track){
    var h=document.querySelector('.content .tr-hero'); if(!h) return;
    var t=h.querySelector('h1,h2,h3'), p=h.querySelector('p');
    if(track==='tech'){
      if(t) t.textContent='Technical onboarding';
      if(p) p.textContent='How WeAI is built, where everything lives, what runs by itself, and how to change or roll back safely. For the people who maintain the platform.';
    } else {
      if(t) t.textContent='Recruiter onboarding';
      if(p) p.textContent='How to use WeAI day to day: what each module does and a narrated video of every screen. Watch it once, then use it as a reference.';
    }
  }
  function show(track){
    var c=document.querySelector('.content'); if(!c) return;
    [].slice.call(c.children).forEach(function(e){
      if(e.classList.contains('tr-hero')||e.id==='wx23-tabs') return;
      if(e.id==='wx23-tech') e.style.display=(track==='tech')?'':'none';
      else e.style.display=(track==='tech')?'none':'';
    });
    [].slice.call(document.querySelectorAll('.wx23-tab')).forEach(function(b){ b.classList.toggle('on',b.getAttribute('data-t')===track); });
    setHero(track);
    try{ localStorage.setItem('weai_training_track',track); }catch(e){}
  }
  window.wx23Show=show;

  window.renderTraining=function(){
    var r=orig.apply(this,arguments);
    try{
      var c=document.querySelector('.content'), hero=c&&c.querySelector('.tr-hero'); if(!hero) return r;
      if(!document.getElementById('wx23-tabs')){
        var lead=isLead();
        var tabs=document.createElement('div'); tabs.id='wx23-tabs'; tabs.className='wx23-tabs';
        tabs.innerHTML='<button class="wx23-tab on" data-t="rec" onclick="wx23Show(\'rec\')">Recruiters<small>Using the platform</small></button>'+(lead?'<button class="wx23-tab" data-t="tech" onclick="wx23Show(\'tech\')">Technical team<small>Architecture and operations</small></button>':'');
        hero.parentNode.insertBefore(tabs,hero.nextSibling);
        var neu=document.createElement('div'); neu.innerHTML=NEWBLOCK;
        var cl=c.querySelector('.tr-checklist'); if(cl) cl.parentNode.insertBefore(neu.firstChild,cl.nextSibling);
        if(lead){ var tech=document.createElement('div'); tech.id='wx23-tech'; tech.style.display='none'; tech.innerHTML=TECH; c.appendChild(tech); }
      }
      var want='rec'; try{ want=localStorage.getItem('weai_training_track')||'rec'; }catch(e){}
      if(want==='tech'&&!isLead()) want='rec';
      show(want);
    }catch(e){ try{console.warn('wx23',e);}catch(_e){} }
    return r;
  };
})();
