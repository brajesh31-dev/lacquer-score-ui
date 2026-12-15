# Contributing to Lacquer Score

The kit is a silent rehearsal tool. Keep instruments usable both in the gallery and on their isolated routes. Changes to rhythm semantics should document units, limits and which values are provisional, accepted or calculated. Changes to artwork should preserve the visual indicators that identify rows and status, even when motion is disabled.

## Set up a local review

Use the Node version used by the Pages workflow and install with `npm ci`. Run `python3 -m http.server 8000` from the source root for a quick visual pass. For the distribution and behavior gate, run `npm test`, `npm run build` and `npm run test:browser` with Chromium installed. [Verification](docs/VERIFICATION.md) explains exact SHA and screenshot evidence.

## Work on one surface

1. Identify the standalone instrument and write a short expected-versus-actual example. Use invented rhythms.
2. If changing math, add a value you can calculate by hand. Include units and avoid rounding prior to the display stage. If changing UI, distinguish the draft from the value listeners receive.
3. Try native keyboard controls, a narrow touch viewport and reduced motion. For the Beat Grid, check saving and restoring separately from visual audition. For Count-in, verify that cancellation never generates Go or a successful completion.
4. Keep one meaningful file per commit. Check the release workflow boundaries separately before proposing any change to distribution.

A bug report should have the exact browser, route, release/commit, inputs and outcome. Discussion of expected timing is welcome before proposing behavior changes. See [support](SUPPORT.md), [conduct standards](CODE_OF_CONDUCT.md), and [private reporting](SECURITY.md).
