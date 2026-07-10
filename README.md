# Tapehouse Studio

A React 18 + Tailwind 3 website for a music studio: hero, services, a booking
form that emails you directly (no backend needed yet), and a placeholder
"Archive" section ready to be wired up to a real backend later for beat/song
downloads.

## Run it locally

```
npm install
npm run dev
```

Then open the local URL Vite prints (usually http://localhost:5173).

## Build for production

```
npm run build
```

Output goes to `dist/` -- upload that folder to any static host (Netlify,
Vercel, GitHub Pages, etc).

## Wire up the booking form to send real emails

The form uses [EmailJS](https://www.emailjs.com) so it can send email
straight from the browser, with no server required.

1. Create a free EmailJS account.
2. Add an Email Service (e.g. connect Gmail) and copy the **Service ID**.
3. Create an Email Template and copy the **Template ID**. Use these variable
   names in the template body so they match the form:
   `{{from_name}}` `{{from_email}}` `{{session_type}}` `{{preferred_date}}`
   `{{preferred_time}}` `{{duration}}` `{{message}}`
4. Copy your **Public Key** from Account -> API Keys.
5. Open `src/components/Booking.jsx` and paste the three values into:
   ```js
   const EMAILJS_SERVICE_ID = 'YOUR_SERVICE_ID'
   const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID'
   const EMAILJS_PUBLIC_KEY = 'YOUR_PUBLIC_KEY'
   ```

Until you do this, the form falls back to opening the visitor's email client
with a pre-filled message, so bookings still come through either way.

## Adding the backend later

When the backend for beat/song downloads is ready, open
`src/components/Beats.jsx` and replace the `placeholderTracks` array with a
`fetch()` call to your API, then map real track data (title, price, preview,
download link) onto the existing card layout.
