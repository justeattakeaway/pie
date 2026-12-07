---
"@justeattakeaway/pie-monorepo-utils": patch
---

[Changed] - The snapshot comment scripts take the published packages as input.
[Added] - A comment that names the packages that are not on npm yet, with a link to the CI Tooling docs.
[Added] - Danger checks for the npm setup of new packages: a new package needs a snapshot on npm before its PR merges, and the Version Packages PR that first releases it needs the `npm-trusted-publisher-added` label. Danger assigns the author of the package to that PR.
[Fixed] - The snapshot failure comment links to the CI Tooling docs, not to a wiki page that no longer exists.
