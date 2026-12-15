# Architecture

All modules are zero-runtime-dependency Web Components with plain HTML isolated demos. The umbrella reexports the modules.

Draft grid edits don't mutate last saved data. Audition resolves the current eighth-note step from monotonic elapsed time, exposing a static step highlight and updating a carved-string pluck for each triggered role. Late frames skip to the correct step instead of prolonging the bar. Cancelling restores the saved pattern and tempo. The count-in is a separate local timer, driven by elapsed time so cancellation cannot emit a spurious completion. Calculators pair numeric results with distinct decorative engravings.

## Three-string board refit

The instrument has a separate sculpted cabinet, etched bridge hardware, inlaid pearl note positions, pressure-sensitive visual key states and independent hand-inked echo signs for its roles. A pointer or keyboard press bends the string before activation and does not change draft or saved state. A released toggle that adds a note plucks its string. Each active string uses an elapsed-time damped oscillation with an independent rate; it relaxes to its exact base geometry after 440 ms. The transport can end while the last note finishes settling. The committed grid remains visible throughout.

The nine supporting instruments have separate output-driven diagrams: an escapement and measure studs, accent pins, dual subdivision scales, a count-in lamp, dampers, practice interval windings, a swing marker, note shapes, and a signed alignment gauge. In reduced motion the numeric and light states remain, while the board skips the geometric bend and resonance motion. The studio is silent.

## Three acceptance paths

```mermaid
flowchart LR
  G[Beat pad or keyboard] --> D[Draft grid]
  D --> V[Silent audition]
  D --> S[Save beat grid]
  S --> A[Accepted grid value]
  A --> R[Escape restores accepted state]
  B[Start Count-in] --> T[Elapsed-time cue]
  T -->|Completes naturally| C[Completion]
  T -->|Cancelled| X[No completion]
  N[Tempo or swing edit] --> F[Pure numeric calculator]
  F -->|Valid| P[Live result and printable card]
  F -->|Invalid| Q[Input guidance and disabled Print]
```

These paths do not share state. The count-in neither saves the beat grid nor updates calculator values. The rehearsal card uses the calculators' returned values, not scraping of shadow DOM; the browser checks use visible labels and the resulting summary. Elapsed-time cues are for deliberate practice and can skip late frames; they are not an audio scheduler or a recording clock.
