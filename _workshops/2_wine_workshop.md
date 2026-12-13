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
description: "Wine tasting relies on senses with their own limits: smell, taste and touch adapt, tire and respond to context."
permalink: /teaching/sensory-neuroscience-for-wine-professionals/
redirect_from: /workshops/2_wine_workshop/
order: 2
categories: [wine]
headline: "Why might the fifth wine in a flight be judged differently from the first?"
lead: "Wine tasting relies on senses with their own limits: smell, taste and touch adapt, tire and respond to context. This session shows how these mechanisms work and what research suggests expertise changes, and ends with a guided tasting."
audience: "Sommeliers, winemakers, wine educators and wine students."
length: "Around 3 hours, including a guided tasting (adapted to your event)"
takeaways:
  - "How smell, taste and touch each contribute to wine flavour."
  - "Why judgements can shift across a flight, and how flight design can account for it."
  - "What research on sommeliers suggests about how expertise works."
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
  - { src: "assets/images/photos/luso-2026-retreat-room.jpg", alt: "A quiet room with a framed drawing and a small table, set up for a wine session, Luso, 2026" }
# Past deliveries ("Where I have taught this") now live in
# _data/events.yml: an event lists this page under "workshops".
to_confirm: []   # takeaways and outlines approved (Dec 2026)
---
Wine evaluation relies on a body that does some surprising things. Aroma is not simply released from a glass and inhaled: the shape of the glass changes how aroma gathers and reaches the nose, and blind studies have found that the same wine can be rated differently in different glasses, although the size of that effect is still debated. Mouthfeel and astringency, often described as properties of the wine, are perceived through touch rather than taste: astringency arises as tannins interact with saliva and is sensed by touch receptors in the mouth, while the warmth of alcohol is carried by the trigeminal nerve. Judgement is not stable across a tasting either. Adaptation, carry-over from previous wines and a wine's position in the flight can all shift how it is rated, so the fifth wine is not judged under quite the same conditions as the first. None of this is a flaw in professional tasting. It is part of how tasting works.

Expertise raises a further question. Put a novice and a trained sommelier in front of the same glass, and they describe it very differently. The novice reaches for general, evaluative words ("nice", "strong", "a bit much"), while the expert gives a structured account of fruit, acidity, tannin and finish. Is this because experts perceive more, because they have learned to describe what they perceive, or both? Behavioural research suggests that wine experts' advantage is clearest in naming and describing, and a small number of neuroimaging studies have found differences in how sommeliers' brains respond to wine. These studies are small, and how much expertise changes perception itself, rather than memory and language, remains an open question.

For professionals, these mechanisms have practical uses. The order and length of a flight, the glass and the pour, the way a panel is calibrated, and the line between describing a wine and judging it can all be informed by what is known about perception, rather than by habit alone. They also bear on how much weight to give a single evaluation compared with a pattern across repeated ones. The session closes with a guided tasting that puts these mechanisms to work in the glass.

{% comment %}
PREVIOUS TEXT (before the Dec 2026 redesign), kept for reference.
It is not shown on the site.

Applies the neuroscience of flavour perception to wine, for sommeliers, winemakers, and wine educators. Drawing on current research in neuroenology, the session frames wine tasting not as passive detection but as an active construction of flavour, built from the integration of olfactory, gustatory, trigeminal, and contextual information.

Particular attention is given to how expertise reshapes this process — drawing on neuroimaging research on sommeliers - alongside practical themes such as glassware and aroma release, the neurobiology of mouthfeel, and sensory adaptation over the course of a tasting. The session closes with guided tasting exercises that connect the science directly to professional practice.

Delivered at:
Lyon, France — Institut Lyfe Research and Innovation Center, for graduate wine students ("Unlocking Flavour Perception: A Coffee Sensory Neuroscience Workshop for Wine Experts" — using coffee as a controlled sensory model)
Porto, Portugal — invited industry seminar for Sogrape Wines, "The Neurophysiology of Wine Tasting"
{% endcomment %}
