# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## 5.0.0 (2026-12-23)

- feat(string-range-expander)!: require Node.js 20.19.4 or newer ([731eaa2](https://github.com/codsen/codsen/commit/731eaa2c08a63a215b5cb24fab14aefb2504cb4b))

### BREAKING CHANGES

- Node.js 18 is no longer supported; the minimum is now Node.js 20.19.4.

## 4.2.4 (2026-09-07)

### Bug Fixes

- **string-range-expander:** honor edge markers and empty ranges ([967d703](https://github.com/codsen/codsen/commit/967d703f5672be8f10240dc7464685909a9b74bc))

## 4.2.2 (2026-09-01)

### Bug Fixes

- enforce range expander boundaries ([44e8500](https://github.com/codsen/codsen/commit/44e85002283cdd592cab2c3ef0a8404243d22b3f))
- enforce range expander option types ([1d560f0](https://github.com/codsen/codsen/commit/1d560f0f730418ab86a13d75862dec9c060dc5b3))
- mirror crop marker expansion ([60f417b](https://github.com/codsen/codsen/commit/60f417b5e9dc93772e776d55c7b40884115573c7))
- preserve international token boundaries ([7cf225d](https://github.com/codsen/codsen/commit/7cf225d1f4472614bbe5efe2e9b54770d6622a6f))
- preserve Unicode marker boundaries ([4e51bc8](https://github.com/codsen/codsen/commit/4e51bc8149bd7adb3a43e229921d44149fd4d2b4))

### Performance Improvements

- benchmark representative range expansion ([dbc0cfa](https://github.com/codsen/codsen/commit/dbc0cfaa045a740130c48ae2ca4f813719a9c800))
- refresh range expander baseline ([a06eccf](https://github.com/codsen/codsen/commit/a06eccff6189a8c528820599bc82858604c349d2))

## 4.2.1 (2026-08-22)

### Performance Improvements

- optimise package hot paths and JSON editing ([f3112bd](https://github.com/codsen/codsen/commit/f3112bd7fc0d7c9bc09312d3744c950691d72ca5))

## 4.2.0 (2026-08-19)

### Bug Fixes

- make validation diagnostics safe ([7b01074](https://github.com/codsen/codsen/commit/7b0107476f12734aeb8e82852ba980b187280110))
- resolve various review findings ([b60e9ee](https://github.com/codsen/codsen/commit/b60e9eeb499af94685cfb87b4970fe025be1fc10))
- retire direct publish aliases ([f98e31e](https://github.com/codsen/codsen/commit/f98e31eb89bc185471225664e610b55f34fbf648))
- standardise range expander errs ([67d9156](https://github.com/codsen/codsen/commit/67d91562a045bc0deefde365cb4a03fdcff215fb))

### Features

- add codsen-glob and migrate glob consumers ([5595a2b](https://github.com/codsen/codsen/commit/5595a2b267eaa6cb60072d037aef00b7a28edd42))
- refresh the tooling and generate with the latest dependencies ([781f802](https://github.com/codsen/codsen/commit/781f802911066a82a4533b0e5a3fcbd742d0dd83))

## 4.0.9 (2023-05-13)

### Bug Fixes

- correct `opts.ifRightSideIncludesThisCropItToo` edge cases ([49bd408](https://github.com/codsen/codsen/commit/49bd4085167116d30f631ffc45388083becf903e))

## 4.0.0 (2022-12-01)

### BREAKING CHANGES

- Minimum supported Node version is v14.18; we're dropping v12 support

## 3.1.0 (2022-08-12)

### Features

- export types ([11b5fb9](https://github.com/codsen/codsen/commit/11b5fb936ce20e0a77c3a09806773e1cd7695c50))

## 3.0.13 (2022-04-18)

### Fixed

- tweak types ([e7b5188](https://github.com/codsen/codsen/commit/e7b518884cc6b8edf3099efb2fc023c8318e938c))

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

- rewrite in TS, start using named exports ([ea4ccc3](https://github.com/codsen/codsen/commit/ea4ccc38c24614ac2e63538fc5880f10fc255d3e))

### BREAKING CHANGES

- previously: `import expander from ...` - now: `import { expander } from ...`

## 1.12.0 (2020-11-28)

Accidental version bump during migration to SourceHut. Sorry about that.

## 1.11.0 (2020-04-18)

### Features

- refactor, remove all dependencies (there was only one) ([6e49b8b](https://gitlab.com/codsen/codsen/commit/6e49b8b7c5a031f650f779d68480d91891aea66d))

## 1.10.45 (2019-10-02)

### Performance Improvements

- remove check-types-mini to improve speed by around 500x ([5e219a8](https://gitlab.com/codsen/codsen/commit/5e219a8))

## 1.10.0 (2019-01-20)

- Various documentation and setup tweaks after we migrated to monorepo
- Setup refresh: updated dependencies and all config files using automated tools

## 1.6.0 (2018-12-26)

### Features

- improvements to `opts.addSingleSpaceToPreventAccidentalConcatenation` ([8bb929a](https://gitlab.com/codsen/codsen/tree/master/packages/string-range-expander/commits/8bb929a))
- `opts.addSingleSpaceToPreventAccidentalConcatenation` ([19b1390](https://gitlab.com/codsen/codsen/tree/master/packages/string-range-expander/commits/19b1390))
- `opts.addSingleSpaceToPreventAccidentalConcatenation` improvements ([47df5be](https://gitlab.com/codsen/codsen/tree/master/packages/string-range-expander/commits/47df5be))

## 1.5.0 (2018-10-26)

- Updated all dependencies
- Restored coveralls.io reporting
- Restored unit test linting

## 1.4.0 (2018-09-20)

- Improvements to `opts.addSingleSpaceToPreventAccidentalConcatenation`, now it detects is there at least one digit or number around and if there's none, it doesn't add a space.

## 1.3.0 (2018-09-20)

- Improvements to cases when `opts.ifLeftSideIncludesThisThenCropTightly`/`opts.ifRightSideIncludesThisThenCropTightly` is an array
- Now we tend an edge case when `opts.addSingleSpaceToPreventAccidentalConcatenation` is surrounded by characters, whitelisted by `opts.ifLeftSideIncludesThisThenCropTightly` and `opts.ifRightSideIncludesThisThenCropTightly` (or just one of them, but then the other is a falsy empty string). In that case, the compensation space is not added.

## 1.2.0 (2018-09-18)

- New feature - `opts.addSingleSpaceToPreventAccidentalConcatenation`. It's off by default but if it's on, it can prevent accidental concatenation of string when chunk is deleted. It checks the outer edges of the string range what is about to be deleted and if non-whitespace surrounds both sides it adds a single space (as range's third argument).

## 1.0.0 (2018-09-11)

- First public release
