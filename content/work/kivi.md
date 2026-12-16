---
title: "Kivi"
description: "A phonetic memory layer that fixes the names speech-to-text keeps getting wrong"
date: 2026-09-05T18:00:00+05:30
layout: article
time: "3 min read"
tags: ["Python", "SQLite", "AI"]
---

Speech-to-text is good at ordinary words and bad at yours: the names of the people you work with, your projects, the
tools you use. Kivi is a memory layer that sits after the speech model and fixes those words. It learns your personal
terms from corrections and applies them to new transcripts.

[Source code on GitHub](https://github.com/savar95x/asr-phonetic-memory)

## What it does

A transcript goes through three stages:

1. **What the speech model heard:** `ask aditya to review the sarvam kiwi service`
2. **Cleaned up by a language model:** `Ask Aditya to review the Sarvam Kiwi service.`
3. **Corrected by Kivi**, once it knows your terms: `Ask Aaditya to review the Sarvam Kivi service.`

There's no hand-written dictionary. You teach it with `kivi learn`, giving it what the model heard and what you
actually meant, and `kivi process` applies what it has learned.

## How it works

**Learning.** Kivi lines up the heard sentence and the corrected one word by word to find what was misheard. It
keeps the meaningful words around each correction as context clues, and stores how the term *sounds*, using
Double Metaphone codes (`Kubernetes` becomes `KPRNTS`), so a different misspelling of the same sound still matches
next time. Learning the same correction again strengthens the memory instead of duplicating it.

**Processing.** For a new sentence, Kivi checks every one- to three-word chunk, with and without spaces (so
`adam berg` can become `Atomberg`), against the sounds it remembers. Most sentences match nothing, and those come
back unchanged in milliseconds without any model call. When something does match, a language model looks at the
saved context clues and decides whether the replacement actually fits. That's what stops it from turning every
*kiwi* into *Kivi*.

**Trust.** Kivi never fully trusts a single example. Confidence starts at 0.7 and grows with each repeated
observation. You can `forget` a term outright, or `penalize` it when it made a wrong correction, which lowers its
confidence.

All of the matching and scoring runs inside SQLite, with a TF-IDF weighting so generic words like "the" and "meeting"
count for little as clues. Retrieval takes under 5 ms. The language model is the only part that leaves your machine,
and it only runs when there's a candidate to check.

## How well it works

I tested it on 500 sentences, starting from 50 seeded terms:

| Metric | Result |
| --- | --- |
| Correct fixes | **87.5%** |
| Wrong fixes (false positives) | **3.2%** |
| Memory lookup | **under 5 ms** |

The main limits are latency when the model has to be called, and occasional mix-ups between terms that sound almost
the same.

## Built with

Python, with a [Click](https://click.palletsprojects.com) command-line interface, SQLite, the `doublemetaphone`
library, and any OpenAI-compatible model API (I benchmarked it with Qwen 3.6 Plus). I built it over about a week in
September 2026, one of my first AI-engineering projects.
