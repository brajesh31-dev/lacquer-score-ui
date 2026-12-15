# Security policy

## Private reporting

Use the repository’s [private vulnerability reporting page](https://github.com/brajesh31-dev/lacquer-score-ui/security/advisories/new) if enabled. If it is unavailable, contact a maintainer privately and first request a safe disclosure channel. Do not open public issues with credentials or a sensitive example. Provide the source revision, affected component or workflow, browser, observed impact and a synthetic reproduction. See [support](SUPPORT.md) for normal interaction problems.

## Boundaries

The standalone runtime has no default audio input, score uploads or network storage. The gallery is served by GitHub Pages, and server logs and registry access are handled by the relevant host. Integrated applications choose their own network, logging and storage design. No user should be asked to send a score or to paste a registry token into a report. Use an environment-backed credential outside committed npm configuration and read-only access for installs.

## Review and existing versions

Evaluate current main and the latest published release separately; a source-only fix is not yet in existing archives. Inspect CodeQL, dependency alerts, secret scanning and malware checks as separate evidence. Do not rewrite published versions. If an artifact is affected, identify its exact name/version and communicate a fixed revision or workaround only once verified.
