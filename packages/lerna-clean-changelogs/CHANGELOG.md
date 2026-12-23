# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## 6.0.0 (2026-12-23)

- feat(lerna-clean-changelogs)!: require Node.js 20.19.4 or newer ([717cc00](https://github.com/codsen/codsen/commit/717cc0013424e3607d45270eba86968683e8851f))

### BREAKING CHANGES

- Node.js 18 is no longer supported; the minimum is now Node.js 20.19.4.

## 5.2.5 (2026-09-09)

### Bug Fixes

- **lerna-clean-changelogs:** clean CR-only and mixed line endings ([315a319](https://github.com/codsen/codsen/commit/315a31938fa10370172b66e137efe5a9bf70d961))
- **lerna-clean-changelogs:** preserve asterisk thematic breaks ([f7c6441](https://github.com/codsen/codsen/commit/f7c64414802fd7ca8fc8080488f7bbd231d78bcc))
- **lerna-clean-changelogs:** preserve headings for retained changes ([ec60169](https://github.com/codsen/codsen/commit/ec60169559dabdcad6bbb5d01e1f69a5b132ce6e))
- **lerna-clean-changelogs:** preserve literal code during cleanup ([16c1692](https://github.com/codsen/codsen/commit/16c16929ea35bc23301b4f17e916d34c6804a503))
- **lerna-clean-changelogs:** return valid empty cleanup results ([523cae6](https://github.com/codsen/codsen/commit/523cae68eae043f52a0e070585935f2ece538a65))
- **lerna-clean-changelogs:** unwrap complete version heading links ([80c20e9](https://github.com/codsen/codsen/commit/80c20e97c665d5eac20227a9d3b051c6ddb86efc))

### Performance Improvements

- **lerna-clean-changelogs:** collect retained lines in linear time ([2927410](https://github.com/codsen/codsen/commit/29274106f0d6050ba305e13644905b0a7850ea5b))

## 5.2.4 (2026-09-06)

### Performance Improvements

- Recorded a 2.38% higher normalized benchmark score than v5.1.3 (286,484 → 293,301).

## 5.2.2 (2026-08-22)

### Performance Improvements

- optimise package hot paths and JSON editing ([f3112bd](https://github.com/codsen/codsen/commit/f3112bd7fc0d7c9bc09312d3744c950691d72ca5))

## 5.2.0 (2026-08-19)

### Bug Fixes

- make validation diagnostics safe ([7b01074](https://github.com/codsen/codsen/commit/7b0107476f12734aeb8e82852ba980b187280110))
- resolve various review findings ([b60e9ee](https://github.com/codsen/codsen/commit/b60e9eeb499af94685cfb87b4970fe025be1fc10))
- retire direct publish aliases ([f98e31e](https://github.com/codsen/codsen/commit/f98e31eb89bc185471225664e610b55f34fbf648))

### Features

- add codsen-glob and migrate glob consumers ([5595a2b](https://github.com/codsen/codsen/commit/5595a2b267eaa6cb60072d037aef00b7a28edd42))
- refresh the tooling and generate with the latest dependencies ([781f802](https://github.com/codsen/codsen/commit/781f802911066a82a4533b0e5a3fcbd742d0dd83))

## 5.0.8 (2023-04-16)

### Bug Fixes

- tap `codsen-utils` ([514579e](https://github.com/codsen/codsen/commit/514579edb10d5877faed7b794e382cd17cd91fee))

## 5.0.0 (2022-12-01)

### BREAKING CHANGES

- Minimum supported Node version is v14.18; we're dropping v12 support

## 4.2.2 (2022-08-27)

### Fixed

- support windows CRLF line endings ([4f6195a](https://github.com/codsen/codsen/commit/4f6195a1bfa8f21f18540c90b4963f17c433980c))

## 4.2.0 (2022-08-12)

### Features

- export types ([c3e7f82](https://github.com/codsen/codsen/commit/c3e7f82300e53adef3fe2c8b3f79e74fb379d12b))
- export types ([11b5fb9](https://github.com/codsen/codsen/commit/11b5fb936ce20e0a77c3a09806773e1cd7695c50))

## 4.1.3 (2022-07-26)

### Performance Improvements

- Recorded a 7.91% higher normalized benchmark score than v4.1.2 (419,312 → 452,472).

## 4.1.2 (2022-07-05)

### Performance Improvements

- Recorded a 44.9% higher normalized benchmark score than v4.1.1 (289,382 → 419,312).

## 4.1.1 (2022-04-18)

### Fixed

- tweak types ([97ea400](https://github.com/codsen/codsen/commit/97ea4001c1bb6bf1a9a09d36fa2d1694f2c4d974))

### Performance Improvements

- Recorded a 2.62% higher normalized benchmark score than v4.1.0 (281,990 → 289,382).

## 4.1.0 (2022-04-10)

### Features

- export defaults ([4bc7c0f](https://github.com/codsen/codsen/commit/4bc7c0fd98f3c2e768df04a8e34b6465d04835d9))

### Performance Improvements

- Recorded a 29.38% higher normalized benchmark score than v4.0.0 (217,958 → 281,990).

## 4.0.0 (2022-01-22)

### Fixed

- set options as a plain object ([814cf09](https://github.com/codsen/codsen/commit/814cf090d14c9810b2cf6074fad316fa43d125c8)), closes [#36](https://github.com/codsen/codsen/issues/36)

### BREAKING CHANGES

- from now, the options should be set as a plain object, ie. { extras: true }

### Performance Improvements

- Recorded a 6.96% higher normalized benchmark score than v3.0.11 (203,771 → 217,958).

## 3.0.9 (2021-12-24)

### Performance Improvements

- Recorded a 30.44% higher normalized benchmark score than v3.0.8 (306,126 → 399,323).

## 3.0.7 (2021-11-30)

### Performance Improvements

- Recorded a 24.78% higher normalized benchmark score than v3.0.5 (343,186 → 428,230).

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

- rewrite in TS, start using named exports ([8c676f4](https://github.com/codsen/codsen/commit/8c676f4ea31ad71b4429d22c2bc095738562da97))

### BREAKING CHANGES

- previously you'd consume like: `import cleanChangelogs from ...` - now `import { cleanChangelogs } from ...`

## 1.5.0 (2020-11-29)

### Features

- fix for SourceHut deep links ([d3bb023](https://git.sr.ht/~royston/codsen/commit/d3bb0235c7bfe507847399544c55ae29808629ed))

## 1.4.0 (2020-11-28)

Accidental version bump during migration to SourceHut. Sorry about that.

## 1.3.53 (2020-04-26)

### Fixed

- harden the eslint rules set and make all tests pass again ([29df39e](https://gitlab.com/codsen/codsen/commit/29df39eb787ff5b3a0636ed4ea7df6056f5a0451))

## 1.2.0 (2019-02-01)

### Features

- Set default list item format to dashes (not asterisks) to match Prettier ([16c2200](https://gitlab.com/codsen/codsen/commit/16c2200))

## 1.1.0 (2019-01-31)

### Features

- Remove excessive blank lines and convert list item bullets to asterisks ([f53d14b](https://gitlab.com/codsen/codsen/commit/f53d14b))

## 1.0.0 (2019-01-20)

- First public release
