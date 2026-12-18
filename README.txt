JONNIE'S CUTZ — PREMIUM WEBSITE REDESIGN

Contents:
- index.html: redesigned responsive website
- style.css: premium black/cream/gold styling
- script.js: navigation, reveal effects, gallery lightbox
- booking.js: Supabase + EmailJS appointment system
- assets/: add your own photos/videos here if desired

IMPORTANT:
This version retains the live booking configuration and RPC names found in your current public booking.js:
- Supabase get_available_slots and create_booking
- 20 bookings per day
- one booking per barber/time slot
- Abossey Okai: Godwin, Agbeshie
- Zongo Market: Albert Korley, Kekeli, Rabi (Braider), Jonnie
- EmailJS business and customer notifications

Hours: Mon–Fri 9AM–8PM; Sat–Sun 2PM–8PM.
Shared 30-minute availability is enforced by your existing Supabase functions.

To deploy:
1. Download and extract this ZIP.
2. Upload index.html, style.css, script.js, booking.js and assets folder to the root of your JC GitHub repository.
3. Keep the Supabase and EmailJS script includes in index.html.
4. Test booking on the live site with a future date before announcing the redesign.

The design uses remote Unsplash images as temporary visual assets. Replace them with your own shop photos for the strongest result.
