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
title: "Sensory Neuroscience for Coffee Professionals"
# Short summary for search engines and link previews (from "lead").
description: "The slurp at a cupping is precise instrumentation, not theatre. This session explains the neuroscience behind professional cupping and ends with guided cupping."
permalink: /teaching/sensory-neuroscience-for-coffee-professionals/
redirect_from: /workshops/3_coffee_workshop/
order: 3
categories: [coffee]
headline: "Why do trained tasters slurp?"
lead: "The slurp at a cupping is precise instrumentation, not theatre. This session explains the neuroscience behind professional cupping and ends with guided cupping."
audience: "Baristas, roasters, sensory judges."
length: "Around 3 hours, including guided cupping (adapted to your event)"
takeaways:
  - "Why most \"coffee flavour\" is smell, and how the slurp serves it."
  - "Why two skilled tasters can differ for biological reasons."
  - "How fatigue changes scores across a flight, and what that means for judging."
# outline_live: false = the outline shows only in your local preview
# (still being tested). Change to true to publish it.
outline_live: false
outline:
  - { step: "Cupping as you know it: first round", minutes: 25 }
  - { step: "The slurp: orthonasal and retronasal olfaction", minutes: 30 }
  - { step: "Beyond taste: the trigeminal system, body and astringency", minutes: 25 }
  - { step: "Individual differences: bitterness sensitivity (PTC/PROP)", minutes: 30 }
  - { step: "Adaptation and fatigue across a flight", minutes: 25 }
  - { step: "Guided cupping and discussion", minutes: 45 }
# Photos: web copies made with tools/prepare_photo.py (no metadata).
cover_image: "assets/images/photos/izmir-2026-teaching-smile.jpg"
cover_alt: "Zuzanna Dedyk tasting from a spoon among participants at a coffee workshop in Izmir, 2026"
photos:
  - { src: "assets/images/photos/izmir-2026-teaching-smile.jpg", alt: "Zuzanna Dedyk smiling while teaching a flavour workshop in Izmir, 2026" }
  - { src: "assets/images/photos/izmir-2026-banner.jpg", alt: "Workshop banner and rows of smell jars in Izmir, 2026" }
  - { src: "assets/images/photos/izmir-2026-participants.jpg", alt: "Participants laughing and taking notes during the Izmir workshop, 2026" }
  - { src: "assets/images/photos/izmir-2026-tasting-stations.jpg", alt: "Zuzanna Dedyk moving between participants at the tasting stations in Izmir, 2026" }
  - { src: "assets/images/photos/izmir-2026-spoon-detail.jpg", alt: "A gloved hand holding a tasting spoon over a white table" }
  - { src: "assets/images/photos/izmir-2026-participants-tasting.jpg", alt: "Participants in aprons tasting and scoring coffee in Izmir, 2026" }
  - { src: "assets/images/photos/izmir-2026-aroma-samples.jpg", alt: "Small glass bottles of aroma samples with blue caps on a white table" }
  - { src: "assets/images/photos/izmir-2026-tasting-notes.jpg", alt: "A participant's handwritten tasting notes on a red clipboard, Izmir, 2026" }
# Past deliveries ("Where I have taught this") now live in
# _data/events.yml: an event lists this page under "workshops".
to_confirm: []   # takeaways and outlines approved (Dec 2026)
---

Anyone who has sat in on a professional cupping has heard it: the loud, deliberate slurp, drawing coffee across the tongue and up into the back of the mouth. To an outsider it can look like theatre. Mechanistically, it is precise instrumentation. The slurp aspirates the liquid into a fine spray and forces volatile aromatic compounds up through the nasopharynx to the olfactory receptors, a route known as retronasal olfaction, distinct from the orthonasal smelling we do when sniffing a cup or a bag of grounds. This distinction matters more than it first appears: the great majority of what we experience as "coffee flavour" is not taste at all, but retronasal smell, misattributed by the brain to the tongue because that is where the sensation seems to originate. Cupping technique, in other words, is not simply tradition. It is a practice quietly built around solving a real problem in sensory neuroscience: how to get volatile compounds efficiently to the olfactory receptors.

Once this mechanism is visible, other features of professional tasting come into focus. The basic tastes detected on the tongue are only one input among several. The trigeminal system contributes heavily to body, heat, and astringency, sensations often folded into "flavour" despite belonging to touch and chemesthesis rather than taste or smell. Individual variability adds another layer: genetic differences in bitterness sensitivity (measurable through compounds such as phenylthiocarbamide, PTC, and 6-n-propylthiouracil, PROP) mean that two calibrated, experienced tasters can register the same cup differently for biological reasons that have nothing to do with skill. And judgment itself is not static across a session: sensory adaptation and fatigue shift detection thresholds as more samples are cupped, raising a question that haunts judges in competition: how far into a long flight can a given score still be trusted?

For anyone whose profession depends on the reliability of these judgments (cupping panels, Q grading, quality control), this is not an abstract curiosity. Understanding the mechanism behind a protocol changes how it can be taught, calibrated, and trusted, rather than followed as an inherited ritual. The session closes with guided cupping, putting these mechanisms directly into practice in the cup.

{% comment %}
PREVIOUS TEXT (before the Dec 2026 redesign), kept for reference.
It is not shown on the site.

A closer look at the neuroscience behind professional coffee tasting, built for baristas, roasters, and sensory judges. The session covers the physiology of taste and smell, the distinction between orthonasal and retronasal olfaction, and the trigeminal system's contribution to body and mouthfeel.

It also addresses individual variability in tasting ability, and how expectation, context, and sensory fatigue can shift a professional's evaluation over a session — applying these principles directly through guided cupping.

Delivered at: Izmir, Turkey 2026; Paris, france 2026;
{% endcomment %}
