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
title: "Introduction to Flavour Perception"
# Short summary for search engines and link previews (from "lead").
description: "What we call flavour is built by the brain, not simply received. This session shows how, using coffee as an everyday example, and ends with a guided tasting."
permalink: /teaching/introduction-to-flavour-perception/
redirect_from: /workshops/1_intro_flavour_workshop/
order: 1
categories: [science, coffee]
headline: "Why does the same cup never taste quite the same to two people?"
lead: "What we call flavour is built by the brain, not simply received. This session shows how, using coffee as an everyday example, and ends with a guided tasting."
audience: "Anyone curious, including enthusiasts, students and general audiences. No background required."
length: "Around 2 hours, including guided tasting (adapted to your event)"
takeaways:
  - "The difference between taste (the tongue) and flavour (the whole experience)."
  - "Why vessel, sound, price and expectation change what you perceive."
  - "A first-hand experiment on your own perception."
what_happens: "The session begins by separating two ideas that are often confused: taste, the narrow set of signals detected on the tongue, and flavour, the much richer experience that appears once smell, touch and cognition join in. Participants then explore how factors outside the cup shape what is perceived inside it: the colour of a vessel, the sound of a room, the price on a label, or simply what we expect before the first sip. Small guided demonstrations, including simple tests of genetic variation in taste sensitivity, make these ideas tangible. It closes with a guided tasting in which a familiar cup becomes a small experiment in your own perception."
# outline_live: false = the outline shows only in your local preview
# (still being tested). Change to true to publish it.
outline_live: false
outline:
  - { step: "Welcome and a first sip", minutes: 10 }
  - { step: "Taste versus flavour: what the tongue does, what the nose does", minutes: 25 }
  - { step: "Outside the cup: vessel, sound, price, expectation", minutes: 30 }
  - { step: "Hands-on demonstrations, including the PROP test", minutes: 25 }
  - { step: "Guided tasting and discussion", minutes: 30 }
# Photos: web copies made with tools/prepare_photo.py (no metadata).
cover_image: "assets/images/photos/izmir-2026-teaching-smile.jpg"
cover_alt: "Zuzanna Dedyk smiling while teaching a flavour workshop in Izmir, 2026"
photos:
  - { src: "assets/images/photos/izmir-2026-teaching-smile.jpg", alt: "Zuzanna Dedyk smiling while teaching a flavour workshop in Izmir, 2026" }
  - { src: "assets/images/photos/izmir-2026-teaching-talk.jpg", alt: "Zuzanna Dedyk explaining to the room during the Izmir workshop, 2026" }
  - { src: "assets/images/photos/izmir-2026-participants.jpg", alt: "Participants laughing and taking notes during the Izmir workshop, 2026" }
  - { src: "assets/images/photos/izmir-2026-banner.jpg", alt: "Workshop banner and rows of smell jars in Izmir, 2026" }
  - { src: "assets/images/photos/izmir-2026-spoon-detail.jpg", alt: "A gloved hand holding a tasting spoon over a white table" }
  - { src: "assets/images/photos/science-on-the-walls-2024.jpg", alt: "Children testing smells and tastes at the Science on the Walls summer camp, Portugal, 2024" }
# Past deliveries ("Where I have taught this") now live in
# _data/events.yml: an event lists this page under "workshops".
to_confirm: []   # takeaways and outlines approved (Dec 2026)
---

Flavour feels immediate: a liquid touches the tongue, and within moments we register bitter, sweet or sour and decide whether we like it. But this apparent immediacy is misleading. What we call "flavour" is not detected so much as constructed: the brain fuses signals from the tongue with retronasal smell, temperature, texture, and even sound, and interprets the result through a lattice of memory, language, and expectation built over a lifetime of tasting. Two people holding the same cup are, in a meaningful sense, not tasting the same thing at all. One reason is biological. Genetic variation in taste receptors means that a compound such as 6-n-propylthiouracil (PROP), used in classic "supertaster" tests, can taste intensely bitter to one person and almost tasteless to another, a difference some researchers use to sort tasters into "supertaster," "taster," and "non-taster" groups. But biology is only the beginning of the story.

The more striking source of variation is cognitive. Studies in sensory and cognitive science have repeatedly shown that flavour perception is shaped by information that has nothing to do with the liquid itself: the colour of the vessel it is served in, the ambient sound of the room, the price on a label, or simply what we are told to expect before the first sip. These are not minor biases at the margins of taste. They are evidence that perception is an act of inference, not reception. The brain is not passively reporting what is on the tongue; it is actively predicting and constructing an experience, using every available cue to do so. This raises a question that reaches well beyond the tasting table: if something as seemingly direct as flavour can be this malleable, what does that tell us about the reliability of perception more broadly, in how we see, hear, and remember the world?

This is the question the session sits with. Rather than delivering a fixed set of facts about coffee or wine, it invites participants to notice their own perceptual assumptions in real time: to taste something familiar and discover, often for the first time, how much of that experience they were quietly constructing themselves. A short guided tasting closes the session, turning the ideas discussed into something felt rather than only understood.

{% comment %}
PREVIOUS TEXT (before the Dec 2026 redesign), kept for reference.
It is not shown on the site.

### Why does the same cup never taste quite the same to two people?

Taste feels like the most immediate of the senses - a liquid touches the tongue, and within moments we register bitter, sweet, sour, and decide whether we like it. But this apparent immediacy is misleading. What we call "flavour" is not detected so much as constructed: the brain fuses signals from the tongue with retronasal smell, temperature, texture, and even sound, and interprets the result through a lattice of memory, language, and expectation built over a lifetime of tasting. Two people holding the same cup are, in a meaningful sense, not tasting the same thing at all. One reason is biological - genetic variation in taste receptors means that a compound as simple as PROP can taste intensely bitter to one person and almost tasteless to another, a difference some researchers use to sort tasters into "supertaster," "taster," and "non-taster" populations. But biology is only the beginning of the story.

The more striking source of variation is cognitive. Studies in sensory and cognitive science have repeatedly shown that flavour perception is shaped by information that has nothing to do with the liquid itself: the colour of the vessel it is served in, the ambient sound of the room, the price on a label, or simply what we are told to expect before the first sip. These are not minor biases at the margins of taste - they are evidence that perception is an act of inference, not reception. The brain is not passively reporting what is on the tongue; it is actively predicting and constructing an experience, using every available cue to do so. This raises a question that reaches well beyond the tasting table: if something as seemingly direct as taste can be this malleable, what does that tell us about the reliability of perception more broadly - in how we see, hear, and remember the world?

This is the question the session sits with. Rather than delivering a fixed set of facts about coffee or wine, it invites participants to notice their own perceptual assumptions in real time - to taste something familiar and discover, often for the first time, how much of that experience they were quietly constructing themselves. A short guided tasting closes the session, turning the ideas discussed into something felt rather than only understood.
Around two hours. No prior background required.

<!--
Delivered at: [no confirmed past delivery yet — leave the photo strip empty for now, or add once this format runs]
-->
{% endcomment %}
