---
title: "Rivedi"
description: "A private journal for the films and shows you watch, with spoken reviews and a watchlist"
date: 2026-12-16T20:00:00+05:30
layout: article
time: "5 min read"
image: "/imgs/rivedi/banner.webp"
tags: ["Android", "Kotlin", "Jetpack Compose"]
---

Rivedi (Italian for *see again*) is a private journal for what you watch, on Android. You log a film or a show, give
it a score, and talk about it. That's it. Nobody else reads it.

<figure>

![Rivedi: the Diary in the middle, with the Watchlist, Rewind and the long-press menus](/imgs/rivedi/banner.webp)
</figure>

[Download it from GitHub](https://github.com/savar95x/rivedi/releases) · [Use it on the web](https://apps.savar.is-a.dev/rivedi-web/) · [Source code](https://github.com/savar95x/rivedi)

## Why I built it

I wanted one place for films and shows: what I've watched, what I want to watch, and what I thought of each one.
The last part was the one nothing gave me. Letterboxd is great, but it's social media. The moment a review is
public, you start writing it for someone else. I wanted the opposite: what I honestly thought, and the state of
mind I was in, right after the credits, written for nobody but me.

There's also a feeling I wanted to do something about. When a good film ends, there's a kind of emptiness. You've
just spent two hours somewhere, and then it's over. Rivedi is meant to fill that gap and give a bit of closure: you
sit with it for a minute, say what you felt, and it's kept.

I started it in late November 2026. Since then I've shipped well over two hundred small releases, mostly from using it
every day and fixing whatever bugged me that evening. I've also ended up watching more films because of it.

## How it works

**Diary.** Every film and show you watch, by date or by your score. A rewatch is a new entry, so what you thought the
first time stays. Logging takes about ten seconds: the title, the date, one score and the mic. Your thoughts, your
state of mind and the lines you liked are there if you want them, and more scores (direction, screenplay,
performances…) hide behind Advanced.

**Talk about it.** I'd much rather talk than type, so the mic is the main way to review. Tap it after the credits and
just talk. I usually record a few short memos per film as I remember things I missed. The memos are kept, and your
words are written out as you speak, on the phone itself where it supports that.

**Watchlist and Tonight.** Everything you mean to watch, from reels, YouTube or a friend's recommendation, goes in
one list. Logging a title takes it off. When you can't decide, **Tonight** turns the list into a revolving stage
you can filter by how much time you have, films or shows, and mood.

**Rewind.** What you watched on this day in earlier years, the lines you kept, and your numbers, with a page per year.

**Story card.** A clean Instagram story that says you watched something ("Watched · Interstellar · Film #47 of
2026"). Your review never goes on it.

<figure style="display: flex; gap: 0.75rem; justify-content: center;">
<img src="/imgs/rivedi/diary.webp" alt="The Diary" style="width: 32%;" loading=lazy>
<img src="/imgs/rivedi/watchlist.webp" alt="The Watchlist" style="width: 32%;" loading=lazy>
<img src="/imgs/rivedi/rewind.webp" alt="Rewind" style="width: 32%;" loading=lazy>
</figure>

## The decisions that shaped it

**Your data lives in your own Google Drive.** Rivedi has no server and no account. Everything is on your phone,
and if you turn on sync, it goes to a hidden folder in your own Google Drive that only Rivedi can open. That's how it
reaches your other devices, and how the [web version](https://apps.savar.is-a.dev/rivedi-web/) reads the same
journal. I never see any of it. I started with Supabase and moved everything to Drive, because a private journal
shouldn't sit on my database. The [privacy policy](/work/rivedi/privacy/) spells out exactly what goes where.

**Open data only.** Film and show details come from Wikipedia, Wikidata and TVmaze, with no API key or account. I
skipped the usual movie databases on purpose: I'd like Rivedi to be something other people can use one day, and
their terms don't allow that.

**A dark cinema, and the films are the light.** The app is dark only, like Spotify or Letterboxd, because posters
look wrong on white. The interface stays neutral: ink, cream and greys, with one coral accent for your scores and
your voice. All the colour comes from the posters, as a soft glow behind them.

**Lean on purpose.** At one point the Watchlist had nine sorts and four views, and even I found it overwhelming. Now
there's a hard rule: at most two views and three sorts on any screen, and every option has to do a real job. I've
built features, used them for a week, and deleted them when they turned out to be noise.

**Hard to lose things.** Your journal is hours of thinking and talking, so deleting is never one careless tap.
Deleted entries go to a bin for 30 days, and a backup saves everything, voice memos included, to a single zip.

## Under the hood

Rivedi is a native Android app in Kotlin and Jetpack Compose. Native is a deliberate choice: I wanted it to feel
snappy and premium, not like a web page in a wrapper. Each watch and title is a small JSON record, and sync writes
one file per record to Drive, with the newest edit winning. The web client is plain JavaScript that reads and
writes the same records field for field, so nothing the phone wrote gets lost. Bumping the version on `main` publishes
a release on GitHub, and the app updates itself from there.

## What's next

I'm working towards 1.0: a richer Rewind that actually analyses your ratings, and better ways to keep the lines you
loved. Rivedi is free and open source. If you track what you watch but don't care what anyone thinks of your reviews,
give it a try, and [tell me what you think](https://github.com/savar95x/rivedi/issues).
