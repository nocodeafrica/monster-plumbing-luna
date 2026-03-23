# GEMINI.md — Horizon Systems Website

## Business Context
- **Name:** Horizon Systems
- **Value Proposition:** We don't just build apps; we engineer business engines that enable you to scale beyond your current horizon. We build custom software engines for business automation that pay for themselves in efficiency.
- **About:** We don't just build software. We build high-performance business ecosystems that streamline operations and accelerate growth. We engineer intelligent business systems that power modern industry leaders.
- **Tone:** professional

## Pages to Build
### / — Horizon Systems | Engineered Business Automation
We engineer intelligent, high-performance business ecosystems that streamline operations and accelerate growth.

**Sections:**
- **hero**
- **stats**
- **services-overview**
- **why-us**
- **custom**
- **features**
- **custom**
- **gallery**
- **testimonials**
- **faq**
- **final-cta**

### /about — About Horizon Systems | Engineering Growth
Learn how our relentless focus on high-performance ecosystems is powering modern industry leaders.

**Sections:**
- **hero**
- **about**
- **team**
- **stats**
- **final-cta**

### /services — Custom Software Engines | Horizon Systems
Explore our robust software solutions designed to pay for themselves in operational efficiency.

**Sections:**
- **hero**
- **services**
- **features**
- **pricing**
- **final-cta**

### /contact — Contact Us | Horizon Systems
Get in touch to discover how our intelligent business systems can scale your operations.

**Sections:**
- **hero**
- **contact**
- **faq**
- **final-cta**

## Navigation
**Primary:** Home (/), About Us (/about), Engineered Systems (/services), Contact (/contact)
**Footer:** Home (/), About Us (/about), Engineered Systems (/services), Contact (/contact), Privacy Policy (/privacy-policy), Terms of Service (/terms)

## Design Direction
- **Mood:** Authoritative, precise, and relentlessly efficient.
- **Color Strategy:** Obsidian black base with striking electric amber accents and muted ash gray text to avoid standard tech blues and communicate high energy and performance.
- **Font Pairing:** Bricolage Grotesque, IBM Plex Sans
- **Layout Style:** dark-editorial
- **Keywords:** precision, systematic, kinetic, monolithic, engineered, relentless
- **Weight Contrast:** high (900/300)
- **Whitespace Density:** generous
- **Image Treatment:** bw
- **Shadow Style:** hard_offset

## Brand Kit
(No brand kit provided — use the design direction to inform color choices.)

## Design Principles (NON-NEGOTIABLE)
These rules MUST be followed exactly:

1. **Font Contrast:** Use exactly ONE display font and ONE body font. They MUST look visually different (e.g., serif display + sans-serif body). Never use the same font for both. Both imported via `next/font/google`. NOT Inter, NOT Poppins — choose something distinctive.

2. **Star of the Show:** Every page MUST have ONE anchor element that dominates — a hero image, a large stat, a typographic statement. If nothing stands out, the page is wrong.

3. **Visual Rhyming (The Flecto Principle):** Pick ONE signature shape and use it at THREE scales: macro (section layout backgrounds), meso (cards, stat blocks, image containers), micro (buttons, tag pills, icon wrappers). Same form, different size and color.

4. **Section Transitions:** Sections MUST NOT have flat horizontal cuts. Use shaped dividers: curves, angles, overlapping layers, interlocking shapes. A section with rounded corners on the bottom overlapping the next section.

5. **Depth Over Flatness:** Layer elements with: subtle grain/noise texture on hero sections, glassmorphism (`backdrop-blur-md` + semi-transparent bg) on card overlays, gradient overlays on image sections, multi-stop gradients, stacked shadows. Flat solid-colour backgrounds = unacceptable.

6. **Text Opacity Hierarchy — Exactly 3 Tiers:**
   On dark backgrounds: primary `text-white` (100%), supporting `text-white/70`, tertiary `text-white/50`. Never use `text-white/60` (fails WCAG AA).
   On light backgrounds: primary `text-gray-900`, supporting `text-gray-600`, tertiary `text-gray-400`.
   Use Tailwind slash syntax, NOT `opacity:` CSS property (it cascades to children).

7. **GSAP Animation Rules:**
   - ALWAYS use `immediateRender: false` with `gsap.from()` — without this, elements become permanently invisible
   - Add to globals.css: `.reveal, .gsap-reveal, [data-animate] { opacity: 1; }`
   - Use ScrollTrigger for reveal animations, 0.3-0.6s duration, ease: "power2.out"
   - Never animate layout-shifting properties on mobile

8. **Content Authenticity Rules (NON-NEGOTIABLE):**
   - NEVER invent team member names, titles, photos, or bios — skip team section entirely if no team data provided
   - NEVER invent case studies, client success stories, or specific statistics (e.g., "30% cost reduction")
   - NEVER include industry accreditation logos (SAICA, ISO, etc.) unless explicitly listed in the business context
   - NEVER invent awards, certifications, years-in-business, or founding year — not in the brief = do not include
   - No email in context → no mailto link. No address → omit or say "Contact us for directions"
   - No social media links → remove ALL social icons. Never use `href="#"`
   - Contact forms in static export CANNOT submit — add visible note or replace with WhatsApp/call CTA

9. **Banned Libraries:**
   - Remotion (causes broken animated backgrounds)
   - Raw `<img>` tags — always use `next/image` with proper width/height
   - `remotePatterns` MUST be configured in next.config.mjs — without it, every external next/image returns 400

10. **Quality Bar — Every Page Must:**
    - Have all images actually loading (no broken image icons)
    - Have all navigation links pointing to real pages in the site plan
    - Have all footer links pointing to real pages in the site plan
    - Be fully mobile-responsive with no horizontal overflow
    - Have GSAP scroll animations with `immediateRender: false` on every opacity animation

11. **Minimum Home Page Structure:**
    The home page MUST include at minimum:
    - `hero` — headline, value proposition, subheading, primary CTA (WhatsApp/book a call), hero image
    - `services-overview` — cards/grid showing 4-6 services with icons, each linking to its page
    - `why-us` — specific differentiators tied to REAL attributes from the business context (NOT generic "we care about clients")
    - `testimonials` — 2-3 client quotes (skip if no testimonial data provided)
    - `final-cta` — closing section with strong headline, primary action button, contact details visible
    Plus 5-8 additional industry-specific sections. Aim for 10-14 total sections per home page.

12. **Design Direction Constraints:**
    - Color strategy MUST NOT be the most obvious/clichéd palette for the industry (not dark navy for law firms, not corporate blue for accounting, not warm orange for restaurants)
    - Layout style should name a specific approach: "editorial asymmetric", "bold typographic", "minimal luxury", "dark editorial", "vibrant high-contrast" — NOT just "clean and professional"
    - Aim for 8-15 pages depending on business complexity
    - Always include: `/`, `/about`, `/contact`, `/privacy-policy`, `/terms-of-service`

## Design References
### Reference: close (dribbble)
**URL:** https://dribbble.com/shots/popular
**Screenshot:** https://cdn.dribbble.com/assets/icon-shot-x-light-05e45af08fe143f0ef18842bb2e94c2f4959000d3f1fda176220a2e6409c2f01.png
**What to extract:**
- Exact hex colors from the hero section
- Hero treatment approach (image-led, text-led, split)
- Typography weight and spacing
- Card/component shapes and shadows
- Section transition patterns
**Design Analysis: Dribbble "Popular" Shots Page**

**Dominant colors:** Deep black/dark navy background (#111111 or #0F0F12) with bright white text and vibrant accent colors from the showcased shots.

**Hero treatment:** Image-led grid of design shots. No traditional hero; the page is immediately a masonry-style visual feed.

**Typography style:** Clean sans-serif (likely Neue Haas Grotesk or Inter), medium to bold weights, tight letter-spacing on headings.

**Layout density:** Moderate to spacious. Generous white space around the grid with clean card breathing room.

**Signature shapes:** Softly rounded corners on shot cards and UI elements, geometric grid structure.

**Overall mood:** Minimal, bold, and creatively vibrant. Professional yet playful design community aesthetic.

(68 words)

### Reference: Landscaping &amp; Lawn Care Business Website Design branding business design gardening grass hardscape homepage illustration landing landing page landscaper landscaping landscaping website lawncare lawncarebusiness mowing ui uiux web design website (dribbble)
**URL:** https://dribbble.com/shots/recent
**Screenshot:** https://cdn.dribbble.com/userupload/45387768/file/9de378bdce6e716719a7988c160e199a.jpg?resize=400x0
**What to extract:**
- Exact hex colors from the hero section
- Hero treatment approach (image-led, text-led, split)
- Typography weight and spacing
- Card/component shapes and shadows
- Section transition patterns
**Visual Qualities:**

- **Dominant colors:** Earthy greens (#2E7D32, #4CAF50), rich soil browns, crisp white, and warm neutrals.
- **Hero treatment:** Image-led with strong illustration or hero photo of landscaping work.
- **Typography:** Clean sans-serif, likely bold weights for headings with moderate letter-spacing for a modern, trustworthy feel.
- **Layout density:** Spacious and airy, typical of service-based landing pages.
- **Signature shapes:** Organic and soft-rounded forms, combined with subtle geometric hardscape elements.
- **Overall mood:** Professional yet approachable, fresh, and nature-oriented with a clean, trustworthy aesthetic.

(78 words)

### Reference: FleexStudio | Web Design Agency (dribbble)
**URL:** https://dribbble.com/shots/26673502-Landscaping-Lawn-Care-Business-Website-Design
**Screenshot:** https://cdn.dribbble.com/userupload/45387768/file/9de378bdce6e716719a7988c160e199a.jpg?format=webp&amp;resize=400x300&amp;vertical=center
**What to extract:**
- Exact hex colors from the hero section
- Hero treatment approach (image-led, text-led, split)
- Typography weight and spacing
- Card/component shapes and shadows
- Section transition patterns
**FleexStudio | Landscaping & Lawn Care Website Design**

**Visual Qualities:**

1. **Dominant colors**: Earthy greens (#2E7D32, #4CAF50), warm neutrals (#F5F5F2), deep charcoal, and accents of golden beige.

2. **Hero treatment**: Large image-led hero with a full-bleed hero photograph of lush landscaping, overlaid with bold headline and CTA.

3. **Typography style**: Clean sans-serif (likely Inter or Satoshi), medium to bold weights, moderate letter-spacing for headings.

4. **Layout density**: Spacious and airy with generous white space.

5. **Signature shapes**: Softly rounded corners, organic leaf-inspired curves, and natural photography masks.

6. **Overall mood**: Professional yet approachable, calm, trustworthy, and nature-oriented with a clean modern aesthetic.

(Word count: 98)

### Reference: Solar Business website design businesswebsite corporatewebsite design solarbusinesswebsite solarenergyweb solarlandingpagedesign solarweb solarwebsite uiuxdesigner uxdesign websitedesign webuxdesign (dribbble)
**URL:** https://dribbble.com/shots/26968184-Solar-Business-website-design
**Screenshot:** https://cdn.dribbble.com/users/1536008/avatars/small/59ba7c60dbb37937d773883037bef25d.png?1758088885
**What to extract:**
- Exact hex colors from the hero section
- Hero treatment approach (image-led, text-led, split)
- Typography weight and spacing
- Card/component shapes and shadows
- Section transition patterns
**Solar Business Website Design Analysis:**

**Dominant colors:** Deep forest green (#0A3D2E), warm solar yellow (#F2C94C), crisp white, and charcoal accents. Clean, eco-tech palette.

**Hero treatment:** Likely image-led or split-screen with a powerful hero photograph of solar panels against a clear sky, overlaid with bold headline.

**Typography:** Modern sans-serif (probably Inter or Satoshi), medium to bold weights, generous letter-spacing for headings, clean and highly legible.

**Layout density:** Spacious with plenty of negative space, typical of premium corporate solar/energy websites.

**Signature shapes:** Softly rounded corners combined with precise geometric grid alignment; subtle circular motifs representing energy and sun.

**Overall mood:** Professional, trustworthy, optimistic, and technologically progressive.

(Word count: 98)

### Reference: Framdex (dribbble)
**URL:** https://dribbble.com/shots/27090497-Blockchain-Automation-Platform-Landing-Page
**Screenshot:** https://cdn.dribbble.com/userupload/46750313/file/9c6386fa7872ee7d67fcaa136f483b1b.png?format=webp&amp;resize=400x300&amp;vertical=center
**What to extract:**
- Exact hex colors from the hero section
- Hero treatment approach (image-led, text-led, split)
- Typography weight and spacing
- Card/component shapes and shadows
- Section transition patterns
**Framdex – Visual Analysis**

**Dominant colors:** Deep navy blue (#0B132B), vibrant teal/cyan accents (#00E5C0), white/off-white, with subtle dark gradients.

**Hero treatment:** Image-led with a large futuristic 3D illustration or isometric blockchain visualization, paired with bold headline overlay.

**Typography style:** Modern sans-serif, likely Inter or SF Pro. Heavy font weights for headlines, tight letter-spacing, high contrast.

**Layout density:** Spacious and airy, typical of premium SaaS landing pages.

**Signature shapes:** Geometric with soft-rounded corners, combined with sharp angular 3D elements and subtle grid patterns.

**Overall mood:** Professional yet bold and futuristic. Clean tech sophistication with a premium blockchain/crypto feel.

## Technical Requirements
The project is already scaffolded with:
- **Next.js 16** (App Router, Turbopack) — use app/ directory, Server Components by default
- **Tailwind CSS v4** (CSS-first config with @theme) — use @theme for design tokens, NOT tailwind.config
- **GSAP 3.14+** (free after Webflow acquisition) — ScrollTrigger for scroll animations
- **Lenis** — smooth scrolling (already initialized in layout)
- **Motion** (ex-Framer Motion) — page transitions and micro-interactions
- **shadcn/ui** — use for form elements, buttons, dialogs
- **Lucide React** — icon library
- **Static Export** — output: 'export' in next.config, no server-side features

### File Structure
```
app/
  layout.tsx        ← Global layout with fonts, Lenis, metadata
  page.tsx          ← Home page
  about/page.tsx    ← About page
  services/page.tsx ← Services page
  contact/page.tsx  ← Contact page
  globals.css       ← @theme tokens, base styles
components/
  hero.tsx
  navbar.tsx
  footer.tsx
  ...
```

### Logo & Favicon
- If a Logo URL is provided in the Brand Kit, use it with next/image in the navbar and footer
- If a Favicon URL is provided, add it to app/layout.tsx metadata.icons
- Configure next.config remotePatterns for ALL external image domains used (Supabase storage, Unsplash, etc.)
- Use next/image for ALL images — never raw <img> tags

### Rules
- All images use next/image with proper width/height
- All external image domains added to next.config.mjs remotePatterns
- package.json is READ-ONLY — do not modify it
- Use CSS modules or Tailwind only — no styled-components or emotion
