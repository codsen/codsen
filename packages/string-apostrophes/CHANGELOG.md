# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## 5.0.0 (2026-12-23)

- feat(string-apostrophes)!: require Node.js 20.19.4 or newer ([ae591c4](https://github.com/codsen/codsen/commit/ae591c4588f887e042ec588f7ab9b771b2fb5210))

### BREAKING CHANGES

- Node.js 18 is no longer supported; the minimum is now Node.js 20.19.4.

## 4.2.5 (2026-09-07)

### Bug Fixes

- **string-apostrophes:** correct quote context and consumed spans ([8d555d4](https://github.com/codsen/codsen/commit/8d555d4705d2aba5ba65a04dfd25a039eba61269))

## 4.2.3 (2026-09-01)

### Bug Fixes

- classify Unicode letters by code point ([e166119](https://github.com/codsen/codsen/commit/e166119a72e032ff4e3faffe6d35d766f8a011d0))

## 4.2.2 (2026-08-22)

### Performance Improvements

- optimise package hot paths and JSON editing ([f3112bd](https://github.com/codsen/codsen/commit/f3112bd7fc0d7c9bc09312d3744c950691d72ca5))

## 4.2.1 (2026-08-19)

### Performance Improvements

- Recorded a 6.4% higher normalized benchmark score than v4.1.3 (154,604 → 164,502).

## 4.2.0 (2026-08-19)

### Bug Fixes

- make validation diagnostics safe ([7b01074](https://github.com/codsen/codsen/commit/7b0107476f12734aeb8e82852ba980b187280110))
- resolve various review findings ([b60e9ee](https://github.com/codsen/codsen/commit/b60e9eeb499af94685cfb87b4970fe025be1fc10))
- retire direct publish aliases ([f98e31e](https://github.com/codsen/codsen/commit/f98e31eb89bc185471225664e610b55f34fbf648))

### Features

- add codsen-glob and migrate glob consumers ([5595a2b](https://github.com/codsen/codsen/commit/5595a2b267eaa6cb60072d037aef00b7a28edd42))
- refresh the tooling and generate with the latest dependencies ([781f802](https://github.com/codsen/codsen/commit/781f802911066a82a4533b0e5a3fcbd742d0dd83))

### Performance Improvements

- skip non-quote characters during conversion ([b22cbe4](https://github.com/codsen/codsen/commit/b22cbe4df0ce6748192b30a186f8c4582b411b9e))

## 4.0.0 (2022-12-01)

### BREAKING CHANGES

- Minimum supported Node version is v14.18; we're dropping v12 support

## 3.1.0 (2022-08-12)

### Features

- export types ([326f8cc](https://github.com/codsen/codsen/commit/326f8ccece26c256a0add81cc1371a2308cfcfc0))
- export types ([11b5fb9](https://github.com/codsen/codsen/commit/11b5fb936ce20e0a77c3a09806773e1cd7695c50))

## 3.0.0 (2022-04-28)

### Fixed

- set correct defaults ([cfb61e2](https://github.com/codsen/codsen/commit/cfb61e2a3179dfe8b485ba0100efaebcfcde7f48))

### BREAKING CHANGES

- now convertOne() option `opts.convertEntities` default is false (it was wrongly true
  before)

## 2.1.0 (2022-04-11)

### Features

- export `defaults` and `version` ([1107244](https://github.com/codsen/codsen/commit/1107244b45eff96ac1fc4ab992031ede0d10ba8c))

## 2.0.0 (2021-09-09)

### Features

- migrate to ES Modules ([8c9d95d](https://github.com/codsen/codsen/commit/8c9d95d5dea0b769c2f070397141918a4893d575))

### BREAKING CHANGES

- programs now are in ES Modules and won't work with Common JS `require()`

## 1.5.0 (2021-05-24)

### Features

- config file based major bump blacklisting ([e15f9bb](https://github.com/codsen/codsen/commit/e15f9bba1c4fd5f847ac28b3f38fa6ee633f5dca))

## 1.4.15 (2021-04-11)

### Reverts

- Revert "chore: setup refresh" ([23cf206](https://github.com/codsen/codsen/commit/23cf206970a087ff0fa04e61f94d919f59ab3881))

## 1.4.1 (2021-01-28)

### Fixed

- add `testStats` to npmignore ([f3c84e9](https://github.com/codsen/codsen/commit/f3c84e95afc5514214312f913692d85b2e12eb29))

## 1.4.0 (2021-01-23)

### Features

- rewrite in TS ([378fd95](https://github.com/codsen/codsen/commit/378fd95784aab8dc2d10daa4a1811b182c618a9a))

## 1.2.0 (2019-10-02)

### Features

- don't convert single apostrophe or double apostrophe if there's nothing around it ([5d940b3](https://gitlab.com/codsen/codsen/commit/5d940b3))
- explicit settings which decode if options are off ([4f1117a](https://gitlab.com/codsen/codsen/commit/4f1117a))

## 1.1.0 (2019-09-11)

### Features

- initial release ([04861c2](https://gitlab.com/codsen/codsen/commit/04861c2))

## 1.0.0 (2019-09-06)

- First public release
