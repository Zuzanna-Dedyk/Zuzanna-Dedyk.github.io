---
# ============================================================
# WORKSHOP OFFERING: one file per workshop you can be invited to teach.
# Text source: _private/WORKSHOPS.md (Dec 2026 drafts).
# Fields, top to bottom, in the order they appear on the page:
#   title / headline / lead    -> always visible at the top
#   categories                 -> tag on the tile + the filter buttons
#                                 (coffee, wine, science)
#   audience / length          -> the "At a glance" box
#   takeaways                  -> "What you take away" (3 points)
#   what_happens               -> optional plain description of the session
#   outline                    -> collapsed "Outline" section
#   photos                     -> gallery on the workshop page; the first
#                                 one (or cover_image) is the grid tile
#   (past deliveries)          -> _data/events.yml, not this file
#   to_confirm                 -> parts still waiting for your check; they
#                                 get a small marker in LOCAL previews only
# The text BELOW the second "---" is the essay ("Read more").
# ============================================================
title: "Sensory Neuroscience for Wine Professionals"
# Short summary for search engines and link previews (from "lead").
description: "Tasting wine is not passive detection. It is a physiological process with built-in limits, and a trained taster is one who has learned to build a different…"
permalink: /teaching/sensory-neuroscience-for-wine-professionals/
redirect_from: /workshops/2_wine_workshop/
order: 2
categories: [wine]
headline: "Why does the fifth wine never taste like the first?"
lead: "Tasting wine is not passive detection. It is a physiological process with built-in limits, and a trained taster is one who has learned to build a different experience from it. This session makes those mechanisms visible and ends with a guided tasting."
audience: "Sommeliers, winemakers, wine educators and wine students."
length: "Around 3 hours, including guided tasting (adapted to your event)"
takeaways:
  - "How the nose, mouth and nerves each contribute to wine flavour."
  - "Why judgment shifts across a flight, and what to do about it."
  - "What research on sommeliers suggests expertise changes."
# outline_live: false = the outline shows only in your local preview
# (still being tested). Change to true to publish it.
outline_live: false
outline:
  - { step: "Opening tasting: first impressions", minutes: 20 }
  - { step: "From glass to brain: aroma, glass, retronasal and orthonasal routes", minutes: 35 }
  - { step: "Mouthfeel and astringency: the trigeminal system", minutes: 25 }
  - { step: "Adaptation and fatigue across a flight", minutes: 30 }
  - { step: "What expertise changes in the brain", minutes: 30 }
  - { step: "Guided tasting: putting the mechanisms in the glass", minutes: 40 }
# Photos: web copies made with tools/prepare_photo.py (no metadata).
cover_image: "assets/images/photos/lyon-2025-talk-wine.jpg"
cover_alt: "Zuzanna Dedyk speaking on stage with a glass of wine in Lyon, 2025"
photos:
  - { src: "assets/images/photos/lyon-2025-talk-wine.jpg", alt: "Zuzanna Dedyk speaking on stage with a glass of wine in Lyon, 2025" }
  - { src: "assets/images/photos/institut-lyfe-kitchen.jpg", alt: "Zuzanna Dedyk preparing a session in the Institut Lyfe sensory kitchen, under a slide titled Sensory Lexicon" }
# Past deliveries ("Where I have taught this") now live in
# _data/events.yml: an event lists this page under "workshops".
to_confirm: []   # takeaways and outlines approved (Dec 2026)
---

Wine evaluation rests on a body that does some surprising things. Aroma is not simply "released" from a glass and passively inhaled. The shape of a glass changes how aroma gathers and reaches the nose, and blinded studies have found that the same wine is rated differently in differently shaped glasses, although the size of that effect is still debated. Mouthfeel and astringency, often treated as properties of the wine, are in large part properties of the trigeminal and somatosensory system, the nerve pathways that register touch, pressure, and irritation rather than "taste" in the strict sense. And judgment itself is not stable across a tasting: sensory adaptation and fatigue shift perceptual thresholds as a flight progresses, so the fifth wine is not evaluated by quite the same perceptual system as the first. None of this is a flaw in professional tasting. It is simply what tasting is, mechanistically.

That raises a question at the heart of sensory neuroscience. Put a novice and a trained sommelier in front of the same glass, and something curious happens: they do not just describe it differently, they seem to *experience* it differently. The novice reaches for vague, evaluative language ("nice," "strong," "a bit much"), while the expert produces a structured, almost architectural account of the wine: its fruit, its acidity, its tannic grip, the evolution of the finish. Neuroimaging research on sommeliers suggests this is neither purely a perceptual difference nor simply a change in vocabulary. Expertise appears to change how the brain processes the wine itself, recruiting additional regions associated with memory, language, and evaluative judgment, and reorganising how sensory information is represented internally. Is expertise a matter of detecting more, or of constructing a fundamentally different kind of experience from the same physical stimulus?

The interesting question for professionals is what changes once these mechanisms are made visible. In practice, quite a lot: the order and length of a flight, the glass and the pour, the way a panel is calibrated, and the line between describing a wine and judging it can all be designed around how perception actually works rather than around habit. For anyone whose professional judgment rests on the reliability of their own senses, this has real consequences for how tasting panels are calibrated, how training is structured, and how much weight to place on a single evaluation versus a pattern across repeated ones. The session closes by putting these mechanisms into direct contact with the glass: a guided tasting designed to make the invisible architecture of expert perception momentarily visible to the people who rely on it every day.

{% comment %}
PREVIOUS TEXT (before the Dec 2026 redesign), kept for reference.
It is not shown on the site.

Applies the neuroscience of flavour perception to wine, for sommeliers, winemakers, and wine educators. Drawing on current research in neuroenology, the session frames wine tasting not as passive detection but as an active construction of flavour, built from the integration of olfactory, gustatory, trigeminal, and contextual information.

Particular attention is given to how expertise reshapes this process — drawing on neuroimaging research on sommeliers - alongside practical themes such as glassware and aroma release, the neurobiology of mouthfeel, and sensory adaptation over the course of a tasting. The session closes with guided tasting exercises that connect the science directly to professional practice.

Delivered at:
Lyon, France — Institut Lyfe Research Center, for graduate wine students ("Unlocking Flavour Perception: A Coffee Sensory Neuroscience Workshop for Wine Experts" — using coffee as a controlled sensory model)
Porto, Portugal — invited industry seminar for Sogrape Wines, "The Neurophysiology of Wine Tasting"
{% endcomment %}
