/* wx23 v3 (tech videos + timed transcripts): wx23 v2: Training como curso (modulos, estilo Coursera). Rollback: quitar el loader de wx23 en agents2.js */
(function(){
  if(window.__wx23v2) return; window.__wx23v2=1;
  var F='"Instrument Sans",system-ui,sans-serif', H='"Bricolage Grotesque","Instrument Sans",sans-serif';
  var TECH=[{"key": "T01_architecture", "title": "Architecture: the rack", "dur": "0:48", "desc": "How WeAI is organized, top to bottom: people, front end, backend and outside services.", "say": ["WeAI is Wexpand's recruiting platform. It has three parts: a web front end, a Supabase backend, and a few outside services.", "People use the front end on Vercel. Recruiters work in the WeAI app. Candidates use the careers site, the video interview and the background check pages. Clients see a private client view.", "The backend is Supabase. It holds the Postgres database with row level security on every table, about seventy Edge Functions, Google sign in, Storage buckets and scheduled jobs.", "Outside services are Gemini for reading and scoring, Gmail for email, the WhatsApp Cloud API, and Hireflix, RecruitCRM and ReadWe for video, legacy CRM and transcripts."], "body": "<p>WeAI is Wexpand's recruiting platform: one Postgres database, a set of server functions that do the AI and integration work, and a plain web front end. There is no separate API server and no build step. The browser talks directly to Supabase, and the AI and external services run as Edge Functions.</p><div class=\"wx23-rack\"><div class=\"wx23-row\"><div class=\"wx23-lbl\">People</div><div class=\"wx23-cells\"><div class=\"wx23-cell\"><b>Recruiters and leads</b>Sign in with Google at the WeAI web app.</div><div class=\"wx23-cell\"><b>Candidates</b>Careers site, video interview, background-check and portfolio pages; WhatsApp and email.</div><div class=\"wx23-cell\"><b>Clients</b>Private client-view link with a per-position token.</div></div></div><div class=\"wx23-row\"><div class=\"wx23-lbl\">Front end (Vercel)</div><div class=\"wx23-cells\"><div class=\"wx23-cell\"><b>WeAI app</b>Single <code>index.html</code> plus patch files <code>wx*.js</code> loaded from <code>agents2.js</code>.</div><div class=\"wx23-cell\"><b>Careers site</b>Public vacancies and apply form.</div><div class=\"wx23-cell\"><b>Client view</b>Separate project; shows only candidates marked visible.</div><div class=\"wx23-cell\"><b>Video interviews</b>Candidate recording app.</div></div></div><div class=\"wx23-row\"><div class=\"wx23-lbl\">Backend (Supabase)</div><div class=\"wx23-cells\"><div class=\"wx23-cell\"><b>Postgres + pgvector</b>All data, RLS on every table, embeddings for matching.</div><div class=\"wx23-cell\"><b>Edge Functions</b>About 70 Deno functions: parsing, scoring, emails, WhatsApp, client view.</div><div class=\"wx23-cell\"><b>Auth</b>Google sign-in; roles admin, lead, recruiter.</div><div class=\"wx23-cell\"><b>Storage</b>Buckets for CVs, assessment PDFs, portfolios, WhatsApp media.</div><div class=\"wx23-cell\"><b>Scheduled jobs</b>About 28 pg_cron jobs call functions on a timer.</div></div></div><div class=\"wx23-row\"><div class=\"wx23-lbl\">Outside services</div><div class=\"wx23-cells\"><div class=\"wx23-cell\"><b>Gemini</b>CV reading, fit scoring, assessment generation.</div><div class=\"wx23-cell\"><b>Gmail</b>Candidate and recruiter emails.</div><div class=\"wx23-cell\"><b>WhatsApp Cloud API</b>Messages and media, webhook back into Supabase.</div><div class=\"wx23-cell\"><b>Hireflix, RecruitCRM, ReadWe</b>Video, legacy CRM sync, meeting transcripts.</div></div></div></div>"}, {"key": "T02_how_built", "title": "How it was built", "dur": "0:44", "desc": "Plain JavaScript, patch files and Edge Functions: how the platform is put together.", "say": ["The WeAI app is plain JavaScript with no framework and no build step. The base is one large index dot html.", "Every improvement ships as a small patch file named w x, then a number. The file agents2 dot js loads each patch when the app starts.", "To roll back a patch, remove its loader line. No other change is needed.", "The browser talks to Supabase directly, using from, rpc and functions invoke. Security lives in the database, through row level security and security definer functions.", "The AI work runs in Edge Functions written in Deno. Everything the AI produces is a draft that a person approves."], "body": "<ul><li><b>Front end:</b> vanilla JavaScript, no framework. The base is one large <code>index.html</code>. Every later improvement ships as a small file <code>wxNN.js</code> that <code>agents2.js</code> loads at startup. Removing its loader line is the rollback for that patch.</li><li><b>Data access:</b> the browser calls Supabase with <code>sb.from</code>, <code>sb.rpc</code> and <code>sb.functions.invoke</code>. Security lives in the database (RLS and security-definer functions), not in the page.</li><li><b>AI work:</b> Edge Functions in Deno. They read candidate data, call Gemini, and write results back (match scores, summaries, assessment content). Everything the AI produces is a draft a person approves.</li><li><b>Model:</b> a trained scoring model with recruiter feedback; <code>model_versions</code> keeps each retrain, which runs monthly.</li><li><b>Schema changes:</b> applied as named migrations in Supabase, never by hand-editing production tables.</li></ul>"}, {"key": "T03_data_storage", "title": "Where data lives", "dur": "0:48", "desc": "Which tables and buckets hold each kind of data, and where secrets live.", "say": ["All core data lives in Postgres. Candidates, applications and positions are the main tables, and stage changes are logged with who and when.", "Skills and matching use the skills tables, pgvector embeddings, and the application match table that stores each score.", "Files live in Supabase Storage. CVs and portfolios, assessment PDFs and job description PDFs are in public buckets. WhatsApp media is in a private bucket and is sent with short lived signed links.", "Secrets and API keys are never in code or in the database. They live in Edge Function secrets and in Vercel environment variables.", "Confidential positions are kept in separate protected tables, hidden from people without access."], "body": "<table class=\"wx23-tbl\"><tr><th>Data</th><th>Where</th></tr><tr><td>Candidates, applications, positions</td><td>Postgres tables <code>candidates</code>, <code>applications</code>, <code>positions</code>; stage changes are logged with who and when.</td></tr><tr><td>Skills and matching</td><td><code>skills</code>, <code>skill_aliases</code>, <code>candidate_skills</code>; embeddings in pgvector columns; scores in <code>application_match</code>.</td></tr><tr><td>CVs and portfolios</td><td>Supabase Storage bucket for CV uploads (public URLs).</td></tr><tr><td>Assessment PDFs, WTIM, matrix</td><td>Storage bucket for assessment documents; the URL is saved on the application.</td></tr><tr><td>Job description PDF</td><td>Public Storage URL saved on the position.</td></tr><tr><td>WhatsApp media</td><td>Private bucket; sent with short-lived signed URLs.</td></tr><tr><td>Video interviews</td><td>Interview submissions table and Hireflix links.</td></tr><tr><td>Settings and platform notes</td><td><code>app_settings</code> and <code>platform_updates</code>.</td></tr><tr><td>Secrets and API keys</td><td>Supabase Edge Function secrets and Vercel environment variables. Never in code, chat or the database.</td></tr><tr><td>Confidential positions</td><td>Separate protected tables; hidden from users without access.</td></tr></table>"}, {"key": "T04_automations_domains", "title": "Automations and domains", "dur": "0:42", "desc": "What runs on its own, the webhooks, and the four public addresses.", "say": ["Some work runs on its own. Every thirty minutes the system refreshes matches and scores recent applications.", "Reminder emails go out every hour, the RecruitCRM sync runs daily, and the scoring model retrains once a month.", "WhatsApp messages and new applications arrive through webhooks that call Edge Functions.", "There are four public addresses: weai for the team app, careers pipeline for the careers site, candidate pipeline for client view, and bgc for the background check portal. All on the wexpandmx dot com domain.", "The rule that never changes: nothing messages real candidates unless a person reviewed and approved it."], "body": "<ul><li>Every 30 minutes: search and matching refresh, CV fit scoring for recent applications.</li><li>Hourly: reminder emails. Daily: RecruitCRM sync. Monthly: scoring model retrain.</li><li>Webhooks: WhatsApp messages in, welcome email when an application is created.</li><li>Rule: nothing messages real candidates unless a person reviewed and approved it.</li></ul><table class=\"wx23-tbl\"><tr><th>Address</th><th>What it is</th></tr><tr><td>weai.wexpandmx.com</td><td>The recruiting app for the team.</td></tr><tr><td>careerspipeline.wexpandmx.com</td><td>Public careers site and apply flow.</td></tr><tr><td>candidatepipeline.wexpandmx.com</td><td>Client view (candidates shared with a client).</td></tr><tr><td>bgc.wexpandmx.com</td><td>Background-check portal for candidates.</td></tr></table>"}, {"key": "T05_deploy_rollback", "title": "Deploy, roll back, debug", "dur": "0:42", "desc": "Ship a change, roll it back, and debug production safely.", "say": ["To ship a front end change, add or edit a patch file in GitHub, and add its loader line to agents2 dot js. Commit to main.", "Vercel deploys automatically in one to two minutes. Reload the page to see it.", "If a commit does not deploy, make a tiny follow up commit, like a comment, to agents2 dot js.", "To roll back, remove the loader line, or promote the previous deployment in Vercel.", "When something fails in production, check the Edge Function logs in Supabase first, then Vercel runtime logs.", "Before changing data, read first, change a small batch, verify, and ask before deleting anything permanently."], "body": "<ul><li><b>Ship a front-end change:</b> add or edit a <code>wxNN.js</code> file in GitHub and add its loader to <code>agents2.js</code>. Vercel redeploys in about 1 to 2 minutes. Hard-reload to see it.</li><li><b>A commit did not deploy:</b> make a tiny follow-up commit (a comment) to <code>agents2.js</code>.</li><li><b>Roll back:</b> remove the loader line, or in Vercel promote the previous deployment.</li><li><b>Something is wrong in production:</b> look at Edge Function logs in Supabase first, then Vercel runtime logs.</li><li><b>Change data safely:</b> read first, change a small batch, verify, and ask before deleting anything permanently.</li></ul>"}];
  var TSUBS={"T01_architecture": "V0VCVlRUCgoxCjAwOjAwOjAwLjAwMCAtLT4gMDA6MDA6MDkuMDI0CldlQUkgaXMgV2V4cGFuZCdzIHJlY3J1aXRpbmcgcGxhdGZvcm0uIEl0IGhhcyB0aHJlZSBwYXJ0czogYSB3ZWIgZnJvbnQgZW5kLCBhIFN1cGFiYXNlIGJhY2tlbmQsIGFuZCBhIGZldyBvdXRzaWRlIHNlcnZpY2VzLgoKMgowMDowMDowOS40NzQgLS0+IDAwOjAwOjIxLjY3NwpQZW9wbGUgdXNlIHRoZSBmcm9udCBlbmQgb24gVmVyY2VsLiBSZWNydWl0ZXJzIHdvcmsgaW4gdGhlIFdlQUkgYXBwLiBDYW5kaWRhdGVzIHVzZSB0aGUgY2FyZWVycyBzaXRlLCB0aGUgdmlkZW8gaW50ZXJ2aWV3IGFuZCB0aGUgYmFja2dyb3VuZCBjaGVjayBwYWdlcy4gQ2xpZW50cyBzZWUgYSBwcml2YXRlIGNsaWVudCB2aWV3LgoKMwowMDowMDoyMi4xMjcgLS0+IDAwOjAwOjM0LjIyMwpUaGUgYmFja2VuZCBpcyBTdXBhYmFzZS4gSXQgaG9sZHMgdGhlIFBvc3RncmVzIGRhdGFiYXNlIHdpdGggcm93IGxldmVsIHNlY3VyaXR5IG9uIGV2ZXJ5IHRhYmxlLCBhYm91dCBzZXZlbnR5IEVkZ2UgRnVuY3Rpb25zLCBHb29nbGUgc2lnbiBpbiwgU3RvcmFnZSBidWNrZXRzIGFuZCBzY2hlZHVsZWQgam9icy4KCjQKMDA6MDA6MzQuNjczIC0tPiAwMDowMDo0Ny43NTAKT3V0c2lkZSBzZXJ2aWNlcyBhcmUgR2VtaW5pIGZvciByZWFkaW5nIGFuZCBzY29yaW5nLCBHbWFpbCBmb3IgZW1haWwsIHRoZSBXaGF0c0FwcCBDbG91ZCBBUEksIGFuZCBIaXJlZmxpeCwgUmVjcnVpdENSTSBhbmQgUmVhZFdlIGZvciB2aWRlbywgbGVnYWN5IENSTSBhbmQgdHJhbnNjcmlwdHMuCg==", "T02_how_built": "V0VCVlRUCgoxCjAwOjAwOjAwLjAwMCAtLT4gMDA6MDA6MDguNjgzClRoZSBXZUFJIGFwcCBpcyBwbGFpbiBKYXZhU2NyaXB0IHdpdGggbm8gZnJhbWV3b3JrIGFuZCBubyBidWlsZCBzdGVwLiBUaGUgYmFzZSBpcyBvbmUgbGFyZ2UgaW5kZXggZG90IGh0bWwuCgoyCjAwOjAwOjA5LjEzMyAtLT4gMDA6MDA6MTguNjkwCkV2ZXJ5IGltcHJvdmVtZW50IHNoaXBzIGFzIGEgc21hbGwgcGF0Y2ggZmlsZSBuYW1lZCB3IHgsIHRoZW4gYSBudW1iZXIuIFRoZSBmaWxlIGFnZW50czIgZG90IGpzIGxvYWRzIGVhY2ggcGF0Y2ggd2hlbiB0aGUgYXBwIHN0YXJ0cy4KCjMKMDA6MDA6MTkuMTQwIC0tPiAwMDowMDoyMy41MzUKVG8gcm9sbCBiYWNrIGEgcGF0Y2gsIHJlbW92ZSBpdHMgbG9hZGVyIGxpbmUuIE5vIG90aGVyIGNoYW5nZSBpcyBuZWVkZWQuCgo0CjAwOjAwOjIzLjk4NSAtLT4gMDA6MDA6MzUuNTI2ClRoZSBicm93c2VyIHRhbGtzIHRvIFN1cGFiYXNlIGRpcmVjdGx5LCB1c2luZyBmcm9tLCBycGMgYW5kIGZ1bmN0aW9ucyBpbnZva2UuIFNlY3VyaXR5IGxpdmVzIGluIHRoZSBkYXRhYmFzZSwgdGhyb3VnaCByb3cgbGV2ZWwgc2VjdXJpdHkgYW5kIHNlY3VyaXR5IGRlZmluZXIgZnVuY3Rpb25zLgoKNQowMDowMDozNS45NzYgLS0+IDAwOjAwOjQzLjc4NApUaGUgQUkgd29yayBydW5zIGluIEVkZ2UgRnVuY3Rpb25zIHdyaXR0ZW4gaW4gRGVuby4gRXZlcnl0aGluZyB0aGUgQUkgcHJvZHVjZXMgaXMgYSBkcmFmdCB0aGF0IGEgcGVyc29uIGFwcHJvdmVzLgo=", "T03_data_storage": "V0VCVlRUCgoxCjAwOjAwOjAwLjAwMCAtLT4gMDA6MDA6MDkuMjM3CkFsbCBjb3JlIGRhdGEgbGl2ZXMgaW4gUG9zdGdyZXMuIENhbmRpZGF0ZXMsIGFwcGxpY2F0aW9ucyBhbmQgcG9zaXRpb25zIGFyZSB0aGUgbWFpbiB0YWJsZXMsIGFuZCBzdGFnZSBjaGFuZ2VzIGFyZSBsb2dnZWQgd2l0aCB3aG8gYW5kIHdoZW4uCgoyCjAwOjAwOjA5LjY4NyAtLT4gMDA6MDA6MTcuMTc1ClNraWxscyBhbmQgbWF0Y2hpbmcgdXNlIHRoZSBza2lsbHMgdGFibGVzLCBwZ3ZlY3RvciBlbWJlZGRpbmdzLCBhbmQgdGhlIGFwcGxpY2F0aW9uIG1hdGNoIHRhYmxlIHRoYXQgc3RvcmVzIGVhY2ggc2NvcmUuCgozCjAwOjAwOjE3LjYyNSAtLT4gMDA6MDA6MzEuNzY5CkZpbGVzIGxpdmUgaW4gU3VwYWJhc2UgU3RvcmFnZS4gQ1ZzIGFuZCBwb3J0Zm9saW9zLCBhc3Nlc3NtZW50IFBERnMgYW5kIGpvYiBkZXNjcmlwdGlvbiBQREZzIGFyZSBpbiBwdWJsaWMgYnVja2V0cy4gV2hhdHNBcHAgbWVkaWEgaXMgaW4gYSBwcml2YXRlIGJ1Y2tldCBhbmQgaXMgc2VudCB3aXRoIHNob3J0IGxpdmVkIHNpZ25lZCBsaW5rcy4KCjQKMDA6MDA6MzIuMjE5IC0tPiAwMDowMDo0MS40NTcKU2VjcmV0cyBhbmQgQVBJIGtleXMgYXJlIG5ldmVyIGluIGNvZGUgb3IgaW4gdGhlIGRhdGFiYXNlLiBUaGV5IGxpdmUgaW4gRWRnZSBGdW5jdGlvbiBzZWNyZXRzIGFuZCBpbiBWZXJjZWwgZW52aXJvbm1lbnQgdmFyaWFibGVzLgoKNQowMDowMDo0MS45MDcgLS0+IDAwOjAwOjQ3LjgxNgpDb25maWRlbnRpYWwgcG9zaXRpb25zIGFyZSBrZXB0IGluIHNlcGFyYXRlIHByb3RlY3RlZCB0YWJsZXMsIGhpZGRlbiBmcm9tIHBlb3BsZSB3aXRob3V0IGFjY2Vzcy4K", "T04_automations_domains": "V0VCVlRUCgoxCjAwOjAwOjAwLjAwMCAtLT4gMDA6MDA6MDYuOTc2ClNvbWUgd29yayBydW5zIG9uIGl0cyBvd24uIEV2ZXJ5IHRoaXJ0eSBtaW51dGVzIHRoZSBzeXN0ZW0gcmVmcmVzaGVzIG1hdGNoZXMgYW5kIHNjb3JlcyByZWNlbnQgYXBwbGljYXRpb25zLgoKMgowMDowMDowNy40MjYgLS0+IDAwOjAwOjE0Ljg5MwpSZW1pbmRlciBlbWFpbHMgZ28gb3V0IGV2ZXJ5IGhvdXIsIHRoZSBSZWNydWl0Q1JNIHN5bmMgcnVucyBkYWlseSwgYW5kIHRoZSBzY29yaW5nIG1vZGVsIHJldHJhaW5zIG9uY2UgYSBtb250aC4KCjMKMDA6MDA6MTUuMzQzIC0tPiAwMDowMDoyMC42MzMKV2hhdHNBcHAgbWVzc2FnZXMgYW5kIG5ldyBhcHBsaWNhdGlvbnMgYXJyaXZlIHRocm91Z2ggd2ViaG9va3MgdGhhdCBjYWxsIEVkZ2UgRnVuY3Rpb25zLgoKNAowMDowMDoyMS4wODMgLS0+IDAwOjAwOjM0LjY1MQpUaGVyZSBhcmUgZm91ciBwdWJsaWMgYWRkcmVzc2VzOiB3ZWFpIGZvciB0aGUgdGVhbSBhcHAsIGNhcmVlcnMgcGlwZWxpbmUgZm9yIHRoZSBjYXJlZXJzIHNpdGUsIGNhbmRpZGF0ZSBwaXBlbGluZSBmb3IgY2xpZW50IHZpZXcsIGFuZCBiZ2MgZm9yIHRoZSBiYWNrZ3JvdW5kIGNoZWNrIHBvcnRhbC4gQWxsIG9uIHRoZSB3ZXhwYW5kbXggZG90IGNvbSBkb21haW4uCgo1CjAwOjAwOjM1LjEwMSAtLT4gMDA6MDA6NDEuNjI5ClRoZSBydWxlIHRoYXQgbmV2ZXIgY2hhbmdlczogbm90aGluZyBtZXNzYWdlcyByZWFsIGNhbmRpZGF0ZXMgdW5sZXNzIGEgcGVyc29uIHJldmlld2VkIGFuZCBhcHByb3ZlZCBpdC4K", "T05_deploy_rollback": "V0VCVlRUCgoxCjAwOjAwOjAwLjAwMCAtLT4gMDA6MDA6MDguNjgzClRvIHNoaXAgYSBmcm9udCBlbmQgY2hhbmdlLCBhZGQgb3IgZWRpdCBhIHBhdGNoIGZpbGUgaW4gR2l0SHViLCBhbmQgYWRkIGl0cyBsb2FkZXIgbGluZSB0byBhZ2VudHMyIGRvdCBqcy4gQ29tbWl0IHRvIG1haW4uCgoyCjAwOjAwOjA5LjEzMyAtLT4gMDA6MDA6MTMuOTExClZlcmNlbCBkZXBsb3lzIGF1dG9tYXRpY2FsbHkgaW4gb25lIHRvIHR3byBtaW51dGVzLiBSZWxvYWQgdGhlIHBhZ2UgdG8gc2VlIGl0LgoKMwowMDowMDoxNC4zNjEgLS0+IDAwOjAwOjIwLjk5NgpJZiBhIGNvbW1pdCBkb2VzIG5vdCBkZXBsb3ksIG1ha2UgYSB0aW55IGZvbGxvdyB1cCBjb21taXQsIGxpa2UgYSBjb21tZW50LCB0byBhZ2VudHMyIGRvdCBqcy4KCjQKMDA6MDA6MjEuNDQ2IC0tPiAwMDowMDoyNi4zNTMKVG8gcm9sbCBiYWNrLCByZW1vdmUgdGhlIGxvYWRlciBsaW5lLCBvciBwcm9tb3RlIHRoZSBwcmV2aW91cyBkZXBsb3ltZW50IGluIFZlcmNlbC4KCjUKMDA6MDA6MjYuODAzIC0tPiAwMDowMDozMy42NzIKV2hlbiBzb21ldGhpbmcgZmFpbHMgaW4gcHJvZHVjdGlvbiwgY2hlY2sgdGhlIEVkZ2UgRnVuY3Rpb24gbG9ncyBpbiBTdXBhYmFzZSBmaXJzdCwgdGhlbiBWZXJjZWwgcnVudGltZSBsb2dzLgoKNgowMDowMDozNC4xMjIgLS0+IDAwOjAwOjQxLjA3NwpCZWZvcmUgY2hhbmdpbmcgZGF0YSwgcmVhZCBmaXJzdCwgY2hhbmdlIGEgc21hbGwgYmF0Y2gsIHZlcmlmeSwgYW5kIGFzayBiZWZvcmUgZGVsZXRpbmcgYW55dGhpbmcgcGVybWFuZW50bHkuCg=="};
  var L={
   '00_home':['Welcome to WeAI','0:25'],'01_talent_search':['Talent Search','0:21'],'02_hot_lists':['Hot Lists','0:15'],
   '03_jobs_kanban':['Jobs and the Kanban board','0:18'],'04_position_detail':['Position detail','0:34'],'05_job_descriptions':['Job descriptions','0:17'],
   '06_candidates':['Candidates','0:22'],'07_gross_net':['Gross and net salary','0:16'],'08_technical_assessments':['Technical assessments','0:18'],
   '09_deep_interviews':['Deep interviews','0:15'],'10_clients':['Clients','0:08'],'11_weai_assistant':['The WeAI assistant','0:16'],
   '12_automations':['Automations','0:23'],'13_assessments_list':['Assessments list','0:15'],'14_intake_intelligence':['Intake and Intelligence','0:25'],
   '15_client_view':['Client view','0:16'],'16_whatsapp':['WhatsApp','0:15']};
  var MODS_R=[
   ['Start here','Get oriented and see what changed since the videos were recorded.',['00_home','new']],
   ['Find talent','Search the base, build hot lists and work with candidate profiles.',['01_talent_search','02_hot_lists','06_candidates']],
   ['Run a position','From intake to a published job description, day to day.',['03_jobs_kanban','04_position_detail','14_intake_intelligence','05_job_descriptions']],
   ['Assess and interview','Technical assessments and deep interviews, step by step.',['08_technical_assessments','13_assessments_list','09_deep_interviews']],
   ['Clients and candidates','Share progress with clients and talk to candidates.',['10_clients','15_client_view','16_whatsapp']],
   ['Tools and automation','Calculators, the assistant and what runs on its own.',['07_gross_net','11_weai_assistant','12_automations']],
   ['Finish','Your day-1 checklist.',['checklist']]];
  var NEWS=[['New look','One typeface and spacing across every screen, a Day / Night switch in the top bar.'],
   ['Job description in the header','Open any position: the Job description pill sits under the title and opens the PDF in a preview inside the page.'],
   ['Intake, Intelligence, Assessment','Cleaner cards. Intelligence explains its 3 steps: the AI reads the intake, proposes criteria, you approve.'],
   ['Assessments list','Search by candidate, email or position, filter by status, select several rows and delete them in one go (asks for confirmation).'],
   ['Candidates','Names are tidied on screen only (the database is not changed). Select candidates and use "Invite to apply..." to prepare a message per person; it copies or exports, it never sends by itself.'],
   ['Client view','Moving a candidate to another stage in the client portal is instant.'],
   ['WhatsApp','Messages, templates and attachments (images, audio, documents) from the candidate drawer; review the queue before anything is sent.'],
   ['Background check','Candidates upload ID and CURP in a secure page; the recruiter owner gets an email with the verification result.']];
  var TCHECK=['Watch or read the five technical lessons','Open the WeAI repository and find agents2.js and the wx files','Open the Supabase project and list the main tables','Open the Vercel project and find the latest deployment','Practice a rollback on paper: which line do you remove?'];
  var MODS_T=[['Architecture','How WeAI is organized and how it was built.',['T01_architecture','T02_how_built']],
   ['Data and automation','Where data lives and what runs on its own.',['T03_data_storage','T04_automations_domains']],
   ['Operating WeAI','Ship, roll back and debug.',['T05_deploy_rollback','tcheck']]];

  function ls(k,d){ try{ var v=localStorage.getItem(k); return v===null?d:JSON.parse(v);}catch(e){return d;} }
  function lsSet(k,v){ try{ localStorage.setItem(k,JSON.stringify(v)); }catch(e){} }
  function esc(s){ return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];}); }
  function isAdm(){ try{ return /admin|lead/i.test(String(userRole)); }catch(e){ return false; } }
  function descOf(k){ try{ for(var i=0;i<TRAINING_MODULES.length;i++){ if(TRAINING_MODULES[i].key===k) return TRAINING_MODULES[i].desc||''; } }catch(e){} return ''; }

  var css=
  '#wx23c{--ink:#12263a;--blue:#275AAA;--bd:#d9e2ee;--sf:#f6f9fd;--mut:#5b6b7e;--ok:#1f8a5b;font:400 14px/1.5 '+F+';color:var(--ink);max-width:1280px;width:100%!important;flex:1 1 100%;align-self:stretch;margin:0 auto;padding:4px 0 40px}'+
  '.content:has(#wx23c){max-width:1320px!important}'+
  '#wx23c *{box-sizing:border-box}'+
  '#wx23c h1,#wx23c h2,#wx23c h3{font-family:'+H+';color:var(--ink);margin:0}'+
  '#wx23c .w_hd{display:flex;align-items:center;gap:28px;padding:28px 32px;border-radius:20px;background:linear-gradient(135deg,#0d2f4f,#123f6b 60%,#1a5a8f);color:#fff;flex-wrap:wrap}'+
  '#wx23c .w_hd .w_tx{flex:1 1 380px;min-width:0}'+
  '#wx23c .w_hd .w_kick{font:600 11px '+F+';letter-spacing:.12em;text-transform:uppercase;opacity:.75}'+
  '#wx23c .w_hd h1{font:700 30px/1.1 '+H+';color:#fff;margin:6px 0 8px;letter-spacing:-.01em}'+
  '#wx23c .w_hd p{margin:0;max-width:62ch;opacity:.9;font-size:14.5px}'+
  '#wx23c .w_hd .w_meta{display:flex;gap:18px;margin-top:14px;font-size:12.5px;opacity:.85;flex-wrap:wrap}'+
  '#wx23c .w_ring{position:relative;width:92px;height:92px;flex:none}'+
  '#wx23c .w_ring svg{transform:rotate(-90deg)}'+
  '#wx23c .w_ring b{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font:700 20px '+H+'}'+
  '#wx23c .w_cta{background:#fff;color:#123f6b;border:0;border-radius:12px;padding:12px 20px;font:700 14px '+F+';cursor:pointer;white-space:nowrap}'+
  '#wx23c .w_cta:hover{background:#eaf2fd}'+
  '#wx23c .w_trk{display:inline-flex;gap:4px;background:rgba(255,255,255,.14);padding:4px;border-radius:12px;margin-top:16px}'+
  '#wx23c .w_trk button{border:0;background:transparent;color:#fff;padding:7px 14px;border-radius:9px;font:600 13px '+F+';cursor:pointer}'+
  '#wx23c .w_trk button.on{background:#fff;color:#123f6b}'+
  '#wx23c .w_grid{display:grid;grid-template-columns:340px minmax(0,1fr);gap:24px;margin-top:22px;align-items:start}'+
  '#wx23c .w_side{order:-1}'+
  '#wx23c .w_side{position:sticky;top:12px;max-height:calc(100vh - 24px);overflow:auto;border:1px solid var(--bd);border-radius:16px;background:#fff}'+
  '#wx23c .w_side>h3{background:#fff!important;color:var(--ink)!important;font:700 16px '+H+';padding:16px 18px 12px;border-bottom:1px solid var(--bd)}'+
  '#wx23c .w_mod{border-bottom:1px solid var(--bd)}'+
  '#wx23c .w_mod:last-child{border-bottom:0}'+
  '#wx23c .mh{width:100%!important;display:flex;align-items:center;gap:10px;text-align:left;background:var(--sf);border:0;padding:12px 18px;cursor:pointer;color:var(--ink);font:600 13.5px '+F+'}'+
  '#wx23c .mh .n{flex:none;width:24px;height:24px;border-radius:50%;background:#e6effb;color:var(--blue);display:flex;align-items:center;justify-content:center;font:700 12px '+F+'}'+
  '#wx23c .mh .t{flex:1;min-width:0}'+
  '#wx23c .mh small{display:block;font:400 11.5px '+F+';color:var(--mut)}'+
  '#wx23c .mh .ch{transition:transform .15s;color:var(--mut)}'+
  '#wx23c .w_mod.closed .ch{transform:rotate(-90deg)}'+
  '#wx23c .w_mod.closed .w_ls{display:none}'+
  '#wx23c .w_les{font-family:'+F+'!important;background:#fff!important;color:var(--ink)!important;display:flex;align-items:flex-start;gap:10px;width:100%;text-align:left;background:#fff;border:0;border-left:3px solid transparent;padding:10px 18px;cursor:pointer;color:var(--ink);font:400 13px/1.35 '+F+'}'+
  '#wx23c .w_les:hover{background:var(--sf)!important}'+
  '#wx23c .w_les.cur{background:#eaf2fd!important;border-left-color:var(--blue)}'+
  '#wx23c .w_les .ic{flex:none;width:18px;height:18px;margin-top:1px;border-radius:50%;border:1.5px solid #b6c4d6;display:flex;align-items:center;justify-content:center;font-size:10px;color:#fff}'+
  '#wx23c .w_les.done .ic{background:var(--ok);border-color:var(--ok)}'+
  '#wx23c .w_les .lt{flex:1;min-width:0}'+
  '#wx23c .w_les .lm{display:block;font-size:11.5px;color:var(--mut);margin-top:2px}'+
  '#wx23c .w_main{min-width:0}'+
  '#wx23c .w_pl{position:relative;background:#0b1b2b;border-radius:16px;overflow:hidden;aspect-ratio:16/9;display:flex;align-items:center;justify-content:center}'+
  '#wx23c .w_pl video{width:100%;height:100%;display:block;background:#000}'+
  'html.wx4-night #wx23c .w_pl video{filter:hue-rotate(180deg) invert(1) contrast(1.1905)}'+
  '#wx23c .w_ph{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;color:#cfe0f5;text-align:center;padding:24px;background:linear-gradient(135deg,#0d2f4f,#1a5a8f)}'+
  '#wx23c .w_ph b{font:700 20px '+H+';color:#fff}'+
  '#wx23c .w_rd{border:1px solid var(--bd);border-radius:16px;background:#fff;padding:28px 32px}'+
  '#wx23c .w_bar{display:flex;align-items:center;gap:12px;margin:18px 0 6px;flex-wrap:wrap}'+
  '#wx23c .w_bar .tt{flex:1 1 300px;min-width:0}'+
  '#wx23c .w_bar .ov{font:600 11px '+F+';letter-spacing:.1em;text-transform:uppercase;color:var(--mut)}'+
  '#wx23c .w_bar h2{font:700 24px/1.2 '+H+';margin-top:2px}'+
  '#wx23c .w_btn{border:1px solid var(--bd);background:#fff;color:var(--ink);border-radius:10px;padding:9px 14px;font:600 13px '+F+';cursor:pointer}'+
  '#wx23c .w_btn:hover{background:var(--sf)}'+
  '#wx23c .w_btn.pri{background:var(--blue);border-color:var(--blue);color:#fff}'+
  '#wx23c .w_btn.pri:hover{background:#1f4a8c}'+
  '#wx23c .w_btn.dn{background:#e8f6ef;border-color:#a8dcc3;color:var(--ok)}'+
  '#wx23c .w_btn[disabled]{opacity:.4;cursor:default}'+
  '#wx23c .w_tabs{display:flex;gap:22px;border-bottom:1px solid var(--bd);margin-top:14px}'+
  '#wx23c .w_tabs button{background:none;border:0;border-bottom:2px solid transparent;padding:10px 0;font:600 14px '+F+';color:var(--mut);cursor:pointer;margin-bottom:-1px}'+
  '#wx23c .w_tabs button.on{color:var(--blue);border-bottom-color:var(--blue)}'+
  '#wx23c .w_pn{padding:18px 2px;line-height:1.65;max-width:78ch}'+
  '#wx23c .w_pn p{margin:0 0 12px}'+
  '#wx23c .w_pn ul{margin:0 0 12px;padding-left:20px}#wx23c .w_pn li{margin:5px 0}'+
  '#wx23c .w_pn code{background:#eef3fa;border-radius:5px;padding:1px 6px;font-size:12.5px}'+
  '#wx23c .w_pn .nw{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}'+
  '#wx23c .w_pn .nw div{background:var(--sf);border:1px solid var(--bd);border-radius:14px;padding:14px 16px}'+
  '#wx23c .w_pn .nw b{display:block;font:700 14.5px '+H+';margin-bottom:3px}'+
  '#wx23c .wx23-tbl{width:100%;border-collapse:collapse;font-size:13px;margin:0 0 12px}'+
  '#wx23c .wx23-tbl th,#wx23c .wx23-tbl td{border:1px solid var(--bd);padding:8px 10px;text-align:left;vertical-align:top}'+
  '#wx23c .wx23-tbl th{background:var(--sf)}'+
  '#wx23c .wx23-rack{display:flex;flex-direction:column;gap:10px;margin:14px 0}'+
  '#wx23c .wx23-row{display:grid;grid-template-columns:130px 1fr;gap:12px;align-items:stretch}'+
  '#wx23c .wx23-lbl{background:#123f6b;color:#fff;border-radius:12px;padding:12px;font:700 13px '+H+';display:flex;align-items:center}'+
  '#wx23c .wx23-cells{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:10px}'+
  '#wx23c .wx23-cell{background:var(--sf);border:1px solid var(--bd);border-radius:12px;padding:10px 12px;font-size:12.5px;line-height:1.45}'+
  '#wx23c .wx23-cell b{display:block;font-size:13px;margin-bottom:2px}'+
  '#wx23c .w_cue{display:flex;gap:12px;padding:7px 10px;border-radius:8px;cursor:pointer;font-size:13.5px}'+
  '#wx23c .w_cue:hover{background:var(--sf)}#wx23c .w_cue.on{background:#eaf2fd}'+
  '#wx23c .w_cue i{font-style:normal;color:var(--mut);font-size:12px;min-width:38px;padding-top:1px;font-variant-numeric:tabular-nums}'+
  '#wx23c .w_ck{display:flex;gap:12px;align-items:flex-start;padding:12px 0;border-bottom:1px solid var(--bd);cursor:pointer}'+
  '#wx23c .w_ck input{margin-top:3px;width:18px;height:18px;accent-color:var(--blue)}'+
  '#wx23c .w_nv{display:flex;justify-content:space-between;gap:10px;margin-top:6px;flex-wrap:wrap}'+
  '#wx23c .tr-checklist{margin:0!important}'+
  '@media(max-width:980px){#wx23c .w_grid{grid-template-columns:1fr}#wx23c .w_side{position:static;max-height:none}#wx23c .w_main{order:-1}#wx23c .w_hd{padding:22px}#wx23c .w_hd h1{font-size:25px}#wx23c .w_pn .nw{grid-template-columns:1fr}#wx23c .wx23-row{grid-template-columns:1fr}#wx23c .w_rd{padding:20px}}';
  var st=document.createElement('style'); st.id='wx23-css2'; st.textContent=css; document.head.appendChild(st);

  var S={track:'recruiters',cur:null,tab:'about',closed:{},keep:null};

  function lessons(track){
    var mods=track==='technical'?MODS_T:MODS_R, out=[];
    mods.forEach(function(m,mi){ m[2].forEach(function(k){
      var o={key:k,mod:mi,track:track};
      if(track==='technical'){
        if(k==='tcheck'){o.title='Technical day-1 checklist';o.dur='';o.kind='tcheck';}
        else{ var t=TECH.filter(function(x){return x.key===k;})[0]; o.title=t.title;o.dur=t.dur;o.kind='tech';o.t=t; }
      }else if(k==='new'){o.title='What is new since the videos were recorded';o.dur='2 min read';o.kind='new';}
      else if(k==='checklist'){o.title='Your day-1 checklist';o.dur='';o.kind='checklist';}
      else{ o.title=L[k][0];o.dur=L[k][1];o.kind='video'; }
      out.push(o);
    });});
    return out;
  }
  function doneSet(){ return ls('weai_course_done',[]); }
  function isDone(l){ return doneSet().indexOf(l.track+':'+l.key)>=0; }
  function setDone(l,v){ var d=doneSet(),id=l.track+':'+l.key,i=d.indexOf(id); if(v&&i<0)d.push(id); if(!v&&i>=0)d.splice(i,1); lsSet('weai_course_done',d); }
  function pct(track){ var a=lessons(track); if(!a.length) return 0; var n=a.filter(isDone).length; return Math.round(n*100/a.length); }

  function parseVTT(txt){
    var cues=[],blocks=txt.replace(/\r/g,'').split(/\n\n+/);
    blocks.forEach(function(b){ var ln=b.split('\n'),i=0; while(i<ln.length&&ln[i].indexOf('-->')<0)i++; if(i>=ln.length)return;
      var m=ln[i].match(/(?:(\d+):)?(\d+):(\d+)[.,](\d+)/); if(!m)return;
      var t=(+m[1]||0)*3600+(+m[2])*60+(+m[3])+(+m[4])/1000; cues.push({t:t,x:ln.slice(i+1).join(' ')}); });
    return cues;
  }
  function cuesFor(l){
    if(l.kind==='tech'){ if(TSUBS[l.key]){ try{ var tb=atob(TSUBS[l.key]); var tt; try{ tt=decodeURIComponent(escape(tb)); }catch(e){ tt=tb; } var tc=parseVTT(tt); if(tc.length) return tc; }catch(e){} } return (l.t.say||[]).map(function(x,i){return {t:-1,x:x};}); }
    try{ var u=TRAINING_SUBS[l.key]; if(!u) return []; var b=u.split(',')[1]; var bin=atob(b); var txt; try{ txt=decodeURIComponent(escape(bin)); }catch(e){ txt=bin; } return parseVTT(txt); }catch(e){ return []; }
  }
  function fmt(s){ s=Math.floor(s); return Math.floor(s/60)+':'+('0'+(s%60)).slice(-2); }

  function ringSVG(p){ var r=40,c=2*Math.PI*r; return '<svg width="92" height="92" viewBox="0 0 92 92"><circle cx="46" cy="46" r="'+r+'" fill="none" stroke="rgba(255,255,255,.2)" stroke-width="8"/><circle cx="46" cy="46" r="'+r+'" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-dasharray="'+c.toFixed(1)+'" stroke-dashoffset="'+(c*(1-p/100)).toFixed(1)+'"/></svg><b>'+p+'%</b>'; }

  function sidebar(all){
    var mods=S.track==='technical'?MODS_T:MODS_R, h='<h3>Course content</h3>';
    mods.forEach(function(m,mi){
      var ls_=all.filter(function(l){return l.mod===mi;}), dn=ls_.filter(isDone).length;
      var hasCur=ls_.some(function(l){return l.key===S.cur;});
      var closed=(S.closed[S.track+mi]===undefined)?!hasCur:S.closed[S.track+mi];
      h+='<div class="w_mod'+(closed?' closed':'')+'"><button class="mh" data-m="'+mi+'"><span class="n">'+(mi+1)+'</span><span class="t">'+esc(m[0])+'<small>'+dn+' / '+ls_.length+' completed</small></span><span class="ch">&#9662;</span></button><div class="w_ls">';
      ls_.forEach(function(l){
        var meta=(l.kind==='video'||l.kind==='tech')?'Video &middot; '+l.dur:(l.dur?'Reading &middot; '+l.dur:'Checklist');
        h+='<button class="w_les'+(l.key===S.cur?' cur':'')+(isDone(l)?' done':'')+'" data-k="'+l.key+'"><span class="ic">'+(isDone(l)?'&#10003;':'')+'</span><span class="lt">'+esc(l.title)+'<span class="lm">'+meta+'</span></span></button>';
      });
      h+='</div></div>';
    });
    return h;
  }

  function bodyFor(l){
    if(l.kind==='new'){ var h='<div class="w_rd"><p>The videos were re-recorded in December 2026 with the current look of the platform. These are the recent changes to know about:</p><div class="w_pn" style="padding:0"><div class="nw">'; NEWS.forEach(function(n){h+='<div><b>'+esc(n[0])+'</b>'+esc(n[1])+'</div>';}); return h+'</div></div></div>'; }
    if(l.kind==='tcheck'){ var c=ls('weai_tech_check',[]),h2='<div class="w_rd"><h3 style="margin-bottom:6px">Technical day-1 checklist</h3>'; TCHECK.forEach(function(t,i){ h2+='<label class="w_ck"><input type="checkbox" data-t="'+i+'"'+(c.indexOf(i)>=0?' checked':'')+'><span>'+esc(t)+'</span></label>'; }); return h2+'</div>'; }
    if(l.kind==='checklist'){ return '<div class="w_rd" id="wx23ck"></div>'; }
    return '';
  }

  function render(root){
    var all=lessons(S.track);
    if(!S.cur||!all.some(function(l){return l.key===S.cur;})) S.cur=ls('weai_course_cur_'+S.track,null)||all[0].key;
    if(!all.some(function(l){return l.key===S.cur;})) S.cur=all[0].key;
    var idx=0; all.forEach(function(l,i){ if(l.key===S.cur) idx=i; }); var l=all[idx];
    lsSet('weai_course_cur_'+S.track,S.cur); lsSet('weai_training_track',S.track);
    var p=pct(S.track), tn=S.track==='technical', mods=tn?MODS_T:MODS_R;
    var first=all.filter(function(x){return !isDone(x);})[0];
    var h='<div class="w_hd"><div class="w_tx"><div class="w_kick">'+(tn?'Technical onboarding':'Recruiter onboarding')+'</div><h1>'+(tn?'How WeAI is built and run':'Work in WeAI from day one')+'</h1><p>'+(tn?'For the people who maintain the platform: the architecture, where each thing is stored, what runs on its own and how to ship, roll back and debug.':'Short videos on every part of the platform, in order. Watch at your own pace and mark each lesson complete.')+'</p><div class="w_meta"><span>'+mods.length+' modules</span><span>'+all.length+' lessons</span><span>'+all.filter(isDone).length+' completed</span></div>'+
      (isAdm()?'<div class="w_trk"><button data-tr="recruiters" class="'+(!tn?'on':'')+'">Recruiters</button><button data-tr="technical" class="'+(tn?'on':'')+'">Technical team</button></div>':'')+
      '</div><div class="w_ring">'+ringSVG(p)+'</div>'+(first?'<button class="w_cta" id="wx23go">'+(p?'Continue':'Start course')+'</button>':'')+'</div>';
    h+='<div class="w_grid"><div class="w_main"><div id="wx23stage"></div><div class="w_bar"><div class="tt"><div class="ov">Module '+(l.mod+1)+' &middot; Lesson '+(idx+1)+' of '+all.length+'</div><h2>'+esc(l.title)+'</h2></div><button class="w_btn'+(isDone(l)?' dn':' pri')+'" id="wx23mk">'+(isDone(l)?'&#10003; Completed':'Mark as complete')+'</button></div>';
    var video=(l.kind==='video'||l.kind==='tech');
    if(video){ h+='<div class="w_tabs"><button data-tab="about" class="'+(S.tab==='about'?'on':'')+'">About</button><button data-tab="tr" class="'+(S.tab==='tr'?'on':'')+'">'+(l.kind==='tech'?'Narration':'Transcript')+'</button></div><div class="w_pn" id="wx23pn"></div>'; }
    h+='<div class="w_nv"><button class="w_btn" id="wx23pv"'+(idx===0?' disabled':'')+'>&larr; Previous</button><button class="w_btn pri" id="wx23nx"'+(idx===all.length-1?' disabled':'')+'>Next &rarr;</button></div></div><div class="w_side">'+sidebar(all)+'</div></div>';
    root.innerHTML=h;
    /* stage */
    var stg=root.querySelector('#wx23stage');
    if(video){
      var base=l.key, v=document.createElement('video');
      v.controls=true; v.preload='metadata'; v.setAttribute('playsinline',''); v.poster='/training/img/'+base+'.jpg'; v.src='/training/media/'+base+'.mp4';
      var pl=document.createElement('div'); pl.className='w_pl'; pl.appendChild(v); stg.appendChild(pl);
      v.addEventListener('error',function(){ if(l.kind==='tech'){ v.style.display='none'; var ph=document.createElement('div'); ph.className='w_ph'; ph.innerHTML='<b>Video coming soon</b><span>Read the lesson below in the meantime.</span>'; pl.appendChild(ph); } },true);
      v.addEventListener('ended',function(){ setDone(l,true); if(idx<all.length-1){ S.cur=all[idx+1].key; S.tab='about'; S.autoplay=1; render(root); } else render(root); });
      var cues=cuesFor(l); v.addEventListener('timeupdate',function(){ var n=root.querySelectorAll('.w_cue'); if(!n.length||cues[0].t<0)return; var a=-1; cues.forEach(function(c,i){ if(v.currentTime>=c.t)a=i; }); n.forEach(function(e,i){ e.classList.toggle('on',i===a); }); });
      root.__v=v; if(S.autoplay){ S.autoplay=0; try{ var pr=v.play(); if(pr&&pr.catch)pr.catch(function(){}); }catch(e){} }
    }else{ stg.innerHTML=bodyFor(l); }
    if(l.kind==='checklist'){ var box=root.querySelector('#wx23ck'); if(box&&S.keep){ box.appendChild(S.keep); S.keep.style.display=''; } }
    if(l.kind==='tcheck'){ root.querySelectorAll('input[data-t]').forEach(function(i){ i.onchange=function(){ var c=ls('weai_tech_check',[]),n=+i.getAttribute('data-t'),j=c.indexOf(n); if(i.checked&&j<0)c.push(n); if(!i.checked&&j>=0)c.splice(j,1); lsSet('weai_tech_check',c); }; }); }
    if(video) panel(root,l);
    wire(root,all,idx);
  }
  function panel(root,l){
    var pn=root.querySelector('#wx23pn'); if(!pn) return;
    if(S.tab==='about'){
      var d=l.kind==='tech'?l.t.desc:descOf(l.key);
      pn.innerHTML=(d?'<p>'+d+'</p>':'')+(l.kind==='tech'?l.t.body:'');
    }else{
      var cues=cuesFor(l), h='';
      if(!cues.length) h='<p>No transcript for this lesson.</p>';
      cues.forEach(function(c,i){ h+='<div class="w_cue" data-i="'+i+'">'+(c.t>=0?'<i>'+fmt(c.t)+'</i>':'<i>'+(i+1)+'</i>')+'<span>'+esc(c.x)+'</span></div>'; });
      pn.innerHTML=h;
      pn.querySelectorAll('.w_cue').forEach(function(e){ e.onclick=function(){ var c=cues[+e.getAttribute('data-i')]; if(c&&c.t>=0&&root.__v){ root.__v.currentTime=c.t; try{root.__v.play();}catch(x){} } }; });
    }
  }
  function wire(root,all,idx){
    function go(k){ S.cur=k; S.tab='about'; render(root); try{ root.scrollIntoView({block:'start'}); }catch(e){} }
    root.querySelectorAll('.w_les').forEach(function(b){ b.onclick=function(){ go(b.getAttribute('data-k')); }; });
    root.querySelectorAll('.mh').forEach(function(b){ b.onclick=function(){ var m=b.getAttribute('data-m'),key=S.track+m,cl=b.parentNode.classList.contains('closed'); S.closed[key]=!cl; b.parentNode.classList.toggle('closed'); }; });
    root.querySelectorAll('[data-tr]').forEach(function(b){ b.onclick=function(){ S.track=b.getAttribute('data-tr'); S.cur=null; render(root); }; });
    root.querySelectorAll('[data-tab]').forEach(function(b){ b.onclick=function(){ S.tab=b.getAttribute('data-tab'); render(root); }; });
    var mk=root.querySelector('#wx23mk'); if(mk) mk.onclick=function(){ setDone(all[idx],!isDone(all[idx])); render(root); };
    var nx=root.querySelector('#wx23nx'); if(nx) nx.onclick=function(){ setDone(all[idx],true); go(all[idx+1].key); };
    var pv=root.querySelector('#wx23pv'); if(pv) pv.onclick=function(){ go(all[idx-1].key); };
    var gb=root.querySelector('#wx23go'); if(gb) gb.onclick=function(){ var f=all.filter(function(x){return !isDone(x);})[0]; if(f) go(f.key); };
  }

  function build(){
    var c=document.querySelector('.content'); if(!c) return;
    var old=c.querySelector('.tr-checklist');
    if(old){ S.keep=old; }
    var root=document.getElementById('wx23c');
    if(!root){ root=document.createElement('div'); root.id='wx23c'; }
    var kids=Array.prototype.slice.call(c.children);
    kids.forEach(function(k){ if(k!==root && k!==S.keep) k.style.display='none'; });
    if(S.keep && S.keep.parentNode===c) c.removeChild(S.keep);
    if(root.parentNode!==c) c.insertBefore(root,c.firstChild);
    c.style.maxWidth='1320px';
    var tr=ls('weai_training_track','recruiters'); S.track=(tr==='technical'&&isAdm())?'technical':'recruiters'; if(!isAdm()) S.track='recruiters';
    render(root);
  }
  var orig=window.renderTraining;
  if(typeof orig==='function'){
    window.renderTraining=function(){ var r; try{ var rt=document.getElementById('wx23c'); if(rt&&rt.parentNode) rt.parentNode.removeChild(rt); }catch(e){} try{ r=orig.apply(this,arguments); }catch(e){ console.warn('wx23 orig',e); } try{ build(); }catch(e){ console.warn('wx23',e); } return r; };
  }
  window.wx23Show=function(){};
})();
