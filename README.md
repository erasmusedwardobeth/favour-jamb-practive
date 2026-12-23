# Favour JAMB Practice

Offline-capable static CBT practice application for the 2027 UTME.

## Features
- Local candidate registration and sign-in (password hashes; browser-local account)
- English, Literature, Government, CRS and Civic Education practice
- Standalone 200-item Wounds to Wings practice bank
- Timed CBT interface, question palette, answer marking and automatic submission
- Automatic attempt records with score and correct/incorrect/unanswered question IDs
- Offline cache through a service worker

## Development
Run `node build.js`; deploy the generated `dist` directory on Vercel.

Practice accounts and records are stored in the browser's local storage and do not sync between devices. The question banks are practice material, not official JAMB past questions.
