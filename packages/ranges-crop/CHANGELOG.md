# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## 7.0.0 (2026-12-23)

- feat(ranges-crop)!: require Node.js 20.19.4 or newer ([4d8361b](https://github.com/codsen/codsen/commit/4d8361b007347155d27c9b2f3a097f1d18d6cced))

### BREAKING CHANGES

- Node.js 18 is no longer supported; the minimum is now Node.js 20.19.4.

## 6.2.2 (2026-08-22)

### Performance Improvements

- optimise package hot paths and JSON editing ([f3112bd](https://github.com/codsen/codsen/commit/f3112bd7fc0d7c9bc09312d3744c950691d72ca5))

## 6.2.1 (2026-08-19)

### Performance Improvements

- Recorded a 15.04% higher normalized benchmark score than v6.1.3 (1,074,135 → 1,235,710).

## 6.2.0 (2026-08-19)

### Bug Fixes

- make validation diagnostics safe ([7b01074](https://github.com/codsen/codsen/commit/7b0107476f12734aeb8e82852ba980b187280110))
- reject negative lengths and malformed ranges ([ecc208b](https://github.com/codsen/codsen/commit/ecc208b56b3aa7bc021f363d5ef5980b8a0a7bcb))
- resolve various review findings ([b60e9ee](https://github.com/codsen/codsen/commit/b60e9eeb499af94685cfb87b4970fe025be1fc10))
- retire direct publish aliases ([f98e31e](https://github.com/codsen/codsen/commit/f98e31eb89bc185471225664e610b55f34fbf648))

### Features

- add codsen-glob and migrate glob consumers ([5595a2b](https://github.com/codsen/codsen/commit/5595a2b267eaa6cb60072d037aef00b7a28edd42))
- refresh the tooling and generate with the latest dependencies ([781f802](https://github.com/codsen/codsen/commit/781f802911066a82a4533b0e5a3fcbd742d0dd83))

## 6.1.3 (2026-01-15)

### Performance Improvements

- Recorded a 6.73% higher normalized benchmark score than v6.0.30 (1,006,359 → 1,074,135).

## 6.0.0 (2022-12-01)

### BREAKING CHANGES

- Minimum supported Node version is v14.18; we're dropping v12 support

## 5.2.0 (2022-08-12)

### Features

- export types ([11b5fb9](https://github.com/codsen/codsen/commit/11b5fb936ce20e0a77c3a09806773e1cd7695c50))

## 5.1.3 (2022-05-04)

### Performance Improvements

- Recorded a 17.28% higher normalized benchmark score than v5.1.2 (1,074,477 → 1,260,107).

## 5.1.0 (2022-04-11)

### Features

- export defaults and version ([1107244](https://github.com/codsen/codsen/commit/1107244b45eff96ac1fc4ab992031ede0d10ba8c))

### Performance Improvements

- Recorded a 38.25% higher normalized benchmark score than v5.0.12 (892,465 → 1,233,857).

## 5.0.10 (2021-12-24)

### Performance Improvements

- Recorded a 5.56% higher normalized benchmark score than v5.0.9 (1,027,090 → 1,084,177).

## 5.0.7 (2021-11-30)

### Performance Improvements

- Recorded a 106.61% higher normalized benchmark score than v5.0.5 (851,305 → 1,758,916).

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

- rewrite in TS, start using named exports ([1db2eff](https://github.com/codsen/codsen/commit/1db2eff7ce161152d1f8e6f588994b76899673c4))

### BREAKING CHANGES

- previously: `import rCrop from ...` - now `import { rCrop } from ...`

## 3.0.0 (2020-11-28)

Accidental version bump during migration to SourceHut. Sorry about that.

## 2.1.0 (2020-09-07)

### Features

- discard any nulls among arrays ([d984ac0](https://gitlab.com/codsen/codsen/commit/d984ac0b05e9f16ed8d29c12d0b8650e0ddd473c))

## 2.0.35 (2019-10-02)

### Performance Improvements

- remove ordinal number package ([8129ceb](https://gitlab.com/codsen/codsen/commit/8129ceb))

## 1.3.0 (2019-01-20)

- Various documentation and setup tweaks after we migrated to monorepo
- Setup refresh: updated dependencies and all config files using automated tools

## 1.1.0 (2018-10-25)

- Updated all dependencies
- Restored coveralls.io reporting
- Restored unit test linting

## 1.0.0 (2018-08-16)

- Initial release
