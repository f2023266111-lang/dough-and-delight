# Dough & Delight — Frontend Demo

A responsive static frontend for the bakery ordering project.

## Run locally
1. Open this folder in VS Code.
2. Use the Live Server extension and open `index.html`.
3. Alternatively, run `npx serve .` in this folder.
4. Open `admin-login.html` to preview the admin login page.

## Admin login demo
- Open the **Admin Login** link in the customer website footer.
- Demo email: `admin@doughanddelight.com`
- Demo password: `Bakery@123`
- This is only a frontend demonstration. The successful login message is not secure authentication and does not open a real dashboard.

## Deploy to Vercel
1. Push this folder to a GitHub repository.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Framework preset: **Other**.
4. Build command: leave blank.
5. Output directory: `.` (root).
6. Click Deploy.

No environment variables are required for this frontend-only demo.

## Current demo behaviour
- Product search and category filters work.
- Product quantity selection works.
- Demo orders and custom cake requests are saved in browser localStorage.
- Tracking codes can retrieve records in the same browser.
- Admin login page validates the displayed demo credentials in browser JavaScript.

## Important limitations
This is a frontend prototype, not the connected production application. localStorage is browser-specific and is not a shared database. The demo admin credentials are visible in the JavaScript source and are not secure. It does not provide real admin authentication, an admin dashboard, real pickup-slot capacity, secure customer records, or cross-device tracking. Connect Supabase Auth and implement Row Level Security / secure server-side admin operations before using it for real customers.
