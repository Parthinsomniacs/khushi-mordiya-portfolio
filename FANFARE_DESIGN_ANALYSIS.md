# Fanfare Design Analysis (`fanfare-ee1948.webflow.io`)

## 1. Visual & Typography System
- **Template**: *Fanfare* — Brand, Web & Motion Studio aesthetic.
- **Primary Font**: `Host Grotesk` (`400`, `500`), clean Swiss editorial grotesk.
- **Text Motion**: `.text-rise` masked line-by-line vertical reveals (`LineReveal`), `prefers-reduced-motion` compliant.
- **Motion Stack (Reference)**: GSAP `3.15.0`, `SplitText`, `ScrollTrigger`, `CustomEase` (implemented in our project using lightweight Pure CSS Modules: `LineReveal` & `ImageReveal`).

## 2. Section Architecture
1. **Preloader (`is-stack`)**: Stacked card wipe transition on initial page load.
2. **Hero + Pinned Showreel**: Editorial hero with scroll-dash indicator, pulsing dot, and pinned showreel.
3. **Studio / Manifesto (`manifesto_stats`)**: Orange dot + square portrait on the left, editorial bio on the right, and 3-column metrics (`stat_line`) below.
4. **Selected Work (Scroll Lens)**: Scroll-linked work lens (`work lens that follows your scroll`), drifting media (`media_img.is-drift`), and horizontal marquee tracks (`marquee_track`).
5. **Services & Results (`results_stats`)**: Structured services list paired with results metrics.
6. **Testimonials (`testimonial_item`, `testimonial_quote`)**: Minimalist client quotes with reveal transitions.
7. **FAQ (`faq_list`, `faq_line`)**: Hairline-bordered accordion.
8. **Footer**: 4-column layout (`Studio`, `Index`, `Social`, `Newsletter`), oversized wordmark (`footer_wordmark text-rise`), and bottom bar with `Back to top` round button.
