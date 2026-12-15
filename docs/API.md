# Component API

`lacquer-beat` exposes `value` as a copy of the last saved `{bpm,grid}`, a 3 × 8 Boolean matrix ordered Foundation, Backbeat and Shimmer. `lacquer-beat` emits the copy on save only. The pure `stepAt(elapsed,bpm)` returns a zero-based eighth-note index for one bar.

`lacquer-count-in` exposes current BPM and beat count and emits both as `lacquer-count-in` only when it completes. Cancelling or editing while playing stops without a completion event.

The eight calculators expose current inputs as `value` and dispatch `lacquer-{slug}` on valid edits with inputs and results. Standalone modules export `calculate`; the umbrella exposes explicit names such as `calculateTempo`, `calculateSwing` and `calculateOffset`. Validation returns null, not a fabricated result; floating-point durations are rounded only in display. All events bubble and compose. Data is in memory only.
