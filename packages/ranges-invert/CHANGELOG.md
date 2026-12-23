# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## 7.0.0 (2026-12-23)

- feat(ranges-invert)!: require Node.js 20.19.4 or newer ([dfdbe29](https://github.com/codsen/codsen/commit/dfdbe295d2f33bfc75eacd754e639370e070c9b3))

### BREAKING CHANGES

- Node.js 18 is no longer supported; the minimum is now Node.js 20.19.4.

## 6.2.4 (2026-09-06)

### Performance Improvements

- Recorded a 21.95% higher normalized benchmark score than v6.1.3 (722,416 → 880,972).

## 6.2.2 (2026-08-22)

### Performance Improvements

- optimise package hot paths and JSON editing ([f3112bd](https://github.com/codsen/codsen/commit/f3112bd7fc0d7c9bc09312d3744c950691d72ca5))

## 6.2.0 (2026-08-19)

### Bug Fixes

- make validation diagnostics safe ([7b01074](https://github.com/codsen/codsen/commit/7b0107476f12734aeb8e82852ba980b187280110))
- resolve various review findings ([b60e9ee](https://github.com/codsen/codsen/commit/b60e9eeb499af94685cfb87b4970fe025be1fc10))
- retire direct publish aliases ([f98e31e](https://github.com/codsen/codsen/commit/f98e31eb89bc185471225664e610b55f34fbf648))

### Features

- add codsen-glob and migrate glob consumers ([5595a2b](https://github.com/codsen/codsen/commit/5595a2b267eaa6cb60072d037aef00b7a28edd42))
- refresh the tooling and generate with the latest dependencies ([781f802](https://github.com/codsen/codsen/commit/781f802911066a82a4533b0e5a3fcbd742d0dd83))

## 6.1.3 (2026-01-15)

### Performance Improvements

- Recorded a 11.75% higher normalized benchmark score than v6.0.30 (646,471 → 722,416).

## 6.0.30 (2025-10-08)

### Performance Improvements

- Recorded a 9.61% higher normalized benchmark score than v5.1.6 (589,791 → 646,471).

## 6.0.0 (2022-12-01)

### BREAKING CHANGES

- Minimum supported Node version is v14.18; we're dropping v12 support

## 5.2.0 (2022-08-12)

### Features

- export types ([4e6239a](https://github.com/codsen/codsen/commit/4e6239a381a9b9cc6da6a8c300d3dfe920081b92))
- export types ([11b5fb9](https://github.com/codsen/codsen/commit/11b5fb936ce20e0a77c3a09806773e1cd7695c50))

## 5.1.4 (2022-05-04)

### Performance Improvements

- Recorded a 39.65% higher normalized benchmark score than v5.1.3 (542,673 → 757,845).

## 5.1.1 (2022-04-11)

### Performance Improvements

- Recorded a 75.53% higher normalized benchmark score than v5.1.0 (399,726 → 701,652).

## 5.1.0 (2022-04-10)

### Features

- export defaults ([789335e](https://github.com/codsen/codsen/commit/789335e2d5612f94f3298d3dcf6d4d7fa553516b))

## 5.0.11 (2022-01-11)

### Performance Improvements

- Recorded a 4.47% higher normalized benchmark score than v5.0.10 (604,613 → 631,611).

## 5.0.9 (2021-12-24)

### Performance Improvements

- Recorded a 24.29% higher normalized benchmark score than v5.0.8 (537,314 → 667,817).

## 5.0.7 (2021-11-30)

### Performance Improvements

- Recorded a 90.31% higher normalized benchmark score than v5.0.5 (471,266 → 896,865).

## 5.0.0 (2021-09-09)

### Features

- migrate to ES Modules ([8c9d95d](https://github.com/codsen/codsen/commit/8c9d95d5dea0b769c2f070397141918a4893d575))

### BREAKING CHANGES

- programs now are in ES Modules and won't work with Common JS `require()`

## 4.1.0 (2021-05-24)

### Features

- config file based major bump blacklisting ([e15f9bb](https://github.com/codsen/codsen/commit/e15f9bba1c4fd5f847ac28b3f38fa6ee633f5dca))

## 4.0.15 (2021-04-11)

### Reverts

- Revert "chore: setup refresh" ([23cf206](https://github.com/codsen/codsen/commit/23cf206970a087ff0fa04e61f94d919f59ab3881))

## 4.0.1 (2021-01-28)

### Fixed

- add `testStats` to npmignore ([f3c84e9](https://github.com/codsen/codsen/commit/f3c84e95afc5514214312f913692d85b2e12eb29))

## 4.0.0 (2021-01-23)

### Features

- rewrite in TS and start using named exports ([e8f27b9](https://github.com/codsen/codsen/commit/e8f27b970a472e65d4da1d45789e867b797ca2c8))

### BREAKING CHANGES

- previously: `import rInvert from ...` - now `import { rInvert } from ...`

## 3.0.0 (2020-11-28)

Accidental version bump during migration to SourceHut. Sorry about that.

## 2.1.22 (2019-10-02)

### Performance Improvements

- remove `check-types-mini` and ordinal numbers dependencies ([e62326c](https://gitlab.com/codsen/codsen/commit/e62326c))

## 2.1.0 (2019-06-01)

### Features

- If ranges exceed reference string length, result is cropped (as opposed to error) ([c05d954](https://gitlab.com/codsen/codsen/commit/c05d954))
- null instead of ranges array produces whole input string ([e3ff153](https://gitlab.com/codsen/codsen/commit/e3ff153))
- `opts.skipChecks` and precautionary measures when it's on ([b129666](https://gitlab.com/codsen/codsen/commit/b129666))

## 1.4.0 (2019-01-20)

- Various documentation and setup tweaks after we migrated to monorepo
- Setup refresh: updated dependencies and all config files using automated tools

## 1.1.0 (2018-10-25)

- Updated all dependencies
- Restored coveralls.io reporting
- Restored unit test linting

## 1.0.0 (2018-06-09)

- Initial release
