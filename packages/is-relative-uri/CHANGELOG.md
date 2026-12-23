# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## 6.0.0 (2026-12-23)

- feat(is-relative-uri)!: require Node.js 20.19.4 or newer ([ec3d671](https://github.com/codsen/codsen/commit/ec3d671f82581f64ed010a982cbc4fa1871461c3))

### BREAKING CHANGES

- Node.js 18 is no longer supported; the minimum is now Node.js 20.19.4.

## 5.2.1 (2026-09-06)

### Performance Improvements

- optimise package hot paths and JSON editing ([f3112bd](https://github.com/codsen/codsen/commit/f3112bd7fc0d7c9bc09312d3744c950691d72ca5))

## 5.2.0 (2026-08-19)

### Bug Fixes

- resolve various review findings ([b60e9ee](https://github.com/codsen/codsen/commit/b60e9eeb499af94685cfb87b4970fe025be1fc10))
- retire direct publish aliases ([f98e31e](https://github.com/codsen/codsen/commit/f98e31eb89bc185471225664e610b55f34fbf648))

### Features

- add codsen-glob and migrate glob consumers ([5595a2b](https://github.com/codsen/codsen/commit/5595a2b267eaa6cb60072d037aef00b7a28edd42))
- refresh the tooling and generate with the latest dependencies ([781f802](https://github.com/codsen/codsen/commit/781f802911066a82a4533b0e5a3fcbd742d0dd83))

### Performance Improvements

## 5.1.3 (2026-01-15)

### Performance Improvements

- Recorded a 15.44% higher normalized benchmark score than v5.0.30 (1,007,906 → 1,163,536).

## 5.0.0 (2022-12-01)

### BREAKING CHANGES

- Minimum supported Node version is v14.18; we're dropping v12 support

## 4.2.0 (2022-08-12)

### Features

- export types ([0df9f25](https://github.com/codsen/codsen/commit/0df9f258c1b9ea4fc5950a659fe5bf3088b3b0ce))
- export types ([11b5fb9](https://github.com/codsen/codsen/commit/11b5fb936ce20e0a77c3a09806773e1cd7695c50))

## 4.1.7 (2022-07-26)

### Performance Improvements

- Recorded a 11.04% higher normalized benchmark score than v4.1.6 (1,516,840 → 1,684,365).

## 4.1.6 (2022-07-05)

### Performance Improvements

- Recorded a 7.17% higher normalized benchmark score than v4.1.5 (1,415,379 → 1,516,840).

## 4.1.5 (2022-05-04)

### Performance Improvements

- Recorded a 14.97% higher normalized benchmark score than v4.1.3 (1,231,069 → 1,415,379).

## 4.1.4 (2022-04-24)

### Fixed

- remove unused `opts.offset` ([5254d4f](https://github.com/codsen/codsen/commit/5254d4fac499ff76a2a79411fa5e8a3faabf9ee0))

## 4.1.3 (2022-04-18)

### Fixed

- tweak types ([31171bd](https://github.com/codsen/codsen/commit/31171bdefeb649413b2dd3700490b6d293a16c25))

### Performance Improvements

- Recorded a 35.16% higher normalized benchmark score than v4.1.2 (910,834 → 1,231,069).

## 4.1.0 (2022-04-10)

### Features

- export defaults ([ac9dac8](https://github.com/codsen/codsen/commit/ac9dac8f74e885ccad7d22fbd6837d1111855ba4))

### Performance Improvements

- Recorded a 22.85% higher normalized benchmark score than v4.0.12 (1,072,432 → 1,317,431).

## 4.0.9 (2021-12-24)

### Performance Improvements

- Recorded a 20.17% higher normalized benchmark score than v4.0.8 (1,364,931 → 1,640,171).

## 4.0.0 (2021-09-09)

### Features

- migrate to ES Modules ([8c9d95d](https://github.com/codsen/codsen/commit/8c9d95d5dea0b769c2f070397141918a4893d575))

### BREAKING CHANGES

- programs now are in ES Modules and won't work with Common JS `require()`

## 3.1.0 (2021-05-24)

### Features

- config file based major bump blacklisting ([e15f9bb](https://github.com/codsen/codsen/commit/e15f9bba1c4fd5f847ac28b3f38fa6ee633f5dca))

## 3.0.15 (2021-04-11)

### Reverts

- Revert "chore: setup refresh" ([23cf206](https://github.com/codsen/codsen/commit/23cf206970a087ff0fa04e61f94d919f59ab3881))

## 3.0.1 (2021-01-28)

### Fixed

- add `testStats` to npmignore ([f3c84e9](https://github.com/codsen/codsen/commit/f3c84e95afc5514214312f913692d85b2e12eb29))

## 3.0.0 (2021-01-23)

### Features

- rewrite in TS, start using named exports ([3fd9024](https://github.com/codsen/codsen/commit/3fd9024adfb009998283f0c2fafcd17a930d0573))

### BREAKING CHANGES

- previously: `import isRel from ...` - now `import { isRel } from ...`

## 2.0.0 (2020-11-28)

Accidental version bump during migration to SourceHut. Sorry about that.

## 1.0.0 (2020-01-11)

### Features

- algorithm improvements and more unit tests ([c0b51d4](https://gitlab.com/codsen/codsen/commit/c0b51d489b02159377a73f76edbc8e68411b5195))
- dot dot not-slash ([5ce819d](https://gitlab.com/codsen/codsen/commit/5ce819d3053133f4b4728f0ccc8fde34650f5ff1))
- init ([7d0891a](https://gitlab.com/codsen/codsen/commit/7d0891a1679aa10d9c30757f6e82f84d53c151c1))
- more hash-checks ([5689915](https://gitlab.com/codsen/codsen/commit/5689915d279696cb9f9a2491f8fbf2fc60c25da8))
- `opts.flagUpUrisWithSchemes` ([063d601](https://gitlab.com/codsen/codsen/commit/063d601cd740f041daf934cedd1c944e4cd53e30))

### BREAKING CHANGES

- init

## 1.0.0 (2020-01-12)

- First public release
