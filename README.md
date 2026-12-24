# Perf Steroid

![Perf Steroid hero](assets/hero.svg)

**See which bundle module and which image are eating your performance budget.**

> Proof: budget calculator, bundle-impact ranking and image-weight estimates by format; Core Web Vitals figures are labelled heuristics, not measurements.
> **Try it: open `index.html`, enter your bundle sizes, rank the cuts.**

Set a performance budget, see what each bundle module costs, estimate image weight, and sanity-check Core Web Vitals with a clearly-labelled heuristic.

## Problem

Pages get slower one dependency and one hero image at a time, and teams often discover the cost only after launch, when budgets were never set.

## Result

A planning calculator that turns kilobytes into decisions: are we inside budget, which module is worth removing, what will this image weigh, and roughly where LCP/CLS/INP risk sits.

## Try it

1. Open `index.html` in any modern browser — no build step, no server, no account.
2. Click **Load sample** to see realistic example data immediately.
3. Change the controls, watch the result update live, then copy or download the output.
4. Use **Export JSON** for a backup and **Import JSON** to restore it on another device.

## Features

- Performance budget calculator
- Bundle module impact ranking
- Image weight estimator by format
- Honest Core Web Vitals heuristic

## How it works

Enter asset weights and a total budget to see headroom. List bundle modules to rank removal savings. Describe an image to estimate its delivered weight per format. The vitals panel combines those inputs into a rough risk estimate.

Your work is saved automatically in browser local storage on this device. Nothing is sent anywhere. The pure calculation engine lives in the page itself and is exercised directly by the test suite, so the numbers you see are the numbers that are tested.

## Tests

```bash
node tests/test.js
```

All tests must pass with a green summary line.

## Honest limits

The Core Web Vitals panel is an honest heuristic for planning, not a measurement: real LCP, CLS and INP depend on devices, networks, caching and code paths. Confirm with lab tests and field data before making promises.
