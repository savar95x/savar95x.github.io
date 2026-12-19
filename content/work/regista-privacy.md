---
title: "Regista privacy policy"
description: "What Regista does with your data."
url: "/work/regista/privacy/"
layout: article
date: 2026-12-19T14:00:00+05:30
time: "3 min read"
build:
  list: never
---

*Last updated 19 December 2026*

Regista is a football match reminder app for Android, with an optional web version at
[apps.savar.is-a.dev/regista-web](https://apps.savar.is-a.dev/regista-web/). It has no servers of its own, no
accounts with us, no ads and no analytics. We (the developer) never receive the teams you follow or anything about
you.

## What stays on your phone

The teams, leagues and cups you follow, your list of big teams, the matches you mute, your settings and, if you add
one, your football-data.org token are stored on your phone, along with the fixtures Regista downloads. Reminders
are scheduled and shown by the phone itself, not sent from a server. Nothing leaves your phone except in the ways
below.

## Optional: sync with your own Google Drive

If you turn on sync, Regista asks Google for two permissions:

- **Regista's own app folder in your Drive** (`drive.appdata`): a hidden folder that can't be seen from any
  other app. Regista keeps one small file there, `regista.json`, with your follows, big teams, muted matches and
  settings (including your football-data.org token, if you added one), so your phone and the web version stay in
  step. Regista shares this folder with Rivedi, my other app, because the two use one Google project; each app only
  reads its own files. Neither can see any other file in your Drive.
- **Your email address** (`email`): shown in Regista's settings so you know which account it syncs with.

Your data goes directly from your device to your Google account. Regista's use of information received from Google
APIs adheres to the [Google API Services User Data Policy](https://developers.google.com/terms/api-services-user-data-policy),
including the Limited Use requirements. You can remove Regista's access at any time at
[myaccount.google.com/permissions](https://myaccount.google.com/permissions), and delete the stored file in Google
Drive on the web under Settings → Manage apps → Delete hidden app data. Since the folder is shared, this
also deletes what Rivedi has synced there.

## The web version

The web version works without signing in: your choices are kept in your browser's local storage. If you sign in
with Google, it asks for the same two permissions as the app and reads and writes the same file, straight from your
browser to Google. It remembers your email address and when you last synced, and keeps Google's sign-in token only
until you close the tab. Signing out clears these.

Calendar files (.ics) are made in your browser and downloaded to your device. "Google Calendar" opens Google
Calendar with the match's name and time filled in. Notifications are shown by your browser while the tab is open.

The page loads its font from Google Fonts and Google's sign-in script from accounts.google.com. ESPN's fixtures are
fetched straight from ESPN. Club Elo, eloratings.net, football-data.org and some ESPN requests can't be called from a
browser directly, so they go through apps.savar.is-a.dev, which passes them on and stores nothing. Like any web
host, Vercel, which runs the site, may keep standard request logs such as your IP address.

## Other things Regista contacts

- **ESPN**, for fixtures, results, team lists, scorers and line-ups, and for team crests. When you search for a
  player, the name you type is sent to ESPN.
- **football-data.org**, only if ESPN doesn't answer and you've added a token. Your token is sent with those
  requests, as football-data.org requires.
- **Club Elo** (clubelo.com) and **eloratings.net**, for club and national-team ratings, downloaded whole; nothing
  about you is sent.
- **GitHub**, to check for a new version of Regista and download it.
- **Google Search**, only when you tap Search on Google or a player in the line-ups; it opens in your browser with
  the match's name.

## Permissions on your phone

Regista asks to send notifications and set exact alarms so reminders arrive on time, to start after a reboot so it
can set them again, to be left out of battery optimisation if you allow it, and to install updates that you choose
to download.

## Children

Regista is not directed at children under 13.

## Changes and contact

If this policy changes, the new version will be posted on this page. Questions: open an issue at
[github.com/savar95x/regista/issues](https://github.com/savar95x/regista/issues).
