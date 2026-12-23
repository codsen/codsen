# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## 6.0.0 (2026-12-23)

- feat(ast-get-values-by-key)!: require Node.js 20.19.4 or newer ([0dbaacb](https://github.com/codsen/codsen/commit/0dbaacb7f9a828f9f05705560aa7c35cbb98b978))

### BREAKING CHANGES

- Node.js 18 is no longer supported; the minimum is now Node.js 20.19.4.

## 5.2.6 (2026-09-19)

### Bug Fixes

- **ast-get-values-by-key:** use consolidated traversal entry ([ec0ff3d](https://github.com/codsen/codsen/commit/ec0ff3dc4c4922f14dc24fc616ddbf9bb5a2de9f))

## 5.2.3 (2026-09-01)

### Bug Fixes

- **ast-monkey:** preserve traversal data semantics ([861b9fc](https://github.com/codsen/codsen/commit/861b9fc242abb9e6a06c665a80e884970276b22d))

## 5.2.2 (2026-08-22)

### Performance Improvements

- optimise package hot paths and JSON editing ([f3112bd](https://github.com/codsen/codsen/commit/f3112bd7fc0d7c9bc09312d3744c950691d72ca5))

## 5.2.0 (2026-08-19)

### Bug Fixes

- resolve various review findings ([b60e9ee](https://github.com/codsen/codsen/commit/b60e9eeb499af94685cfb87b4970fe025be1fc10))
- retire direct publish aliases ([f98e31e](https://github.com/codsen/codsen/commit/f98e31eb89bc185471225664e610b55f34fbf648))

### Features

- add codsen-glob and migrate glob consumers ([5595a2b](https://github.com/codsen/codsen/commit/5595a2b267eaa6cb60072d037aef00b7a28edd42))
- refresh the tooling and generate with the latest dependencies ([781f802](https://github.com/codsen/codsen/commit/781f802911066a82a4533b0e5a3fcbd742d0dd83))

## 5.1.3 (2026-01-15)

### Performance Improvements

- Recorded a 36.85% higher normalized benchmark score than v5.0.32 (277,860 → 380,246).

## 5.0.32 (2025-10-08)

### Performance Improvements

- Recorded a 45.47% higher normalized benchmark score than v4.0.14 (191,003 → 277,860).

## 5.0.0 (2022-12-01)

### BREAKING CHANGES

- Minimum supported Node version is v14.18; we're dropping v12 support

## 4.1.0 (2022-08-12)

### Features

- export types ([11b5fb9](https://github.com/codsen/codsen/commit/11b5fb936ce20e0a77c3a09806773e1cd7695c50))

## 4.0.14 (2022-07-05)

### Performance Improvements

- Recorded a 68.71% higher normalized benchmark score than v4.0.13 (113,213 → 191,003).

## 4.0.12 (2022-01-22)

### Performance Improvements

- Recorded a 14.86% higher normalized benchmark score than v4.0.11 (109,429 → 125,692).

## 4.0.11 (2022-01-11)

### Performance Improvements

- Recorded a 11.14% higher normalized benchmark score than v4.0.10 (98,459 → 109,429).

## 4.0.7 (2021-11-30)

### Performance Improvements

- Recorded a 38.05% higher normalized benchmark score than v4.0.5 (129,116 → 178,245).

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

- rewrite in TS and start using named exports ([0380ba1](https://github.com/codsen/codsen/commit/0380ba17617bc1ee043cc8a068d9b0e4f16ce7e1))

### BREAKING CHANGES

- previously: `import getAllValuesByKey from ...` - now `import { getByKey } from ...`

## 2.8.0 (2020-11-28)

Accidental version bump during migration to SourceHut. Sorry about that.

## 2.7.0 (2020-09-27)

### Features

- some rebasing and examples ([7fc5cf5](https://gitlab.com/codsen/codsen/commit/7fc5cf5885d32f1d289ec13ace27c313f9e203ae))

## 2.2.0 (2018-12-26)

### Features

- Supplement the getter's result with path ([1594a36](https://gitlab.com/codsen/codsen/tree/master/packages/ast-get-values-by-key/commits/1594a36))

## 2.1.0 (2018-10-13)

- Updated all dependencies and restored coverage tracking both via terminal when testing and through coveralls.io

## 2.0.0 (2018-09-27)

🔨 Major API changes: now the result is not array of strings, but array of plain objects, where previous string is under key `val`. This lets us get another key - `path` of that value.

Setter method behaves the same.

## 1.3.0 (2018-06-13)

GitHub sold us out. In the meantime, we:

- Migrated to BitBucket (to host repo + perform CI) and Codacy (for code quality audit)
- Dropped BitHound (RIP) and Travis
- Removed `package-lock`

## 1.2.0 (2018-05-14)

### Improvements

- Now pointing unit tests at ES Modules build, not CommonJS-one. This means, unit test coverage will be correct (higher) because there won't be any missing rows that Babel added which are impossible to cover.
- Tweaks to ava [config](https://github.com/avajs/ava/blob/master/docs/recipes/es-modules.md) in `package.json`, properly enabling the `dev` Rollup builds.

## 1.1.0 (2018-05-02)

### Features

- Set up [Prettier](https://prettier.io)
- Removed `package.lock` and `.editorconfig`
- Wired Rollup to remove comments from non-dev builds. This means we can now leave the `console.log`s in the source code — Rollup will remove from production code.

## 1.0.0 (2018-03-11)

- First public release
