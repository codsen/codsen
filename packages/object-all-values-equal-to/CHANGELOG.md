# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## 5.0.0 (2026-12-23)

- feat(object-all-values-equal-to)!: require Node.js 20.19.4 or newer ([0a13e8e](https://github.com/codsen/codsen/commit/0a13e8efca132e0ddf5335eccc6f307707212c19))

### BREAKING CHANGES

- Node.js 18 is no longer supported; the minimum is now Node.js 20.19.4.

## 4.2.1 (2026-08-22)

### Performance Improvements

- optimise package hot paths and JSON editing ([f3112bd](https://github.com/codsen/codsen/commit/f3112bd7fc0d7c9bc09312d3744c950691d72ca5))
- record lodash-es removal benchmarks ([0f69b6f](https://github.com/codsen/codsen/commit/0f69b6fdb8c3be04eaa02f82de107390b5263ce9))

## 4.2.0 (2026-08-19)

### Bug Fixes

- make validation diagnostics safe ([7b01074](https://github.com/codsen/codsen/commit/7b0107476f12734aeb8e82852ba980b187280110))
- resolve various review findings ([b60e9ee](https://github.com/codsen/codsen/commit/b60e9eeb499af94685cfb87b4970fe025be1fc10))
- retire direct publish aliases ([f98e31e](https://github.com/codsen/codsen/commit/f98e31eb89bc185471225664e610b55f34fbf648))
- standardise allEq validtion errors ([620d3c6](https://github.com/codsen/codsen/commit/620d3c6d9b89cc8de6db05acea68b0ea5265d5ee))
- trim production type dependencies ([426e081](https://github.com/codsen/codsen/commit/426e081f78e72bf3caecc138b339722309630dd8))

### Features

- add codsen-glob and migrate glob consumers ([5595a2b](https://github.com/codsen/codsen/commit/5595a2b267eaa6cb60072d037aef00b7a28edd42))
- refresh the tooling and generate with the latest dependencies ([781f802](https://github.com/codsen/codsen/commit/781f802911066a82a4533b0e5a3fcbd742d0dd83))

### Performance Improvements

- Recorded a 158.03% higher normalized benchmark score than v4.1.3 (1,282,118 → 3,308,221).

## 4.0.32 (2025-10-08)

### Performance Improvements

- Recorded a 23.34% higher normalized benchmark score than v3.1.3 (1,073,425 → 1,324,013).

## 4.0.0 (2022-12-01)

### BREAKING CHANGES

- Minimum supported Node version is v14.18; we're dropping v12 support

## 3.2.0 (2022-08-12)

### Features

- export types ([b186d39](https://github.com/codsen/codsen/commit/b186d39d259006fb7a0a4c267174200259930974))
- export types ([11b5fb9](https://github.com/codsen/codsen/commit/11b5fb936ce20e0a77c3a09806773e1cd7695c50))

## 3.1.3 (2022-07-05)

### Performance Improvements

- Recorded a 67.48% higher normalized benchmark score than v3.1.2 (640,926 → 1,073,425).

## 3.1.2 (2022-04-18)

### Fixed

- tweak types ([01f5c07](https://github.com/codsen/codsen/commit/01f5c07ce25fc641300f11028e6420889b46e1b5))

## 3.1.0 (2022-04-10)

### Features

- export defaults ([89a0431](https://github.com/codsen/codsen/commit/89a0431b38f2b523a4d9da12ecb4264620bb646e))

### Performance Improvements

- Recorded a 31.07% higher normalized benchmark score than v3.0.12 (695,183 → 911,189).

## 3.0.9 (2021-12-24)

### Performance Improvements

- Recorded a 13.16% higher normalized benchmark score than v3.0.8 (966,025 → 1,093,197).

## 3.0.7 (2021-11-30)

### Performance Improvements

- Recorded a 50.24% higher normalized benchmark score than v3.0.5 (868,524 → 1,304,911).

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

- rewrite in TS, start using named exports ([4190a84](https://github.com/codsen/codsen/commit/4190a849df5ed2c76fc08e44199cfb41bee45857))

### BREAKING CHANGES

- previously: `import allEq from ...` - now `import { allEq } from ...`

## 1.9.0 (2020-11-28)

Accidental version bump during migration to SourceHut. Sorry about that.

## 1.8.0 (2019-10-02)

### Features

- remove option checking to make things run faster ([296989f](https://gitlab.com/codsen/codsen/commit/296989f))

## 1.7.0 (2019-01-20)

- Various documentation and setup tweaks after we migrated to monorepo
- Setup refresh: updated dependencies and all config files using automated tools

## 1.3.0 (2018-10-24)

- Updated all dependencies
- Restored coveralls.io reporting
- Restored unit test linting

## 1.2.0 (2018-06-19)

GitHub sold us out. In the meantime, we:

- Migrated to Bitbucket (to host repo + perform CI) and Codacy (for code quality audit)
- Dropped BitHound (RIP) and Travis

## 1.1.0 (2018-05-21)

- Set up [Prettier](https://prettier.io)
- Removed `package.lock` and `.editorconfig`
- Wired Rollup to remove comments from non-dev builds. This means we can now leave the `console.log`s in the source code — Rollup will remove from production code.
- Now pointing unit tests at ES Modules build, not CommonJS-one. This means, unit test coverage will be correct (higher) because there won't be any missing rows that Babel added which are impossible to cover.

## 1.0.0 (2017-12-13)

- First public release
