# Referral Solutions Hub

Member hub for BNI Referral Solutions (Pasadena): meeting details, chapter calendar, power teams, chapter roster with one-click "email the whole chapter", networking ribbons, new-member onboarding, the 2026 4-Star Networker path, quick access links, and a BNI cheat sheet.

## Files

- `index.html`: the lock screen plus the whole hub, encrypted with the chapter password (Tailwind + Lucide from CDN, no build step)
- `manifest.webmanifest`, `sw.js`, `icons/`: what makes the hub installable as an app and able to open offline
- `images/chapter-group-photo.jpg`: hero photo. **Add this file**; the Canva image reference couldn't be carried over.
- `.nojekyll`: tells GitHub Pages to serve files as-is

## Installing the app

Open the hub link, then:

- **iPhone / iPad:** in Safari, tap Share, then Add to Home Screen.
- **Android, or Chrome / Edge on a computer:** tap *Install the app* on the lock screen.

Enter the password once inside the app and leave "Keep me signed in" checked. The password is then saved on that device until you use "Sign out of this device" at the bottom of the hub, or until the chapter password changes.
The app picks up hub updates by itself: when it is opened, when someone comes back to it, and every 5 minutes while it is on screen. It spots a new version by the `s` value in the `const D=` line, so always encrypt with a new random salt.

## Publishing

Merging to `main` publishes to both addresses within about a minute:

- **https://referral-solutions-hub.vercel.app** (main address, Vercel project `referral-solutions-hub`)
- https://oliviathaipersonal.github.io/referral-solutions-hub/ (original address, GitHub Pages; forwards to the main address, so keep Pages turned on)

## Editing

The hub content is encrypted inside the `const D=` line of `index.html`, so it can't be edited by hand on GitHub. To change it, decrypt that line with the password, edit, re-encrypt, and replace only that line. Leave the rest of the file alone: it is the lock screen and app setup.

Inside the hub, each screen is a `.pane` grouped under one of five tabs (Home, Calendar, Members, Training, Links). The address picks the screen, for example `#/roster` or `#/open-seats`, so any screen can be linked to directly.
