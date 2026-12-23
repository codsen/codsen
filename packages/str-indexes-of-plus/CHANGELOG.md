# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## 6.0.0 (2026-12-23)

- feat(str-indexes-of-plus)!: require Node.js 20.19.4 or newer ([2155615](https://github.com/codsen/codsen/commit/2155615a3903fc35145a7740e47641111d8ce7aa))

### BREAKING CHANGES

- Node.js 18 is no longer supported; the minimum is now Node.js 20.19.4.

## 5.2.2 (2026-09-06)

### Performance Improvements

- Recorded a 7.43% higher normalized benchmark score than v5.1.3 (4,418,894 → 4,747,396).

- optimise package hot paths and JSON editing ([f3112bd](https://github.com/codsen/codsen/commit/f3112bd7fc0d7c9bc09312d3744c950691d72ca5))

## 5.2.0 (2026-08-19)

### Bug Fixes

- find overlapping matches and validate offsets ([4f497c9](https://github.com/codsen/codsen/commit/4f497c901cf4f1da9682fe0e43e4a6d5317f00df))
- resolve various review findings ([b60e9ee](https://github.com/codsen/codsen/commit/b60e9eeb499af94685cfb87b4970fe025be1fc10))
- retire direct publish aliases ([f98e31e](https://github.com/codsen/codsen/commit/f98e31eb89bc185471225664e610b55f34fbf648))

### Features

- add codsen-glob and migrate glob consumers ([5595a2b](https://github.com/codsen/codsen/commit/5595a2b267eaa6cb60072d037aef00b7a28edd42))
- refresh the tooling and generate with the latest dependencies ([781f802](https://github.com/codsen/codsen/commit/781f802911066a82a4533b0e5a3fcbd742d0dd83))

## 5.1.3 (2026-01-15)

### Performance Improvements

- Recorded a 33.76% higher normalized benchmark score than v5.0.19 (3,303,715 → 4,418,894).

## 5.0.0 (2022-12-01)

### BREAKING CHANGES

- Minimum supported Node version is v14.18; we're dropping v12 support

## 4.1.0 (2022-08-12)

### Features

- export types ([11b5fb9](https://github.com/codsen/codsen/commit/11b5fb936ce20e0a77c3a09806773e1cd7695c50))

## 4.0.14 (2022-07-05)

### Performance Improvements

- Recorded a 8.51% higher normalized benchmark score than v4.0.13 (3,865,387 → 4,194,397).

## 4.0.13 (2022-04-18)

### Performance Improvements

- Recorded a 12.61% higher normalized benchmark score than v4.0.12 (3,432,413 → 3,865,387).

## 4.0.10 (2021-12-24)

### Performance Improvements

- Recorded a 15.85% higher normalized benchmark score than v4.0.9 (3,484,926 → 4,037,441).

## 4.0.7 (2021-11-30)

### Performance Improvements

- Recorded a 136.89% higher normalized benchmark score than v4.0.5 (3,541,967 → 8,390,458).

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

- rewrite in TS and start using named exports ([2bde77a](https://github.com/codsen/codsen/commit/2bde77abe537122e26a85491345f0285f7fe9495))

### BREAKING CHANGES

- previously: `import strIndexesOfPlus from ...` - now `import { strIndexesOfPlus } from ...`

## 2.11.0 (2020-11-28)

Accidental version bump during migration to SourceHut. Sorry about that.

## 2.10.0 (2020-02-01)

### Features

- remove the last dependency ([d2e66d1](https://gitlab.com/codsen/codsen/commit/d2e66d1c7c82bbf18cf2d4e4c01d4299f75092ce))

## 2.9.0 (2019-01-20)

- Various documentation and setup tweaks after we migrated to monorepo
- Setup refresh: updated dependencies and all config files using automated tools

## 2.3.0 (2018-10-25)

- Update all dependencies
- Restore coveralls.io reporting
- Restore unit test linting

## 2.2.0 (2018-06-16)

GitHub sold us out. In the meantime, we:

- Migrated to BitBucket (to host repo + perform CI) and Codacy (for code quality audit)
- Dropped BitHound (RIP) and Travis

## 2.1.0 (2018-05-26)

- Set up [Prettier](https://prettier.io) on a custom ESLint rule set.
- Removed `package.lock` and `.editorconfig`
- Wired Rollup to remove comments from non-dev builds. This means we can now leave the `console.log`s in the source code — there's no need to comment-out `console.log` statements or care about them not spilling into production. Now it's done automatically.
- Unit tests are pointing at ES modules build, which means that code coverage is correct now, without Babel functions being missed. This is important because now code coverage is real again and now there are no excuses not to perfect it.

## 2.0.0 (2017-12-03)

- Rebased the source to be in ES modules
- Set up Rollup to generate three flavours: CommonJS, UMD and native ES Modules (source)
- Removed JS Standard because it's a wrapper and therefore it sucks. Switched to raw ESLint on `airbnb-base` preset and turned off semicolons. Fixed all newly-found issues.
- Updated many other files including readme.

## 1.0.0 (2017-03-23)

- First public release
