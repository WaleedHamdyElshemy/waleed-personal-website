---
title: Model-based development, still the short path
description: Why I still start vehicle software from a model before I start from a file of code.
date: 2026-11-12
topic: Automotive
cover: /images/cover-automotive.jpg
coverAlt: An electric vehicle power module on a dark bench
---

A vehicle program gets hard in the seams. Control, drivers, and tests drift apart, and the review is where that drift shows up.

I still start from a model. A Simulink model is a picture the team can look at together: the signal, the state, the fault path. Generated code and the test harness come after that picture is stable.

The habit that matters is small. Name the interfaces early. Review the model, not a slide about the model. Let a check fail in the open while the change is still cheap.

The model is not the product. It is how a group of engineers stays on the same product.
