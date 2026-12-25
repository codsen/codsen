# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## 5.0.0 (2026-12-23)

- feat(is-html-tag-opening)!: require Node.js 20.19.4 or newer ([5074c92](https://github.com/codsen/codsen/commit/5074c92950c26f427034aba288c6c34c3841143d))

### BREAKING CHANGES

- Node.js 18 is no longer supported; the minimum is now Node.js 20.19.4.

## 4.2.7 (2026-11-04)

### Bug Fixes

- **is-html-tag-opening:** bound malformed tag recognition time ([96c2ef0](https://github.com/codsen/codsen/commit/96c2ef0c40596937bd24bad6370e5ac5a4afdcaf))

## 4.2.4 (2026-09-06)

### Performance Improvements

- Recorded a 123.62% higher normalized benchmark score than v4.1.3 (17,238 → 38,547).

## 4.2.2 (2026-08-22)

### Performance Improvements

- optimise package hot paths and JSON editing ([f3112bd](https://github.com/codsen/codsen/commit/f3112bd7fc0d7c9bc09312d3744c950691d72ca5))

## 4.2.0 (2026-08-19)

### Bug Fixes

- make validation diagnostics safe ([7b01074](https://github.com/codsen/codsen/commit/7b0107476f12734aeb8e82852ba980b187280110))
- resolve various review findings ([b60e9ee](https://github.com/codsen/codsen/commit/b60e9eeb499af94685cfb87b4970fe025be1fc10))
- retire direct publish aliases ([f98e31e](https://github.com/codsen/codsen/commit/f98e31eb89bc185471225664e610b55f34fbf648))

### Features

- add codsen-glob and migrate glob consumers ([5595a2b](https://github.com/codsen/codsen/commit/5595a2b267eaa6cb60072d037aef00b7a28edd42))
- refresh the tooling and generate with the latest dependencies ([781f802](https://github.com/codsen/codsen/commit/781f802911066a82a4533b0e5a3fcbd742d0dd83))

## 4.0.0 (2022-12-01)

### BREAKING CHANGES

- Minimum supported Node version is v14.18; we're dropping v12 support

## 3.1.0 (2022-08-12)

### Features

- export types ([dd81890](https://github.com/codsen/codsen/commit/dd81890caac1b1d7828065ec27d13d59afd876a5))
- export types ([11b5fb9](https://github.com/codsen/codsen/commit/11b5fb936ce20e0a77c3a09806773e1cd7695c50))

## 3.0.15 (2022-04-18)

### Fixed

- tweak types ([6e721d2](https://github.com/codsen/codsen/commit/6e721d2872d07182718d0ab4e54e213e62a88b17))

## 3.0.0 (2021-09-09)

### Features

- migrate to ES Modules ([8c9d95d](https://github.com/codsen/codsen/commit/8c9d95d5dea0b769c2f070397141918a4893d575))

### BREAKING CHANGES

- programs now are in ES Modules and won't work with Common JS `require()`

## 2.1.0 (2021-05-24)

### Features

- config file based major bump blacklisting ([e15f9bb](https://github.com/codsen/codsen/commit/e15f9bba1c4fd5f847ac28b3f38fa6ee633f5dca))

## 2.0.15 (2021-04-11)

### Reverts

- Revert "chore: setup refresh" ([23cf206](https://github.com/codsen/codsen/commit/23cf206970a087ff0fa04e61f94d919f59ab3881))

## 2.0.9 (2021-03-23)

### Fixed

- address the `opts.allowCustomTagNames` in context of malformed closing tags ([0a785fa](https://github.com/codsen/codsen/commit/0a785faa2a0e7821007fa9c9665bc247ac4cc6b2))
- better detection of missing opening bracket when slash + known tag name follows ([b569953](https://github.com/codsen/codsen/commit/b56995356d6b449851ba1fc4a9e4e1b7bc220770))

## 2.0.1 (2021-01-28)

### Fixed

- add `testStats` to npmignore ([f3c84e9](https://github.com/codsen/codsen/commit/f3c84e95afc5514214312f913692d85b2e12eb29))

## 2.0.0 (2021-01-23)

### Features

- rewrite in TS, start using named exports ([7842225](https://github.com/codsen/codsen/commit/7842225bff3505a6c154a2f80089e2ae6a9aedc1))

### BREAKING CHANGES

- previously, you'd consume like: `import isOpening from ...` - now `import { isOpening } from ...`

## 1.10.1 (2020-12-15)

### Performance Improvements

- improve from 1.91 opts/sec to 186.179 opts/sec in one branch (eadc8ee)

## 1.10.0 (2020-12-13)

### Features

- improve the broken tag recognition, set up more exhaustive tests (811a166), closes #1

## 1.9.0 (2020-11-28)

Accidental version bump during migration to SourceHut. Sorry about that.

## 1.8.0 (2020-09-07)

### Features

- add type checks and split tests into multiple files (6a40e8b)

## 1.7.0 (2020-03-16)

### Fixed

- require that tag name would not be followed by equal sign (9081082)

### Features

- add more tests and finally fix the dashes in front of tag names (2a36483)
- make the requirements more strict for when opening bracket is missing (a672d99)
- `opts.skipOpeningBracket` (6238e92)
- require that tag names matched if !opts.allowCustomTagNames (0638865)
- require that tag names would not start with a dash (messes up broken comment tag logic) (e0ff061)

## 1.6.0 (2020-02-09)

### Features

- `opts.allowCustomTagNames` (1771e43)

## 1.5.0 (2019-12-27)

### Features

- recognise tags that have attributes with no quotes (cfe677c)

## 1.4.0 (2019-12-21)

### Features

- recognise unknown html attributes with dashes (d13d043)

## 1.3.0 (2019-12-14)

### Features

- add one more type of char arrangement - slash in front, confirmed tag name follows (8d1ecc9)

## 1.2.0 (2019-11-18)

### Features

- improve the algorithm to include way more broken tag cases (fd94b61)
- loosen the requirements for the character that follows recognised tag name sequence (6201e2b)

## 1.1.0 (2019-11-02)

### Features

- init (04dfb3b)
- recognise any html tags which start with bracket followed by a known tag name (3ac6327)

## 1.0.0 (2019-11-01)

- First public release
