# osirisiptv.vip: new project

- Status: **new project**, built by the domain pipeline (see ../../CLAUDE.md).
- Brand (domain without extension): **osirisiptv**. Write it as a readable brand name (for example "exampleiptv" becomes "Example IPTV") and use exactly that spelling everywhere, and as the <Brand> argument of qa-check.
- Domain: **osirisiptv.vip**. Canonical URL: **https://www.osirisiptv.vip** (always www, playbook §13).
- WhatsApp number: **+212753936672** (wa.me link: https://wa.me/212753936672). Never show the number as visible text (QA rule); use it only in WhatsApp links.
- Number given on 2026-12-20 from numbers.md.
- Movie & series posters section: **YES, as a small horizontal auto-scrolling strip** (about 75% of sites have it, so they don't all look alike).
- Images: mix freely from the whole pool (C:\pr\aagent atoumiotn\images and all its subfolders, C:\pr\aagent atoumiotn\design-library, the public/ image folders of the projects in C:\pr\aagent atoumiotn\bases and C:\pr\aagent atoumiotn\finished-sites), a mix no other site has; be creative in the design.
- Channel/player screenshots: a horizontal scrolling strip with smaller images (never a big grid), lightbox on click.
- Training file: C:\pr\aagent atoumiotn\IPTV-SITE-PLAYBOOK.md
- Pipeline folder (<PIPELINE_DIR>): C:\pr\aagent atoumiotn

## Main session assignments (Dec 20 2026 run)
- LANGUAGE: the whole site in native French (France/Belgium, vouvoiement): <html lang="fr">, every page, slugs in French where they are keyword slugs (core pages keep the fixed short English-free paths you choose ONCE and use everywhere: /tarifs/, /chaines/, /fonctionnalites/, /appareils/, /essai-gratuit/, /faq/, /a-propos/, /contact/, /revendeur/, /assistance/, /installation/, blog under /blog/; legal pages /confidentialite/, /conditions/, /remboursement/, /informations-editeur/), titles, metas, H1s, blog posts, legal pages, alt text, CTA labels, WhatsApp prefilled messages, schema descriptions (inLanguage "fr-FR"), dates in French format. Written natively, not translated English. NEVER the words légal/légalement/licence/officiel (so no "Mentions légales": use "Informations éditeur"); seo-review checks French AI clichés too.
- Research in French and the French/Belgian market (google.fr queries: "abonnement iptv", "iptv france", "meilleur abonnement iptv", "abonnement iptv 12 mois", "iptv essai gratuit", "<brand> iptv"…). Keyword map, competitor gap, snippets.md all in French.
- PRICES (owner, Dec 20 2026), euro, French style "29,99 €", numbers "40 000+" (narrow no-break space allowed): 1 écran 3 mois 29,99 € / 6 mois 44,99 € / 12 mois 59,99 € (soit 5,00 € par mois); 2 écrans 53,98 € / 80,98 € / 107,98 €; 3 écrans 89,97 € / 134,97 € / 179,97 €. 40 000+ chaînes, 200 000+ films et séries (VOD). No $ anywhere.
- Brand: owner's sheet says "OSIRISIPTV"; likely main spelling "Osiris IPTV" or "OsirisIPTV": decide from brand-check + French searches and record it. Another seller uses a red play-triangle "OSIRISIPTV" logo (images\OsirisIPTV*.png): NEVER use, copy or imitate it (no red play triangle). No Egyptian-cliché clip art either (no pyramids, no eye of Horus): the name is enough; at most a calm, abstract nod.
- Theme: DARK: page oxblood #22121A, alt section #2C1822, text #F3E9E2, main sand gold #D8B878 (buttons with dark text), accent faience turquoise #2FA59A (small touches). Fonts: DM Serif Display (headings; non-variable: give weight 400) + Source Sans 3 (body, variable).
- Hero: real Pexels/Unsplash photo, FULL-WIDTH with soft dark overlay, text + 2 buttons on the RIGHT side, facts row. Photo idea: a couple or a small group of adults relaxing in a warm evening living room in front of a big TV (different shoot from every hero in hero-used.md). Reserve it at once.
- Posters: YES (generic Pexels/Unsplash scene photos as tiles, never real posters, no titles/logos).
- Creative signature (pick 1-2, note the final choice here): View Transitions on the savings calculator result + CSS scroll-driven reveal of the comparison; or a GSAP-free CSS number roll on the result. Progressive only.
- Port: 3103.

## Marketing DNA
- Audience: French-speaking households in France and Belgium who pay for several TV and streaming subscriptions at once and are tired of the total each month.
- Promise + proof: one subscription instead of a stack of them: 40 000+ chaînes and 200 000+ films et séries for 59,99 € a year (5,00 € par mois) (proof: the price list, and a calculator where the visitor enters what they pay today).
- Enemy: "le cumul des abonnements": one bill per service, each renewing on its own date.
- Levers: anchoring (their own current total vs one yearly price), simplicity (one app, one bill), loss aversion stated honestly (what the stack costs over a year, from the visitor's own figures).
- Framework: BAB (avant: plusieurs abonnements; après: un seul; le pont: l'essai gratuit puis le plan 12 mois). Secondary: FAQ by objection.
- Voice: a frank, calm French adviser (conseiller posé et franc): vouvoiement, sentences under 20 words, concrete euro figures, no anglicisms when a French word exists, never "révolutionnaire / incroyable / ultime". Example lines: "Additionnez ce que vous payez chaque mois. Le calcul est souvent surprenant." "Un seul abonnement, une seule date de renouvellement."
- Offer framing: annual value: 59,99 € par an, soit 5,00 € par mois, next to the 3-month entry (29,99 €) and the free trial.
- Signature conversion element: "Calculateur d'abonnements": the visitor ticks the kinds of subscriptions they pay (TV box, sport, cinema/series, other) and types their own monthly amounts (brand names and logos of the services may be shown, owner permission Dec 20 2026; no invented competitor prices), sees the yearly total next to 59,99 €, then a WhatsApp button prefilled in French. On home (short) and /tarifs/ (full).
- CTA style: calm and practical, in French: "Calculer mon total", "Essayer gratuitement", "Voir les tarifs"; one primary per section.
- Content angle: savings and simplification (how much a stack of subscriptions costs, what one subscription replaces, how to switch without losing anything).
- Visual mood: warm evening salon: deep oxblood, sand gold, a turquoise accent, DM Serif Display + Source Sans 3, adults relaxing in front of a big TV.
- Snippet flavour: savings-led and one-subscription-led ("un seul abonnement", "5,00 € par mois") with the 40 000+ number.

## Build notes (Dec 21 2026, builder)
- Brand spelling: **Osiris IPTV** (research in seo-keywords.md). Palette and fonts as assigned (oxblood #22121A / #2C1822, sand gold #D8B878, turquoise #2FA59A, DM Serif Display 400 + Source Sans 3). Class prefix `os-`.
- Hero: Pexels 4009409 (cottonbro studio), full width, text on the right, desktop canvas extended right with a baked fade to the page colour, phone crop above the text. Reel tiles: 8 generic Pexels scenes (ids in hero-used.md), graded to the palette (soft-light oxblood wash), no posters.
- Creative signature (final): React `<ViewTransition>` on the calculator result panel and on the pricing cards when the number of screens changes, plus a count-up number roll on the yearly total (JS, off under reduced motion) and a CSS scroll-driven bar entry on the comparison bar. All progressive.
- Signature element: **Calculateur d'abonnements** (`src/components/Calculator.jsx`): short on home (3 rows), full on /tarifs/ (4 rows, brand logos of commonly stacked services from Wikimedia Commons SVG files in `public/marques/`: Canal+, beIN SPORTS, DAZN, Netflix, Disney+, Prime Video, Paramount+, Apple TV+). The visitor types their own amounts; no competitor price is written anywhere. Honest verdict when the visitor's total is below 59,99 €. WhatsApp message prefilled in French with the visitor's own total.
- Owner permission for brand/channel logos and names (Dec 20 2026) used only in the calculator; no claim of any relation (footer, About, Informations éditeur state it).
- Sitemap: generated by `src/lib/sitemap.js` from meta.js / guides.js / posts.js (`updated` fields); `scripts/sitemap-check.mjs` says "Sitemap OK".
- Legal pages: /conditions/, /confidentialite/, /remboursement/, /informations-editeur/ are noindex and out of the sitemap.

## Prix multi-écrans et revendeur (main session, Dec 21 2026, owner's rule)
- Choice: 2 écrans = 1,6 x the 1-écran price, 3 écrans = 2 x (was x1,8 / x3). 12 mois: 59,99 / 95,98 / 119,98 €; 6 mois: 44,99 / 71,98 / 89,98 €; 3 mois: 29,99 / 47,98 / 59,98 €.
- Why: published French seller prices (Dec 21 2026, 5-7 sellers): 12 months 3 screens median 99,99 € (80-140 €), median factors x1,61 and x2,15. The old x3 (179,97 €) was far above the market. Owner's rule: 3 screens may not cost less than 2 x one screen (119,98 €), so x2 is the lowest allowed and stays within the market range.
- Revendeur: no French seller publishes clear euro reseller prices, so the page shows the credit packs (120 to 600) only, with the WhatsApp button "Contactez-nous pour le tarif revendeur". The 399-1 999 € figures written by the builder were removed (invented).

## Dec 21 2026 focus keyword fix (FOCUS-KEYWORD-RULES.md, main session request)
- Title pattern (MARKETING-DNA §6): focus keyword first, then a euro or savings hook or the page's true promise, then " – Osiris IPTV" at the end (en dash). Every number in a title, H1 or meta is in the page body (SEO-SPEC §3b.7).
- Keywords rewritten in natural French (keyword-map.md): /tarifs/ "prix de l’abonnement IPTV", /faq/ "questions fréquentes sur l’IPTV", /blog/ "conseils sur l’abonnement IPTV", the three posts "coût des abonnements streaming", "résilier un abonnement TV", "frais cachés d’un abonnement IPTV".
- Placements: keyword in H1, first 100 words, one H2, closing section and meta on every page; hero alt of / mentions the abonnement IPTV; /tarifs/ got a small cinema photo (tuile-2) at the top so its first image alt carries the keyword. Guides: new fields stepsH2, captionKw and closing in guides.js (one H2, table caption and closing sentence per device, each with its own wording).
- Anchors: at most one anchor equal to the keyword per target, the others are longer variants (internal-links.md, last section). Hub links read "installation d’IPTV sur <appareil>".
- Gate: qa-check, design-check, seo-review (no flags), fingerprint, sitemap OK; Lighthouse home perf 99 / SEO 100 / a11y 100. BEFORE-AFTER.md lists every title and H1 before and after. Not pushed.
