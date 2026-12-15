# Accessibility

The gallery is intentionally silent. All essential state and timing values are visible as text, focus, pressed states, or position; sound is never needed. Use the isolated routes if a single instrument is easier to navigate than the full gallery.

| Surface | How to operate | Feedback to verify |
| --- | --- | --- |
| Beat Grid | Tab into the grid, use Left/Right to move within a row, Space to toggle, Escape to restore the draft | Visible focus, pressed state, and separate Save action |
| Count-in | Navigate to Start or Cancel and activate with the keyboard; Cancel accepts Escape | Visible count and Go; start, finish and cancellation feedback without repeated spoken counts |
| Number and pattern calculators | Change native fields directly | Programmatic result or correction guidance rather than color alone |
| Rehearsal card | Tab through both independent instruments and Print | One status combines both results; invalid inputs disable Print without hiding the other result |

Reduced motion disables geometric movement without changing elapsed durations. Automated Chromium checks cover keyboard, touch, reduced motion and mobile overflow. That is not a conformance claim: manual screen-reader combinations, forced colors and system print pagination have not been comprehensively audited.

For regressions, provide the route, instrument, operating system, input method, browser, starting focus, steps and any motion setting. Use [the accessibility issue template](https://github.com/brajesh31-dev/lacquer-score-ui/blob/main/.github/ISSUE_TEMPLATE/accessibility.md) on GitHub.
