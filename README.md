# Lacquer Score UI

![Carved lacquer notebook with cool strings and copper playhead](docs/hero.svg)

Ten silent browser instruments for planning rhythm, arranging patterns and comparing practice timings. Draft a three-string bar, inspect how it fits against a written measure, or let a visual count-in cue an entrance. No samples, microphone, account or uploads.

[🎛️ Live gallery](https://brajesh31-dev.github.io/lacquer-score-ui/) · [📝 Rehearsal card](https://brajesh31-dev.github.io/lacquer-score-ui/examples/rehearsal-card/) · [📦 Releases](https://github.com/brajesh31-dev/lacquer-score-ui/releases) · [⚖️ MIT license](LICENSE)

## Contents

- [🎼 Start playing](#start-playing)
- [🪕 Instrument index](#instrument-index)
- [📝 Use the rehearsal card](#use-the-rehearsal-card)
- [🔌 Integrate a single tool](#integrate-a-single-tool)
- [📚 Guides and verification](#guides-and-verification)

<a id="start-playing"></a>

## 🎼 Start playing

Open the gallery or run `python3 -m http.server 8000` from a source checkout and visit `http://localhost:8000/`. Serve the project over HTTP rather than opening an HTML file directly, so the browser can resolve its JavaScript modules. The original tools use native controls or keyboard-operable buttons; no build step is required for source demos.

Begin on Carved Beat Grid. Move between pads with the arrow keys, toggle with Space, and choose **Save beat grid** to commit the draft. **Audition draft** plays a silent visual bar from the draft, not an audio sample. Press Escape in the grid to restore the saved state; stopping an audition is separate from saving. Refreshing the page does not make a saved grid into durable storage: applications that need persistence should store the [public value](docs/API.md).

<a id="instrument-index"></a>

## 🪕 Instrument index

| Tool | Isolated demo | Purpose |
| --- | --- | --- |
| Carved Beat Grid | [Beat](beat/index.html) | Edit three lines, audition one visually timed bar, save or restore. |
| Tempo Clock | [Tempo](tempo/index.html) | Convert BPM into beat and measure durations. |
| Accent Map | [Accent](accent/index.html) | List accent positions from a start and stride. |
| Grouping Comparison | [Grouping](grouping/index.html) | Compare two subdivision clocks and their shared starts. |
| Count-in Beacon | [Count-in](count-in/index.html) | Run or cancel a silent time-based count-in. |
| Rest Marks | [Rests](rests/index.html) | Group consecutive silent beats into ranges. |
| Practice Repetition Plan | [Repetitions](repetitions/index.html) | Estimate time to repeat work and recovery. |
| Swing Split | [Swing](swing/index.html) | Compare long/short subdivision lengths against straight. |
| Rhythm Signature | [Signature](signature/index.html) | Normalize accent, hit, and rest notation. |
| Alignment Offset | [Offset](offset/index.html) | Calculate early or late onset relative to a reference. |

<a id="use-the-rehearsal-card"></a>

## 📝 Use the rehearsal card

The [printable rehearsal card](examples/rehearsal-card/index.html) pairs the original Tempo Clock and Swing Split. At 120 BPM with four beats per measure, the measure is 2,000 ms. The independent swing tool at 120 BPM and 67% splits its 500 ms beat into 335 ms and 165 ms. Change the measure to five beats: the measure becomes 2,500 ms while the swing result stays the same. A cleared or invalid field disables printing until corrected. It is a comparison sheet, not a metronome or an exported score.

Read [rhythm math](docs/RHYTHM-MATH.md) for the units and worked examples.

<a id="integrate-a-single-tool"></a>

## 🔌 Integrate a single tool

From a source checkout, copy the isolated module at `tempo/tempo.js` and its license. Import it once and create the element in your app:

```html
<script type="module" src="./tempo/tempo.js"></script>
<lacquer-tempo></lacquer-tempo>
```

Use a package when you need stable exports. For the published umbrella, scope `@brajesh31-dev` to `https://npm.pkg.github.com` and authenticate locally as described in [installation](docs/INSTALL.md); never commit a registry token. For offline installs, use the tagged archives, or run `npm pack .` for the umbrella and `npm pack ./tempo` for the standalone archive. Pack files only represent a local distribution unless their registry or release is verified.

<a id="guides-and-verification"></a>

## 📚 Guides and verification

| Need | Start here |
| --- | --- |
| Component values, event semantics and module exports | [API](docs/API.md) |
| Draft, accepted values, rendering and timers | [Architecture](docs/ARCHITECTURE.md) |
| Rhythm units, independent tempos and print behavior | [Rhythm math](docs/RHYTHM-MATH.md) |
| Keyboard, touch and reduced-motion checks | [Accessibility](ACCESSIBILITY.md) |
| Source, package and browser integration | [Installation](docs/INSTALL.md) |
| Browser tests and exact source evidence | [Verification](docs/VERIFICATION.md) |
| Help, community standards and reproduction tips | [Support](SUPPORT.md) · [Contributing](CONTRIBUTING.md) · [Code of Conduct](CODE_OF_CONDUCT.md) |
| Release and private vulnerability routing | [Release gates](RELEASE.md) · [Security](SECURITY.md) |

Original source and art by Brajesh Kumar. See [LICENSE](LICENSE) and [NOTICE](NOTICE).
