Suffinity Pink V2 — Gemini edition
Extract this ZIP and commit its contents to a private GitHub repository, then import that repository into Netlify (or deploy via Netlify CLI). Static drag/drop alone does not deploy the function.
In Netlify environment variables, set GEMINI_API_KEY to your private replacement key and SUFFINITY_ACCESS_CODE to a strong unique password. Optional GEMINI_MODEL defaults to gemini-3.5-flash-lite; change to a supported free-tier model if needed. Redeploy. Keep Google billing disabled to avoid paid usage. Free quotas apply. Never commit secrets.
Open deployed site, tap Sensei, enter your private access code, test chat and Make learning cards. Generated cards and progress remain in local browser storage. No Supabase sync or automatic scheduled generation yet.
