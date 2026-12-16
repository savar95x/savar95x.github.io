---
title: "Rivedi privacy policy"
description: "What Rivedi does with your data."
url: "/work/rivedi/privacy/"
layout: article
date: 2026-12-16T20:00:00+05:30
time: "3 min read"
build:
  list: never
---

*Last updated 16 December 2026*

Rivedi is a personal journal app for Android, with an optional web version at
[apps.savar.is-a.dev/rivedi-web](https://apps.savar.is-a.dev/rivedi-web/). It has no servers of its own, no accounts with us, no ads and no
analytics. We (the developer) never receive your journal, your voice memos or anything about you.

## What stays on your phone

Everything you write or record in Rivedi (your diary, thoughts, scores, the lines you keep, voice memos and
settings) is stored on
your phone. It leaves your phone only in the ways below, all of which you turn on yourself.

## Optional: sync with your own Google Drive

If you turn on "Sync with Google Drive", Rivedi asks Google for two permissions:

- **Rivedi's own app folder in your Drive** (`drive.appdata`): a hidden folder that only Rivedi can read or
  write. Rivedi keeps a copy of your journal (titles, watches, thoughts, scores) and your voice memos there, so
  they are backed up and reach your other phones. Things you delete in the app are deleted there too.
  It cannot see any other file in your Drive.
- **Your email address** (`email`): shown in Rivedi's settings so you know which account your memos go to.

Your data goes directly from your phone to your Google account. Rivedi's use of information received from Google
APIs adheres to the [Google API Services User Data Policy](https://developers.google.com/terms/api-services-user-data-policy),
including the Limited Use requirements. You can remove Rivedi's access at any time at
[myaccount.google.com/permissions](https://myaccount.google.com/permissions), and delete the stored memos in
Google Drive on the web under Settings → Manage apps → Rivedi → Delete hidden app data.

## The web version

The web version works only with sync: you sign in with Google, and it asks for the same two permissions as the app
(Rivedi's app folder and your email address). It reads and writes the same files in your Drive, straight from your
browser to Google. Your browser keeps a copy of your journal (in IndexedDB) so the site opens quickly and edits made
offline wait for the next sync, remembers your email address and when you last synced, and keeps Google's sign-in
token only until you close the tab. Signing out ends that sign-in and clears all of this from the browser. The web version doesn't record voice
memos. To find films and shows it contacts the same services listed below, except IMDb and GitHub.

## Other things Rivedi contacts

- **Wikipedia and Wikidata**, with the title you search for, to find films and shows and their details, and
  Wikimedia's servers for poster images.
- **TVmaze**, with the title you search for, to find shows and their posters.
- **IMDb's public ratings file**, downloaded as a whole once a week; nothing about you is sent.
- **GitHub**, to check for a new version of Rivedi.
- **Instagram or another app you pick**, only when you share a story card; only the card image is shared.

## Backups

"Back up everything" saves a .zip of your journal and memos to a place you choose. We never see it.

## Children

Rivedi is not directed at children under 13.

## Changes and contact

If this policy changes, the new version will be posted on this page. Questions: open an issue at
[github.com/savar95x/rivedi/issues](https://github.com/savar95x/rivedi/issues).
