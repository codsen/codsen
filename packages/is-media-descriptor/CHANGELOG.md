# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## 6.0.0 (2026-12-23)

- feat(is-media-descriptor)!: require Node.js 20.19.4 or newer ([5e64219](https://github.com/codsen/codsen/commit/5e6421937826c40911d41edaaff8666a4e4d6674))

### BREAKING CHANGES

- Node.js 18 is no longer supported; the minimum is now Node.js 20.19.4.

## 5.2.4 (2026-09-06)

### Bug Fixes

- **is-media-descriptor:** replace leven with bounded typo matching ([6b47a49](https://github.com/codsen/codsen/commit/6b47a49f00bf0c74239411c91550b2fd30ba1462))

## 5.2.2 (2026-08-22)

### Performance Improvements

- optimise package hot paths and JSON editing ([f3112bd](https://github.com/codsen/codsen/commit/f3112bd7fc0d7c9bc09312d3744c950691d72ca5))

## 5.2.1 (2026-08-19)

### Performance Improvements

- Recorded a 2.7% higher normalized benchmark score than v5.1.3 (911,068 → 935,698).

## 5.2.0 (2026-08-19)

### Bug Fixes

- resolve various review findings ([b60e9ee](https://github.com/codsen/codsen/commit/b60e9eeb499af94685cfb87b4970fe025be1fc10))
- retire direct publish aliases ([f98e31e](https://github.com/codsen/codsen/commit/f98e31eb89bc185471225664e610b55f34fbf648))

### Features

- add codsen-glob and migrate glob consumers ([5595a2b](https://github.com/codsen/codsen/commit/5595a2b267eaa6cb60072d037aef00b7a28edd42))
- refresh the tooling and generate with the latest dependencies ([781f802](https://github.com/codsen/codsen/commit/781f802911066a82a4533b0e5a3fcbd742d0dd83))

## 5.0.0 (2022-12-01)

### BREAKING CHANGES

- Minimum supported Node version is v14.18; we're dropping v12 support

## 4.2.0 (2022-08-12)

### Features

- export types ([d17ac5d](https://github.com/codsen/codsen/commit/d17ac5da03836299fa5335b3f461d7d9ec214a13))
- export types ([11b5fb9](https://github.com/codsen/codsen/commit/11b5fb936ce20e0a77c3a09806773e1cd7695c50))

## 4.1.6 (2022-07-05)

### Performance Improvements

- Recorded a 38.34% higher normalized benchmark score than v4.1.5 (837,279 → 1,158,330).

## 4.1.5 (2022-05-04)

### Performance Improvements

- Recorded a 16.27% higher normalized benchmark score than v4.1.2 (720,147 → 837,279).

## 4.1.2 (2022-04-18)

### Fixed

- tweak types ([7f2a0f5](https://github.com/codsen/codsen/commit/7f2a0f579d251d7472f6dfc279478deac80bfb3a))

### Performance Improvements

- Recorded a 21.89% higher normalized benchmark score than v4.1.1 (590,815 → 720,147).

## 4.1.0 (2022-04-11)

### Features

- export defaults and version ([1107244](https://github.com/codsen/codsen/commit/1107244b45eff96ac1fc4ab992031ede0d10ba8c))

### Performance Improvements

- Recorded a 4.47% higher normalized benchmark score than v4.0.12 (897,639 → 937,802).

## 4.0.12 (2022-01-22)

### Performance Improvements

- Recorded a 33.04% higher normalized benchmark score than v4.0.11 (674,720 → 897,639).

## 4.0.8 (2021-12-24)

### Performance Improvements

- Recorded a 3.18% higher normalized benchmark score than v4.0.7 (964,191 → 994,883).

## 4.0.7 (2021-11-30)

### Performance Improvements

- Recorded a 38.35% higher normalized benchmark score than v4.0.5 (696,906 → 964,191).

## 4.0.0 (2021-09-09)

### Features

- migrate to ES Modules ([8c9d95d](https://github.com/codsen/codsen/commit/8c9d95d5dea0b769c2f070397141918a4893d575))

### BREAKING CHANGES

- programs now are in ES Modules and won't work with Common JS `require()`

## 3.2.0 (2021-05-24)

### Features

- config file based major bump blacklisting ([e15f9bb](https://github.com/codsen/codsen/commit/e15f9bba1c4fd5f847ac28b3f38fa6ee633f5dca))

## 3.1.0 (2021-04-11)

### Features

- catch missing spaces after "and" ([714731f](https://github.com/codsen/codsen/commit/714731fc2f4e6c8f9c652072fde6bcb911b9c733))

### Reverts

- Revert "chore: setup refresh" ([23cf206](https://github.com/codsen/codsen/commit/23cf206970a087ff0fa04e61f94d919f59ab3881))

## 3.0.1 (2021-01-28)

### Fixed

- add `testStats` to npmignore ([f3c84e9](https://github.com/codsen/codsen/commit/f3c84e95afc5514214312f913692d85b2e12eb29))

## 3.0.0 (2021-01-23)

### Features

- rewrite in TS, start using named exports ([8b0282b](https://github.com/codsen/codsen/commit/8b0282b146971b1437467a0f5dad0d12d0afabe4))

### BREAKING CHANGES

- previously: `import isMediaD from ...` - now `import { isMediaD } from ...`

## 2.0.0 (2020-11-28)

Accidental version bump during migration to SourceHut. Sorry about that.

## 1.2.2 (2020-02-24)

### Fixed

- loop through the correct parts ([2d4c3f7](https://gitlab.com/codsen/codsen/commit/2d4c3f750032e694b7cff56839eab522989023d5))

## 1.2.0 (2020-01-26)

### Features

- add more brackets logic cases ([e83bc30](https://gitlab.com/codsen/codsen/commit/e83bc301da7c9a9cf406a13f7bd4993d9b268a4b))
- only and, only only, only not cases ([0df6970](https://gitlab.com/codsen/codsen/commit/0df697077ff938c59a5aac17faa05cd4f6bb93fe))
- semicolon safeguards ([f3cccc3](https://gitlab.com/codsen/codsen/commit/f3cccc3f23dce2aad8a8cb57d4836301e71efe69))
- tests create sample HTML's, improve logic in brackets ([9e96eb7](https://gitlab.com/codsen/codsen/commit/9e96eb7286df5a67012be3916c48c3043017938c))
- whitespace clauses ([5cb22cc](https://gitlab.com/codsen/codsen/commit/5cb22cc4c91d478568fd3b7919f6e2f5ea8eedfc))

## 1.1.0 (2020-01-12)

### Features

- write all the logic up until boolean joiners ([e8f918f](https://gitlab.com/codsen/codsen/commit/e8f918fa86eab81cb12277b2d86c5e9d5d7b6646))

## 1.0.0 (2020-01-05)

- First public release
