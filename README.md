# Lacquer Score UI

![Carved lacquer notebook with cool strings and copper playhead](docs/hero.svg)

Ten silent browser instruments for rhythm arrangement and deliberate practice. Start with an eight-step beat grid, then measure, compare, and annotate your playing. No sample libraries, audio, or uploads are required.

Run `python3 -m http.server 8000` and open `http://localhost:8000/` to use every component in the gallery.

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

Install a standalone scoped archive `@brajesh31-dev/lacquer-score-ui-{slug}` by running `npm pack ./beat` (or another slug) then `npm install --offline /absolute/path/to/archive.tgz` in a separate project. The umbrella `@brajesh31-dev/lacquer-score-ui` packs via `npm pack .`.

Read [API](docs/API.md), [choreography](docs/ARCHITECTURE.md), [accessibility](ACCESSIBILITY.md), and [verification](docs/VERIFICATION.md). Local package archives do not imply hosted publication. See [release gates](RELEASE.md). Original source and art by Brajesh Kumar, [MIT](LICENSE).

## Hosted tools and archives

[Live gallery](https://brajesh31-dev.github.io/lacquer-score-ui/) · [Versioned downloads](https://github.com/brajesh31-dev/lacquer-score-ui/releases).

Use `https://npm.pkg.github.com` for the `@brajesh31-dev` scope and authenticate locally before installing `@brajesh31-dev/lacquer-score-ui@1.0.0` or a tool from the table. Browser-only projects can serve the tagged download without a registry account. This instrument is intentionally silent.
