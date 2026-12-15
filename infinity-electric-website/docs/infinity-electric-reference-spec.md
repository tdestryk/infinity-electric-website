# Infinity Electric — Reference Homepage Specification

## Purpose and scope

Prepare a build handoff for a new Infinity Electric website that follows the layout and interaction patterns of the reference homepage at `https://summitelectricalsolutions.com/`. This is a specification only: no website UI, business content, assets, or functionality have been implemented in this project.

The supplied screen recording is about six seconds long and visibly shows the desktop header, hero, beginning of the introduction section, the Service Area dropdown, a lead form area, and the four-card featured-services section. To inventory beyond the recorded portion, the live public homepage was also inspected. The reference's company name, logo, phone number, location, copy, reviews, legal text, social profiles, metrics, and claims belong to Summit Electrical Solutions and must not be carried over as Infinity Electric facts. Replace them with verified Infinity Electric information.

## Page structure, top to bottom

1. **Global header / primary navigation**
   - White horizontal bar; logo at left; navigation centered; phone-call prompt and large tap/click-to-call number at right.
   - Menu items: Home; Services (dropdown); Service Area (dropdown); About (dropdown); Contact (dropdown).
   - Header remains visible while scrolling in the captured view. On small screens, use an accessible collapsed menu and keep the call action easy to reach.
   - Reference Services menu has: Emergency Service, Residential, Commercial, Ceiling Fans, Electrical Inspections, Electric Panel Upgrade, Generators, Hot Tub & Pool Wiring, LED Lighting, Smart Home Devices, Smoke & Carbon Detectors, Surge Protection, EV Charger Installation, Light Switches, Circuit Breakers, Outlets.
   - Reference Service Area menu has: Gillette, Hulett, Moorcroft, Newcastle, Pine Haven, Sundance, Upton, Wright. These are reference locations only; replace with Infinity Electric's actual service territory.
   - About menu: About Us, Blog. Contact menu: Contact Us, Financing. These are navigational link groups; only build destinations Infinity Electric actually wants to support.
   - On the desktop reference, menu controls show a down chevron and reveal a white dropdown list. The captured Service Area dropdown appears directly below its trigger.

2. **Hero banner**
   - Large full-width electrician/home-interior photograph with a dark overlay; left-aligned white typography and blue Contact Us button.
   - Small uppercase business name above a much larger primary headline. Reference headline: “Licensed electrician services in Gillette WY – your trusted electrical company.”
   - The button leads to/contact section. Use a new Infinity Electric image/logo and write new location-specific copy after verifying service territory.

3. **Expert installation and repairs introduction**
   - White section in a two-column layout: electrician-at-work photograph on the left, headline and two short paragraphs on the right, followed by an About Us link/button.
   - Reference describes troubleshooting, LED lighting, new projects, safe/reliable work for residential and commercial customers.

4. **Why choose us + lead form**
   - Company-trust section with a heading, two credibility paragraphs, and an About Us CTA. Reference states 35+ years' experience, punctuality, clear pricing, local ownership, emergency availability, and financing. Treat every one of these as claims requiring Infinity Electric confirmation; do not repeat by default.
   - A contact/quote form is adjacent or paired with this content. Fields: required Name, required Phone, required Email, required “How can we help?” message. There is also a distinct opt-in checkbox for SMS customer-care/marketing messages and associated disclosure and Privacy Policy link, followed by Submit.
   - Preserve separate, unbundled affirmative SMS consent; do not pre-check it. Use legally reviewed company-specific disclosure and privacy terms. Form needs visible labels, required-state validation, server-side validation, a clear success/error result, and a real destination/integration selected by the project owner. Do not imply form delivery works until wired to a service.

5. **Featured electrical services**
   - Pale cool-gray/lavender-tinted full-width background with a centered large uppercase heading: “Some of our top-rated electrical services.”
   - Four equal white cards on desktop, each with a centered blue icon, bold title, and centered short description. Reference cards:
     - Residential Wiring — expert home service and code-compliant installations.
     - Commercial Projects — solutions to keep businesses running.
     - Rural Electrical — support for surrounding rural communities.
     - Backup Generators — installations for outage resilience.
   - Cards appear clickable in the reference. Confirm whether each should link to a service detail route or contact section for Infinity Electric.

6. **Contact prompt strip**
   - Short, prominent callout heading “Have electrical questions?” with Contact Us CTA. Use the same contact destination as hero unless the company wants a separate contact page.

7. **Service territory / proof section**
   - Heading announcing the service region; a map/visual on one side and two compact credibility metrics such as completed projects and satisfied clients on the other. The live page's accessibility text does not expose the actual values. Do not invent values; omit until verified. Any map or service-area claims need real locations.

8. **FAQ + rating/review area**
   - FAQ heading with expandable questions. Reference questions: Estimates; Large service area; We offer financing; We offer emergency services; 35+ years combined experience. The reference displays an answer for Estimates (“Let us know if you have a project you’d like us to take a look at and we’d be more than happy to give an estimate.”); other FAQ headings are collapsed in the observed accessibility snapshot. Write/confirm Infinity Electric answers and avoid unverified financing, emergency, or years-of-experience claims.
   - Adjacent/nearby Google review presentation: “Excellent,” five stars, review count (reference says 179), Google mark, and a review carousel with Previous review / Next review controls. The reference contains attributed customer names, profile photos, review bodies, and Google marks. Do not reuse their testimonials, names, photos, star summary, or count. Connect approved Infinity Electric reviews from an authorized source, or omit this module until real reviews and permission are available.
   - Carousel controls must work by keyboard and have accessible labels; provide a sensible reduced-motion behavior.

9. **Bottom conversion section**
   - Two-column section. Left side: heading “When you need a pro call [company]”; concise invitation; two value props: Dependable service (“Each job is finished on time and on budget.”) and Reliable scheduling (“We show up on time and ready to work on the scheduled day.”). Treat guarantees as requiring confirmation, and soften/remove if not supportable.
   - Right side: second contact form with the same fields, consent and submit behavior as the earlier form. The reference has two forms on the same homepage.

10. **Footer**
    - “Work with us today!” strapline and company logo.
    - Three contact columns: Phone (tel link), Email (mailto link), Address (map/directions link).
    - Legal links: Privacy Policy, Terms of Service, Cookie Policy; copyright line; designer credit; social icon links. Replace all destinations and copyright/company identity with Infinity Electric's verified information. Include only social channels that exist.

## Visual and responsive direction

- **Infinity Electric logo supplied:** [WW Logo Colored.png](https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WW%20Logo%20Colored-xocjeCiSdEDfb4BX9kOTbQSj9PIgYG.png). Use this supplied source URL for the logo asset. It is a bold, ornamental vintage wordmark on black, with vivid electric-purple lettering and outline plus a sharp lime-green lightning bolt.
- **Brand palette derived from the logo:** electric purple (approximately `#8B00E8`) as the primary brand color; vivid lime (approximately `#8CF000`) as the secondary accent; near-black (`#080808`) for dark surfaces; white (`#FFFFFF`) and cool light gray (`#F2F2F5`) as neutrals. Keep to these five colors, adjusting exact values from the original image during implementation if needed. Maintain readable contrast; use purple/black for strong text contrast and reserve lime for accents, lightning motifs, highlights, and controls where contrast is sufficient.
- Use a dark, high-contrast identity rather than the reference site's blue-and-white branding. The supplied logo is visually detailed, so keep supporting layouts quiet and legible; use it at a size where the ornate wordmark remains readable and do not recolor or distort it. The reference's local-contractor layout and interaction patterns can remain, recolored to Infinity Electric's palette.
- Type in the reference uses a condensed, heavy uppercase display face for large headings and a straightforward sans-serif body face. Recreate the hierarchy with no more than two font families; ensure headings remain legible and body copy is at least 14px.
- Keep the broad order and contrast of sections, and use Infinity Electric's supplied logo and approved photography. Do not use Summit's logo, photographs, icon assets, or distinctive identity as Infinity Electric's assets.
- Desktop reference: wide centered content, horizontal navigation, split image/text sections, four service cards in a row. Mobile adaptation should stack split sections, collapse the navigation, reduce card columns to one, and keep forms, consent copy, phone links, accordion controls, and carousel controls usable without horizontal scrolling.
- Follow semantic headings/landmarks, real buttons and links, keyboard-accessible dropdowns/accordions/carousels, visible focus states, adequate color contrast, descriptive image alt text, and reduced-motion preferences.

## Interaction and implementation checklist

- Navigation: home route; dropdowns open/close and link to valid Infinity Electric pages; mobile menu toggle; persistent/easy-to-find click-to-call action.
- CTAs: hero Contact Us, About Us links, question callout, and bottom conversion section route to a real contact action.
- Forms: two instances on homepage, labels and required validation, optional separate SMS consent, privacy link, submission feedback, spam protection/server-side validation, and agreed delivery/storage path. Make no promise of database/email behavior until the integration is chosen and connected.
- FAQ: expandable/collapsible question rows, with state indicated to assistive technology.
- Reviews: previous/next controls navigate real approved reviews; show attribution and star count only when sourced/verified.
- Footer: tel, mailto, address/map, policy, and social links all resolve correctly.

## Infinity Electric facts/assets to collect before implementation

- Official legal/display name, logo files, colors, preferred typography, and approved photography.
- Main service city/state, exact service territory, business address (if public), phone, and monitored email.
- The actual service catalog and which services deserve featured cards and detail pages.
- Confirmed license/insurance details, years in business/experience, emergency availability, financing terms, guarantees, completed-job/customer numbers, and any other claims.
- Approved customer reviews / source and permissions; current rating and count if published.
- Contact-form recipient/delivery workflow, privacy policy, terms, cookie policy, and SMS program/consent language if SMS marketing is desired.
- About/blog/financing/detail routes and real social profiles to include.

## Sources and limits

- Supplied reference recording: `Screen Recording 2026-12-10 at 9.47.22 PM.mov` (approximately six seconds; top of homepage and a brief scroll through featured services).
- Additional whole-homepage inventory: live public reference `https://summitelectricalsolutions.com/`, inspected for content hierarchy, navigation destinations, forms, FAQ headings, review module, CTA, and footer.
- The live site was observed as it appeared during inspection; details may change. This spec intentionally separates structural patterns from facts that must belong to Infinity Electric.
