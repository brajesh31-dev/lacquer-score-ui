# Architecture

All modules are zero-runtime-dependency Web Components with plain HTML isolated demos. The umbrella reexports the modules.

Draft grid edits don't mutate last saved data. Audition resolves the current eighth-note step from monotonic elapsed time, exposing a static step highlight and updating a carved-string pluck for each triggered role. Late frames skip to the correct step instead of prolonging the bar. Cancelling restores the saved pattern and tempo. The count-in is a separate local timer, driven by elapsed time so cancellation cannot emit a spurious completion. Calculators pair numeric results with distinct decorative engravings.
