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
description: "Flavour is not simply read off the tongue. The brain combines taste, smell and touch, and what we expect can change the result."
permalink: /teaching/introduction-to-flavour-perception/
redirect_from: /workshops/1_intro_flavour_workshop/
order: 1
categories: [science, coffee]
headline: "Why doesn't the same cup taste quite the same to two people?"
lead: "Flavour is not simply read off the tongue. The brain combines taste, smell and touch, and what we expect can change the result. This session shows how, using coffee as an everyday example, and ends with a guided tasting."
audience: "Anyone curious, including enthusiasts, students and general audiences. No background required."
length: "Around 2 hours, including a guided tasting (adapted to your event)"
takeaways:
  - "The difference between taste (what the tongue detects) and flavour (taste, smell and touch combined)."
  - "How the cup, the room, the price and your expectations can shift what you perceive."
  - "A first-hand experiment on your own perception."
what_happens: "The session begins by separating two ideas that are often confused: taste, the small set of qualities detected on the tongue (sweet, sour, salty, bitter and umami), and flavour, the richer experience that appears once smell and touch join in. Participants then explore how factors outside the cup can shift what is perceived inside it: the colour of a vessel, the sound of a room, the price on a label, or simply what we expect before the first sip. Short demonstrations, including a simple test of genetic differences in taste sensitivity, make these ideas tangible. The session closes with a guided tasting in which a familiar cup becomes a small experiment in your own perception."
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
cover_image: "assets/images/photos/dublin-2025-workshop.jpg"
cover_alt: "Zuzanna Dedyk smiling while teaching a flavour workshop in Izmir, 2026"
photos:
  - { src: "assets/images/photos/dublin-2025-workshop.jpg", alt: "Zuzanna Dedyk presenting a slide on smell and taste anatomy in Dublin, 2025" }
  - { src: "assets/images/photos/dublin-2025-cupping.jpg", alt: "Participants cupping coffee during the Dublin workshop, 2025" }
  - { src: "assets/images/photos/science-on-the-walls-2024.jpg", alt: "Children testing smells and tastes at the Science on the Walls summer camp, Portugal, 2024" }
  - { src: "assets/images/photos/research-crossmodal-cupping.jpg", alt: "A cupping bowl of freshly ground coffee on a long wooden tasting bench" }
# Past deliveries ("Where I have taught this") now live in
# _data/events.yml: an event lists this page under "workshops".
to_confirm: []   # takeaways and outlines approved (Dec 2026)
---
Flavour feels immediate: a liquid touches the tongue, and within moments we register bitter, sweet or sour and decide whether we like it. But much of what we call flavour does not come from the tongue at all. The brain combines taste with smell (the aroma that travels from the mouth up to the nose as we drink), with temperature and texture, and with what we already know and expect. Two people holding the same cup may therefore not be experiencing quite the same thing.

Part of the reason is biological. People differ genetically in how they taste some bitter compounds. A classic demonstration uses 6-n-propylthiouracil (PROP), which tastes intensely bitter to some people and almost tasteless to others. How much these differences matter for everyday drinks such as coffee is still debated, but they show that tasters do not all start from the same place.

Another part is cognitive. Studies in sensory and cognitive science have shown that flavour judgements can shift with information that has nothing to do with the liquid itself: the colour of the cup, the sound of the room, the price on a label, or what we are told to expect. Some of these effects are small, and not all have been replicated, but together they suggest that perception combines what reaches the senses with what we expect. This raises a wider question: if something as direct as flavour can be shifted by context, what does that say about perception in general?

That is the question this session explores. Rather than delivering a fixed set of facts about coffee, it invites participants to notice their own perceptual assumptions as they taste. A guided tasting closes the session, turning the ideas into something experienced as well as understood.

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
