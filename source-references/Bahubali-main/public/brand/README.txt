BRAND ASSETS
============

Drop the official Baahubali logo in this folder as:

    logo.svg        (preferred — vector, crisp at any size)
    or logo.png     (transparent PNG)

Then open  src/components/hero/Navbar.tsx  and replace the wordmark block:

    <span className="hero-brand__mark" aria-hidden="true" />
    <span className="hero-brand__word">Baahubali</span>

with:

    <img src="/brand/logo.svg" alt="Baahubali" className="hero-brand__logo" />

(A `.hero-brand__logo { height: 26px; width: auto; }` rule can be added to
globals.css to size it.)

Until then, an elegant typographic wordmark stands in — nothing is missing,
the experience is fully functional.


OTHER ASSETS STILL TO COME (referenced in the brief, not yet uploaded)
----------------------------------------------------------------------
- Official trailer
- High-resolution posters
- Character artwork / transparent PNGs
- Background artwork
- Typography assets
- Dedicated audio / soundtrack

None are required for the Hero. They'll matter for later phases and drop in
cleanly under /public.
