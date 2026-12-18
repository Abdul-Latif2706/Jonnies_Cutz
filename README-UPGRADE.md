# Jonnie's Cutz — Premium Website Upgrade

This upgrade is based on the original Jonnie's Cutz project. It retains the original business copy, service menus and prices, images, gallery videos, Supabase booking integration, and the existing admin portal.

## Deploy
1. Extract the ZIP.
2. Upload the contents of the `JC` folder to the root of your GitHub Pages repository (or your hosting site's public web folder).
3. Keep the `images` and `videos` folders alongside `index.html`.
4. Open `index.html` on your published domain and test the booking form, branch/barber selection, available slots, and confirmation emails.
5. The admin portal remains at `admin/login.html`.

## What changed
- Added responsive navigation and prominent appointment calls to action.
- Added SEO/social metadata and a favicon.
- Applied a premium black, warm-gold and editorial visual design across the existing sections.
- Removed duplicate library/script loading and removed the legacy competing EmailJS submit handler from `script.js`; `booking.js` remains responsible for booking, Supabase and EmailJS notifications.
- Excluded Visual Studio workspace files (`.vs`) from the deployment package.

## Important
The admin portal files (`admin/login.html`, `admin/dashboard.html`, `admin/admin.js`, `admin/admin.css`) are included unchanged. The booking system still relies on the existing Supabase project and EmailJS configuration already present in `booking.js`. Do not publish private service-role keys or administrator passwords in frontend files.
