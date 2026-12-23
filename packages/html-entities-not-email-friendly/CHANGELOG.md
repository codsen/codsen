# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## 0.11.0 (2026-12-23)

- feat(html-entities-not-email-friendly)!: require Node.js 20.19.4 or newer ([94ce5ca](https://github.com/codsen/codsen/commit/94ce5cabf05facaf049140b8bf56c0cb32b99ca1))

### BREAKING CHANGES

- Node.js 18 is no longer supported; the minimum is now Node.js 20.19.4.

## 0.10.1 (2026-09-06)

### Bug Fixes

- **html-entities-not-email-friendly:** preserve Unicode values in generated replacements ([2a0089f](https://github.com/codsen/codsen/commit/2a0089f6443116dee810670331387718d7c928a5))

### Performance Improvements

- Recorded a 32.89% higher normalized benchmark score than v0.9.3 (6,877 → 9,139).

- optimise package hot paths and JSON editing ([f3112bd](https://github.com/codsen/codsen/commit/f3112bd7fc0d7c9bc09312d3744c950691d72ca5))

## 0.10.0 (2026-08-19)

### Bug Fixes

- resolve various review findings ([b60e9ee](https://github.com/codsen/codsen/commit/b60e9eeb499af94685cfb87b4970fe025be1fc10))
- retire direct publish aliases ([f98e31e](https://github.com/codsen/codsen/commit/f98e31eb89bc185471225664e610b55f34fbf648))

### Features

- add codsen-glob and migrate glob consumers ([5595a2b](https://github.com/codsen/codsen/commit/5595a2b267eaa6cb60072d037aef00b7a28edd42))
- refresh the tooling and generate with the latest dependencies ([781f802](https://github.com/codsen/codsen/commit/781f802911066a82a4533b0e5a3fcbd742d0dd83))

## 0.8.0 (2022-12-01)

### BREAKING CHANGES

- Minimum supported Node version is v14.18; we're dropping v12 support

## 0.7.0 (2022-08-12)

### Features

- export types ([11b5fb9](https://github.com/codsen/codsen/commit/11b5fb936ce20e0a77c3a09806773e1cd7695c50))

## 0.6.14 (2022-07-05)

### Performance Improvements

- Recorded a 154.72% higher normalized benchmark score than v0.6.13 (5,980 → 15,232).

## 0.6.13 (2022-04-18)

### Performance Improvements

- Recorded a 5.04% higher normalized benchmark score than v0.6.12 (5,693 → 5,980).

## 0.6.11 (2022-01-11)

### Performance Improvements

- Recorded a 18.69% higher normalized benchmark score than v0.6.10 (5,585 → 6,629).

## 0.6.9 (2021-12-24)

### Performance Improvements

- Recorded a 15.38% higher normalized benchmark score than v0.6.8 (5,636 → 6,503).

## 0.6.7 (2021-11-30)

### Performance Improvements

- Recorded a 32.93% higher normalized benchmark score than v0.6.5 (12,944 → 17,206).

## 0.6.0 (2021-09-09)

### Features

- migrate to ES Modules ([8c9d95d](https://github.com/codsen/codsen/commit/8c9d95d5dea0b769c2f070397141918a4893d575))

### BREAKING CHANGES

- programs now are in ES Modules and won't work with Common JS `require()`

## 0.5.0 (2021-05-24)

### Features

- config file based major bump blacklisting ([e15f9bb](https://github.com/codsen/codsen/commit/e15f9bba1c4fd5f847ac28b3f38fa6ee633f5dca))

## 0.4.15 (2021-04-11)

### Reverts

- Revert "chore: setup refresh" ([23cf206](https://github.com/codsen/codsen/commit/23cf206970a087ff0fa04e61f94d919f59ab3881))

## 0.4.1 (2021-01-28)

### Fixed

- add `testStats` to npmignore ([f3c84e9](https://github.com/codsen/codsen/commit/f3c84e95afc5514214312f913692d85b2e12eb29))

## 0.4.0 (2021-01-23)

### Features

- rewrite in TS ([4947140](https://github.com/codsen/codsen/commit/494714035c05838f95265772d0f6b4dad0d23db9))

## 0.3.0 (2020-11-28)

Accidental version bump during migration to SourceHut. Sorry about that.

## 0.2.0 (2020-04-18)

### Features

- add `notEmailFriendlySetOnly` and `notEmailFriendlyLowercaseSetOnly`. 288% perf gain ([22b4e9b](https://gitlab.com/codsen/codsen/commit/22b4e9b5dbe02a27c513f0a02d52fe54c496c0a0))

## 0.1.0 (2019-08-26)

### Features

- initial release ([8186969](https://gitlab.com/codsen/codsen/commit/8186969))
