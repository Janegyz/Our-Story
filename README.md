# Jun Yong ♥ Jane — Our Couple Website 💗

Open `index.html` in any browser to view the site. No build steps needed.

## What's inside

- **Hero** — names + live counter of days/hours/minutes since 30 Oct 2025
- **100% couple** — the 87 + 13 = 100 math
- **Our story** — known since 7, the 3 AM phone call, together at 19
- **Milestones** — Valentine's, first beach, first anniversary, first trip, first Christmas (with your photos, in order)
- **Moments book** — click the photo (or arrows / keyboard) to turn the page through all 47 photos
- **Letters** — both of you can leave messages (emoji + 中文 welcome), with quick-pick love messages

## Enabling email notifications (one-time, ~5 minutes)

Letters are always saved in the browser. To also send them by email to
janegohyizing@gmail.com and junyonglow@gmail.com, the site needs a free
email-sending service (a plain website can't send email by itself).

The site is already wired for **EmailJS** (free, no server, 200 emails/month):

1. Go to https://www.emailjs.com and create a free account.
2. **Email Services** → Add New Service → connect your Gmail → note the **Service ID** (e.g. `service_xxxxxxx`).
3. **Email Templates** → Create New Template with these variables in the body:
   - `{{from_name}}` wrote to `{{to_name}}`: `{{message}}`
   - Set the template's **To Email** to: `janegohyizing@gmail.com, junyonglow@gmail.com`
   - Note the **Template ID** (e.g. `template_xxxxxxx`).
4. **Account** → copy your **Public Key**.
5. Open `script.js`, find the `EMAILJS` block near the top of the Letters section, and fill in:
   ```js
   const EMAILJS = {
     serviceId: "service_xxxxxxx",
     templateId: "template_xxxxxxx",
     publicKey: "your_public_key",
   };
   ```
6. Save, refresh the page — the button will now say "sent to both inboxes".

## Personalizing

- Milestone captions & story text: edit `index.html`.
- Moment captions: edit the `MOMENTS` list at the top of `script.js`.
- Colors: edit the CSS variables at the top of `style.css`.
- Photos: `images/milestones/` and `images/moments/` (all 47 photos from your Love folder).
