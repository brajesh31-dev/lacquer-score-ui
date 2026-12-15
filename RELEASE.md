# Release verification

The gallery and published packages are separate distribution surfaces. Updating main can deploy Pages without creating a tag or changing earlier package versions. Never substitute the Pages revision marker for proof of an npm or GitHub Packages release.

## Candidate checklist

1. Record the exact source SHA. Run package tests, audit, Pages build and browser interactions, and check the corresponding hosted runs.
2. Inspect native security findings and open issues/PRs, not only workflow job summaries. Preserve all unique work and never overwrite a published release.
3. Confirm live `version.json` matches deployed source and repeat the interaction you changed.
4. Check that the archive manifest covers intended files, download the artifacts, verify checksums, and clean-install the umbrella and individual archives before relying on them. Check hosted registry access separately if it is part of the release.
5. Only publish a new version if authorized and all applicable gates are met. Public npm publication is reserved for the repository owner.

See [local verification](docs/VERIFICATION.md) and [installation](docs/INSTALL.md).
