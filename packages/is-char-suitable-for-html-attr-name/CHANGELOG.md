# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## 5.0.0 (2026-12-23)

- feat(is-char-suitable-for-html-attr-name)!: require Node.js 20.19.4 or newer ([cb8edd0](https://github.com/codsen/codsen/commit/cb8edd0f794b1c5968f2b2a85d18f2fa3c3e9e53))

### BREAKING CHANGES

- Node.js 18 is no longer supported; the minimum is now Node.js 20.19.4.

## 4.2.3 (2026-09-09)

### Bug Fixes

- **is-char-suitable-for-html-attr-name:** inspect leading punctuation consistently ([fcfb60d](https://github.com/codsen/codsen/commit/fcfb60d5cd00b9055db415f9e83da4cdbd6c1c17))
- **is-char-suitable-for-html-attr-name:** recognize Unicode attribute characters ([5688ddc](https://github.com/codsen/codsen/commit/5688ddcddfdf4135b83c5ba8ba76b90cb09b198a))

## 4.2.2 (2026-09-06)

### Performance Improvements

- optimise package hot paths and JSON editing ([f3112bd](https://github.com/codsen/codsen/commit/f3112bd7fc0d7c9bc09312d3744c950691d72ca5))

## 4.2.0 (2026-08-19)

### Bug Fixes

- resolve various review findings ([b60e9ee](https://github.com/codsen/codsen/commit/b60e9eeb499af94685cfb87b4970fe025be1fc10))
- retire direct publish aliases ([f98e31e](https://github.com/codsen/codsen/commit/f98e31eb89bc185471225664e610b55f34fbf648))

### Features

- add codsen-glob and migrate glob consumers ([5595a2b](https://github.com/codsen/codsen/commit/5595a2b267eaa6cb60072d037aef00b7a28edd42))
- refresh the tooling and generate with the latest dependencies ([781f802](https://github.com/codsen/codsen/commit/781f802911066a82a4533b0e5a3fcbd742d0dd83))

## 4.1.3 (2026-01-15)

### Performance Improvements

- Recorded a 14.07% higher normalized benchmark score than v4.0.19 (35,431,592 → 40,415,367).

## 4.0.0 (2022-12-01)

### BREAKING CHANGES

- Minimum supported Node version is v14.18; we're dropping v12 support

## 3.2.0 (2022-08-12)

### Features

- export types ([11b5fb9](https://github.com/codsen/codsen/commit/11b5fb936ce20e0a77c3a09806773e1cd7695c50))

## 3.1.2 (2022-07-05)

### Performance Improvements

- Recorded a 122.58% higher normalized benchmark score than v3.1.1 (80,057,869 → 178,191,125).

## 3.1.1 (2022-04-18)

### Performance Improvements

- Recorded a 5.35% higher normalized benchmark score than v3.1.0 (75,992,753 → 80,057,869).

## 3.1.0 (2022-04-10)

### Features

- export version ([bccad1c](https://github.com/codsen/codsen/commit/bccad1c2487cd265f5908541060c37d5074408c2))

## 3.0.12 (2022-01-22)

### Performance Improvements

- Recorded a 5.77% higher normalized benchmark score than v3.0.11 (79,086,670 → 83,651,781).

## 3.0.9 (2021-12-24)

### Performance Improvements

- Recorded a 13.55% higher normalized benchmark score than v3.0.8 (115,872,886 → 131,576,541).

## 3.0.8 (2021-12-24)

### Performance Improvements

- Recorded a 4.25% higher normalized benchmark score than v3.0.7 (111,147,839 → 115,872,886).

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

## 2.0.1 (2021-01-28)

### Fixed

- add `testStats` to npmignore ([f3c84e9](https://github.com/codsen/codsen/commit/f3c84e95afc5514214312f913692d85b2e12eb29))

## 2.0.0 (2021-01-23)

### Features

- rewrite in TS, start using named exports ([f0934ca](https://github.com/codsen/codsen/commit/f0934ca364c51fcb1efb63aad717f794daf3d443))

### BREAKING CHANGES

- previously: `import isAttrNameChar from ...` - now `import { isAttrNameChar } from ...`

## 1.2.0 (2020-11-28)

Accidental version bump during migration to SourceHut. Sorry about that.

## 1.1.0 (2020-04-13)

### Features

- initial scaffolding ([0da2f83](https://gitlab.com/codsen/codsen/commit/0da2f83eac662c8b0f2c82e3dfcfe79f5ef4fd23))
