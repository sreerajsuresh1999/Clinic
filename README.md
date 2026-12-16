# Tag Child Development Center website

A responsive, dependency-free clinic website. Preview it locally or publish its static files to a web host.

The site includes the TAG page (`clinic-profile.html`), a services overview (`services.html`), and dedicated pages for Speech Therapy, Oral Placement Therapy (OPT), Occupational Therapy, non-ABA Behavior Therapy, and Special Education. Service suitability and details can be discussed with the clinic. The home page also includes an accessible keyboard-operable speech topic guide, an illustrative photo gallery with a keyboard-accessible lightbox, an overview of typical first steps, and a WhatsApp inquiry flow.

The child-centered visual theme pairs the supplied teal logo with warm ivory, sky blue, sunshine yellow, mint, and soft coral. Fredoka headings and Nunito body text complement local illustrative photos in softly layered backgrounds and service cards, while the home page highlights communication, everyday skills, confidence, and learning as parts of children's development.

## Services carousels

The home page, TAG page, and services overview use the same accessible, button-free carousel for service cards. It automatically advances every 6.5 seconds, supports touch/trackpad scrolling and keyboard navigation (Left/Right, Home, End), and pauses while hovered or focused, when the page is hidden, or when reduced motion is enabled. Without JavaScript, the cards remain available as a regular grid.

The shared interval is set with `data-autoplay-interval` on each carousel in `index.html`, `clinic-profile.html`, and `services.html` (milliseconds; values below 3000 use a safe default and values above 30000 are capped).

## Service photos

The service photos and softly tinted page backgrounds use illustrative stock images; they do not depict this clinic or its clients. Local copies are used so the pages do not need to fetch images from a third-party host at runtime. The background layers use subtle overlays to keep text readable. Photos are used under the [Unsplash License](https://unsplash.com/license) and [Pexels License](https://www.pexels.com/license/):

- Speech Therapy: [source image](https://images.unsplash.com/photo-1544717305-2782549b5136)
- Oral Placement Therapy: [source image](https://www.pexels.com/photo/man-showing-posters-to-girl-holding-plush-toy-7447271/)
- Occupational Therapy: [source image](https://www.pexels.com/photo/hands-manipulating-putty-for-occupational-therapy-30483024/)
- Behavior Therapy: [source image](https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9)
- Special Education: [source image](https://images.unsplash.com/photo-1509062522246-3755977927d7)

## Preview locally on Windows

1. Open PowerShell in the website folder.
2. Run `python -m http.server 8000`.
3. Visit `http://localhost:8000` in a browser. Use the site navigation to check each service page, contact form, and map/social links.
4. Press `Ctrl+C` in PowerShell to stop the local server.

You can also open `index.html` directly in a browser for a quick visual preview, though a local web server is recommended for testing navigation and browser behavior.

## Deploy to Cloudflare Pages

This is a static site with no build step. For a dashboard drag-and-drop deployment:

1. Create a clean upload folder outside the project, for example `C:\Users\Seeraj\Clinic-site-upload`.
2. Copy the eight HTML pages, `styles.css`, `script.js`, `favicon.svg`, `tag-speech-therapy-logo.png`, and the complete `assets` folder into it, keeping the `assets` folder beside the HTML files. Do not copy `.github` or other project-only files.
3. In the Cloudflare dashboard, open **Workers & Pages**, choose **Create application** > **Get started** > **Drag and drop your files**, then upload the contents of the clean folder and deploy.
4. Open the provided `https://<project-name>.pages.dev` address and test all pages, images, navigation, carousel autoplay and keyboard/touch scrolling, phone/WhatsApp links, and map/social links.

For updates, create a new deployment and upload the updated site files. Cloudflare Direct Upload projects cannot later be converted to Git integration; choose Git integration when creating the project if you want deployments from a connected repository. Cloudflare currently recommends [Workers Static Assets](https://developers.cloudflare.com/workers/static-assets/) for new static asset deployments; use Pages if you specifically want a Pages project.

## Before launch

- Review the clinic name, service descriptions, and page copy across `index.html`, `clinic-profile.html` (TAG page), `services.html`, and the five service pages before launch.
- The clinic mobile number is configured as a tap-to-call link and in the `clinic-whatsapp` meta tag in `index.html`. The contact form opens WhatsApp with a draft; visitors review and choose whether to send it. The site does not store form entries.
- The clinic address is shown on every page with a Google Maps directions link. Confirm the displayed address and map pin before launch.
- Keep the WhatsApp number in international format using digits only, including the country code.
- The `clinic-instagram` meta tag on each page contains the clinic's Instagram profile URL. The footer link redirects to its canonical profile URL.
- Confirm offered services, age groups, session formats, insurance/payment wording, and any required professional or privacy notices with the clinic.
- Update the page title, description, social metadata, and favicon if the clinic's name or branding changes.
- Update the contact-form privacy notice if the messaging workflow changes.

The site intentionally contains no invented clinic address, social account, testimonials, provider credentials, treatment methods beyond the confirmed non-ABA description, or insurance commitments. Social links open third-party sites; no Instagram feed or tracking embed is used.
