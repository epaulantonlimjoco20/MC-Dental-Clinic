# M.C. Dental Clinic

[Try the interactive demo](https://ezekel-limjoco.vercel.app/demos/dental/index.html)

[![Interactive Dental demo](Demo.png)](https://ezekel-limjoco.vercel.app/demos/dental/index.html)

Pick a treatment and request a time. Switch to the staff action to confirm it, then reschedule or cancel the visit. This browser simulation uses fictional data and resets on refresh. For an offline preview open [demo/index.html](demo/index.html) from a local copy.

## Original application
![Dental preview](Preview.png)

React and Vite frontend with a Next.js API and Supabase schema. This is a collaborative project. Credit the original team and confirm redistribution rights before posting. No live clinic credentials or patient exports should be added.

Run npm ci separately in frontend and backend-next with Node 24. For local development use npm run dev in frontend and npx next dev -H 127.0.0.1 in backend-next. Use localhost for the browser. The default client origin is http://localhost:5173 and the API is http://localhost:3000/api. Override with CLIENT_BASE_URL and VITE_API_BASE_URL as needed.

Use an isolated Supabase test project. Set NEXT_PUBLIC_SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, SUPABASE_DB_PASSWORD, JWT_SECRET, RESEND_API_KEY, EMAIL_FROM_ADDRESS and CLIENT_BASE_URL privately in backend-next/.env.local. Review migrations before applying them. Historical clean-install, seed and password-reset scripts are excluded. Provision test accounts separately.

Verified frontend tsc -b and vite build, backend next build --webpack, login preflight (204) and missing-input handling (400). A successful sign-in, appointment changes, patient data and email were not tested. Review roles, destructive admin actions, legacy public assets, licenses and dependency updates before deployment.

Based on the team project [M.C. Dental](https://github.com/Lance0519/M.C-DENTAL). This copy contains local changes and build fixes.
