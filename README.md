# Vamshi Kurapati showcase

Run `npm ci` and `npm run dev` with Node 22.12+ or 24. The root is the showcase index. The four websites are /rawtalks, /vamshi, /rawnanimous and /swio.

Run `npm test` with Chrome installed and Vite running on localhost port 5173. The Playwright smoke checks use a fresh browser and stop at the draft screen without sending messages.

Run `npm run build` to type-check and generate dist. On static hosting, serve index.html for unknown routes so direct links and refreshes work. A Netlify-compatible _redirects file is included.

## Content and launch handoff

- Update figures, profiles and service recommendations in src/data/business.ts. The pitch brief supplies the figures and claims. Confirm these with the team before publication.
- The host photo comes from [Raw Talks](https://rawtalks.in/assets/images/raw-talks.jpg). Episode art and timestamp references come from [Raw Talks With VK](https://www.youtube.com/@rawtalkswithvk). Each video ID in src/data/episodes.ts maps to its YouTube watch URL and local thumbnail. Confirm rights before public use. The handwritten name is a typographic treatment.
- Each episode opens a compact click-to-play preview. The archive includes browser-local bookmarks and ordering by date or views. Spotify and Apple links open the show. Telugu Open Mic opens the JNTU film. The 25 selected interviews are ordered by upload date, with the supplied display counts. The featured Tejaswi interview follows the pitch numbering (155). [RadioGuide](https://www.radioguide.fm/podcast/raw-talks-with-vamshi-kurapati-telugu-business-podcast) lists it as 152 and Sreekanth Vemula as 151. Confirm numbering before release. Partner logos and viewer card screenshots are from [Raw Talks](https://rawtalks.in/). The silent showreel uses stills. Reach estimates and proposed case-study goals are illustrative.
- Forms create mailto or WhatsApp links. No submission records are stored. Wire a delivery endpoint for server-side intake.
- The WebSub badge previews the proposed integration. Live publishing would require a public callback, subscription renewal, validated feed ingestion, episode storage and a connected front end. No backend or live analytics are included.

## Vamshi profile

The /vamshi hero uses the black-and-white studio photograph from Raw Talks episode 120 artwork. The original file is preserved and framed with CSS. Confirm publication rights with the team.

The social features link to [episode 150](https://www.youtube.com/watch?v=J78--rp4ehc), [Instagram](https://www.instagram.com/thevamshikurapati/) and Vamshi’s LinkedIn posts about [Vani Kola](https://www.linkedin.com/posts/thevamshikurapati_seeing-all-those-logos-of-the-brands-you-activity-7350765880969973760-RCt6) and [Prince Cecil](https://www.linkedin.com/posts/thevamshikurapati_rawtalkswithvk-startup-marketing-activity-7037407122959069185-nv_T). Verify timeline dates and business roles with the team before publication.
The venture gallery uses existing Raw Talks artwork and logos from [Swio](https://swio.in/logo/logo.png), [HashPro Academy](https://www.hashproacademy.com/static/media/hashpro-white.4d5ec8f3e8a3188be086.png) and [Raw Fund](https://www.rawfund.in/assets/logo-raw-fund-white.svg). The Rawnanimous Media wordmark is a generated concept based on Raw Talks lettering.

### Swio

[Swio’s official site](https://www.swio.in/) is the source for the founding year, services, four process stages, founders, client list and contact details. The portraits in `public/swio` come from its `/home/` directory and the client images from `/clients/`. Client names reflect Swio’s own listings. The interactive spiral and service filters are original design elements for this concept. The form prepares email and WhatsApp drafts using the published contact details. Visitors review and send the message themselves. The hero loads Three.js on demand and uses a still from the model when motion is reduced or WebGL 2 is unavailable.

## Rawnanimous Media

The portfolio uses published YouTube preview stills and episode descriptions from [Raw Jam](https://www.youtube.com/watch?v=C4PIcU8zabs), [Raw Experience](https://www.youtube.com/watch?v=4EPTIPTmY58), [Raw Talks 150](https://www.youtube.com/watch?v=J78--rp4ehc) and [Telugu Open Mic](https://www.youtube.com/watch?v=9p8N2YPQikA). The Wispr Flow and Bower examples describe placements in the episode descriptions. They do not claim campaign results. The partnership form prepares a general email enquiry. Confirm media usage rights before publication.
The Team section uses public LinkedIn affiliations and professional specialties, with separate Raw Talks contributors. The film and chapter frames come from [Team Raw Talks, December 2024](https://youtu.be/6Ec8fktXciY). They do not establish a complete or current employee roster.
The Rawnanimous opening uses a generated illustration of a custom studio microphone. Its waveform is decorative and silent.


