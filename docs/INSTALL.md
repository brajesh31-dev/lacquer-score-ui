# Installation and integration

## Source gallery and isolated tools

Serve the checkout with `python3 -m http.server 8000`. Visit `/` for the gallery, `/tempo/` for the Tempo Clock alone, or `/examples/rehearsal-card/` for the two-tool example. Keep the folders intact because the examples use relative imports. Use a web server for module loading rather than `file://`.

## Published GitHub Packages

Set `@brajesh31-dev:registry=https://npm.pkg.github.com` in npm configuration and authenticate with a credential that can read the package. Use local credential handling such as a user-level npm configuration referencing an environment variable; do not include a token in project files, issue comments, logs or screenshots. Use `npm install @brajesh31-dev/lacquer-score-ui@1.0.0` for the umbrella. The standalone Tempo Clock package is `@brajesh31-dev/lacquer-score-ui-tempo`. See [versioned downloads](https://github.com/brajesh31-dev/lacquer-score-ui/releases) if you don't need registry authentication.

```js
import '@brajesh31-dev/lacquer-score-ui/tempo';
// Or import '@brajesh31-dev/lacquer-score-ui-tempo' instead.
```

Place `<lacquer-tempo></lacquer-tempo>` in the page. Use either the umbrella subpath or the standalone import for the same tag; mixing multiple versions in one document can leave the first definition in control. Check the [API reference](API.md) to decide whether to consume the component value or import a pure calculator.

## Offline install

Download the archive from the intended release and verify it against that release's checksum list, or use `npm pack ./tempo` from the checkout. In a separate application directory run `npm install --offline /absolute/path/to/the-downloaded.tgz`. The ten instruments have no runtime dependencies. Playwright is a development dependency used for the repository test suite.

## Troubleshooting

If a tag stays empty, check browser module requests and the first console error. Check the actual module URL when serving below a prefix. If npm returns an authorization error, verify the configured scope, authenticated account and package access without printing its credential. If the candidate is only on main, versioned archives may not contain changes from that candidate.
