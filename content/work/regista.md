---
title: "Regista"
description: "Reminders for the matches you care about"
date: 2026-12-10T18:00:00+05:30
layout: article
time: "5 min read"
image: "/imgs/regista/banner-og.webp"
tags: ["Android", "Kotlin"]
---

Regista is a football app for Android that does one thing: it reminds you before the matches you care about. A day,
an hour and five minutes before kick-off you get a nudge, and then it gets out of the way. No feed, no live scores.

<figure class="bare">

![Regista: Up next in the middle, with Following, Results and a match page](/imgs/regista/banner.webp)
</figure>

[Download it from GitHub](https://github.com/savar95x/regista/releases/latest) · [Use it on the web](https://apps.savar.is-a.dev/regista-web/) · [Source code](https://github.com/savar95x/regista)

## Why I built it

I wanted to know when the good games are on. Not only my own teams' matches, but the big ones between teams I don't
follow, like Liverpool against Atlético, or Portugal against Spain even in a friendly. Most football apps are built
around a feed: scores, news, something to scroll. I didn't want another feed. I wanted to be told, at the right
time, that something worth watching is about to start, and I couldn't find a good free app without ads that did
just that.

I started it on 20 November 2026, and it's had forty releases since.

## How it works

**Up next.** Every reminder coming up, grouped by day, each with the reason it's there: Following Real Madrid, El
Clásico, a Champions League semi-final, a big match. Tap a match to see it or mute it.

**Following.** Clubs and national teams, each on *Every match* or *Big games only*. So Como against Inter reminds
you, and Como against Genoa doesn't. You can find a team by name or by one of its players, and follow whole leagues
and cups too.

**Big matches.** Games worth watching whoever's playing: two big teams, derbies and rivalries, the late rounds of a
knockout. What counts as big is a list you can edit, plus Europe's top clubs by Elo rating if you want them.

**Results.** Final scores of the matches you care about from the last week. Tap one for the scorers, who set them
up, and both line-ups on a pitch. It's for checking afterwards, not for following live.

<figure style="display: flex; gap: 0.75rem; justify-content: center;">
<img src="/imgs/regista/up-next.webp" alt="Up next" style="width: 32%;" loading=lazy>
<img src="/imgs/regista/results.webp" alt="Results" style="width: 32%;" loading=lazy>
<img src="/imgs/regista/match.webp" alt="A match page" style="width: 32%;" loading=lazy>
</figure>

## The decisions that shaped it

**Push, not pull.** Regista pushes exactly what you asked for and nothing else. It started as reminders only.
Results came later, but only final scores, so it never turns into a scoreboard you keep refreshing.

**Free data, with a fallback.** Fixtures come from ESPN's public feed, which needs no key and covers every
competition, cups included. It's unofficial, so if ESPN stops answering, Regista falls back to football-data.org
with a free token you add yourself.

**Reminders that actually arrive.** A reminder five minutes late is useless. Regista uses exact alarms, rebuilds
them after a reboot, an update or a time-zone change, and Up next tells you if notifications, alarms or battery
settings would make one late. There's one notification per match, so the badge counts matches.

**One font, one colour.** I had a font picker and dropped it. The user doesn't know best, and fewer choices make a
better app. Regista uses Barlow, which fits long club names, with Barlow Condensed for times and scores. The colours
come from the icon, a dark whistle on lime.

**Your choices, in your own Drive.** If you sign in with Google, the teams you follow and your settings sync through
one small file in a hidden folder in your own Google Drive, so the phone and the web version stay in step. There's no
account with me and no server of mine. The [privacy policy](/work/regista/privacy/) spells out what goes where.

## Under the hood

Regista is a native Android app in Kotlin and Jetpack Compose, on Material 3. It's part of a small
[family of apps](/work/android-apps/) I built that share the same settings, pure black mode and in-app updates from
GitHub Releases. The web version is plain JavaScript with no build step, using the same rules as the app, and it adds
matches to your calendar instead of notifying you. Bumping the version on `main` publishes a release on GitHub, and
the app updates itself from there.

## What's next

I'd like to put it on the Play Store one day, free and without a paywall. If you watch football and just want to
know when the good games are on, give it a try and [tell me what you think](https://github.com/savar95x/regista/issues).
