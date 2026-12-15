# Verification

Run `npm test`, build with `GITHUB_SHA="$(git rev-parse HEAD)" npm run build`, then run `npm run test:browser`. Install Chromium via `npm ci` then `npx playwright install chromium`, or set `CHROMIUM_BIN` to a compatible local executable. Set `PROJECT_EVIDENCE` to save screenshots. Browser tests use the built output.
