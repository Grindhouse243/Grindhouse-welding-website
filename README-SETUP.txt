GRINDHOUSE WELDING & CONSTRUCTION — WEBSITE PACKAGE

YOUR LOGO
The high-resolution transparent PNG you provided is already installed at:
public/images/grindhouse-logo.png

WHAT IS INCLUDED
- Responsive industrial-style public website
- Your actual logo in the header and footer
- Services, service areas, project gallery and contact details
- Three parallax photo bands in order: work truck, welding, commercial/residential construction
- Quote request form
- Cloudflare Pages Functions for quote storage and email notifications
- Private owner dashboard for photo uploads/deletion and viewing quote requests
- D1 database schema and R2 image storage integration

IMPORTANT: THIS PACKAGE IS BUILT, BUT CLOUD SERVICES MUST BE CONNECTED BEFORE ALL FEATURES WORK.
Do not switch your live site until setup and testing are complete. A direct upload of only index.html will not deploy the Functions folder.

DEPLOYMENT
Use GitHub-connected Cloudflare Pages or Wrangler Pages deployment so /functions is deployed. Build output directory: public.

CLOUDFLARE RESOURCES
1) Create a D1 database named grindhouse-quotes. Run schema.sql in its console.
2) Create an R2 bucket named grindhouse-photos.
3) In Pages > Settings > Functions, bind D1 as DB and R2 as PHOTOS.
4) Set these environment variables for Production:
   RESEND_API_KEY = your Resend API key (secret)
   FROM_EMAIL = a sender address verified in Resend, e.g. website@your-verified-domain
   ACCESS_TEAM_DOMAIN = your Cloudflare Zero Trust team domain, without https://
   ACCESS_AUD = the audience tag for the Cloudflare Access application protecting /admin/* and /api/admin/*
5) In Cloudflare Zero Trust > Access, create a self-hosted application for:
   grindhousewelding.com/admin*
   grindhousewelding.com/api/admin/*
   Allow only the owner's sign-in email.
6) In Resend, verify a sending domain and create the API key. Do not paste the key into website code or chat.
7) Add a Cloudflare Pages custom domain after testing the project on its pages.dev address.

QUOTE FORM
The quote form stores each submission in D1 and sends an owner notification to Grindhousewelding@gmail.com plus a customer confirmation using Resend. Email only works after D1 and Resend variables are configured and verified.

OWNER DASHBOARD
The dashboard is at /admin/. Protect it with Cloudflare Access before going live. Its API independently validates the Cloudflare Access JWT against your team signing keys and audience. You can select multiple JPG, PNG, WEBP or GIF images at once; each image can be up to 8 MB.

LOGO AND GALLERY
The supplied logo and three supplied background photos are included. The public project gallery starts empty and will show additional real project photos uploaded through /admin/.

BUSINESS DETAILS
Phone: (210) 789-5510
Email: Grindhousewelding@gmail.com
Google review link: https://g.page/r/CeTCCMs0hs05EBM/review

SAFETY CHECKLIST BEFORE GO-LIVE
- Confirm Cloudflare Access policy only allows the owner's email.
- Test admin page while signed out (must redirect/block) and signed in (must load).
- Test photo upload, caption and delete.
- Submit a test quote and confirm it appears in D1/admin and both emails arrive.
- Add Turnstile and/or Cloudflare rate limiting to the public quote endpoint before significant advertising.
- Keep a backup of the current live site until all tests pass.

PARALLAX PHOTOS
The public page includes the three photos you supplied, in this order:
1. Your Grindhouse work truck
2. You welding
3. The framed construction project, labeled COMMERCIAL & RESIDENTIAL CONSTRUCTION
The parallax fixed-background effect is enabled on desktop and uses normal scrolling on mobile for smoother performance.
