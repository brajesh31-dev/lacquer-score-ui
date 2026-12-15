# Verification

## Before proposing a change

1. Install repository tooling with `npm ci`. Install a clean browser with `npx playwright install chromium` (or set `CHROMIUM_BIN` to a compatible executable).
2. Run `npm test`, then `GITHUB_SHA="$(git rev-parse HEAD)" npm run build`.
3. Run `npm run test:browser`. The suite serves the exact built output on loopback; it checks the landing gallery, ten isolated routes, pad focus and input, transport, calculators, touch and reduced motion at 390 px. Set `PROJECT_EVIDENCE` to save screenshots and motion samples.
4. Validate distribution separately: inspect `npm pack --dry-run`, test an offline install in a clean folder and compare existing release downloads against their published checksums. A local pack is not evidence of registry publication.

## Rehearsal card regression

From the mobile scene, open the built `/examples/rehearsal-card/` route. Verify that the card starts at “Measure 2000 ms · Swing 335 + 165 ms”, changing the first beats field to 5 gives 2500 ms without changing swing, clearing it disables Print without losing the swing result, and entering 4 restores the original figures and enables Print. The browser test asserts that the viewport stays 390 CSS pixels wide. Check actual print preview manually when changing print CSS; the automated test doesn't validate pagination in system print dialogs.

## Hosted evidence

Check the Pages run for the same SHA, compare the SHA in live `version.json`, and repeat the public route smoke test. CodeQL, dependency alerts, secret scanning and malware checks have different scopes. A green workflow and an empty alert view are separate facts; report which ones you inspected. Do not mark an existing release upgraded simply because Pages deployed a new commit.
