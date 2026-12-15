# Rhythm timing and units

The tempo instrument uses one beat interval of 60,000 divided by beats per minute. Multiply by the entered beats per measure to get the modeled duration. At 120 BPM, a beat lasts 500 ms and four beats last 2,000 ms.

Swing splits its own entered beat into a long and short part. At an independent 120 BPM with 67% assigned to the long part, the modeled durations are 335 and 165 ms, which still add to 500 ms. The midpoint in a straight interpretation is 250 ms; the swing boundary is 85 ms later. Rounding is for display only. This description isn't a prescription for interacting with real audio latency.

The [rehearsal card](../examples/rehearsal-card/index.html) keeps independent tempos, makes invalid fields visible and disables printing until both timing models validate. The original beat editor and count-in are not coupled to this card. See [Component API](API.md) to distinguish valid-result events from saved-pattern and count-in completion.
