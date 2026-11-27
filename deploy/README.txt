KARUN TECHNOLOGIES INC. — WEBSITE (ready to upload)
====================================================

WHAT THIS FOLDER IS
-------------------
This is the finished, static website. It is what you upload to your host.
Do not upload the project source (.astro files under src/) — browsers cannot
run those.

index.html is the home page. Put this folder's contents into your web root
(public_html / www / httpdocs) and open your domain — the site loads.

FOLDER CONTENTS
---------------
index.html            the home page
thank-you.html        confirmation page shown after the contact form
favicon.png           browser tab icon
apple-touch-icon.png  iOS home-screen icon
_astro/               CSS, logo and every WebP photo
fonts/                Sora + Inter webfonts
images/               social-share preview image (og-image)

IMPORTANT: _astro/, fonts/ and images/ must sit next to index.html with their
names and structure unchanged, otherwise the site appears unstyled.

HOW TO UPLOAD
-------------
Option 1 — cPanel / File Manager
  1. Open File Manager and go to public_html
  2. Upload karun-website-upload.zip
  3. Right-click the zip -> Extract
  4. Confirm index.html sits directly inside public_html (not in a sub-folder)
  5. Open your domain

Option 2 — FTP
  Upload the contents of this folder into public_html using FileZilla or similar.
  Use Binary transfer mode.

Option 3 — Sub-folder
  Drop the whole folder into public_html/karun/ to serve the site at
  yourdomain.com/karun/. All paths are relative, so this works unchanged.

CONTACT FORM
------------
No email addresses are listed on the page. A visitor fills in the form and
presses "Send inquiry"; the browser then opens their mail app with a complete,
pre-addressed message to:

    vandad.talimi@karuntechnologies.com

They only need to press Send in their own mail client.

The only address published on the site is info@karuntechnologies.com, shown in
the Contact section and footer as the point of contact for further information.

NOTE ON SERVER-SIDE DELIVERY
Contact forms on static HTML sites cannot send mail on their own — that needs a
script on the server. To have submissions arrive automatically without relying
on the visitor's mail app, use one of these and keep the same fields:
  - Netlify Forms (works with no code if you deploy there)
  - A PHP/Node handler on your host that emails vandad.talimi@karuntechnologies.com
Please ask if you would like this wired up.

OTHER NOTES
-----------
- All links and asset paths are relative: the site works at a domain root, in a
  sub-folder, and even when index.html is opened straight from disk.
- Enable SSL/HTTPS on the host (Let's Encrypt is free).
- To rebuild after content changes: run `npm run build` in the project root,
  then re-upload the contents of the `dist` folder.

TROUBLESHOOTING
---------------
Blank page / no styling .... _astro folder missing or renamed
403 / 404 .................. index.html is inside an extra sub-folder
Wrong fonts ................ fonts folder missing
Missing images ............. _astro folder uploaded incompletely
