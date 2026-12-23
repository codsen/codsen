# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## 5.0.0 (2026-12-23)

- feat(string-remove-widows)!: require Node.js 20.19.4 or newer ([fbfe521](https://github.com/codsen/codsen/commit/fbfe521b56b9ccfc2705dfddfbaf01e8ffc8fcba))

### BREAKING CHANGES

- Node.js 18 is no longer supported; the minimum is now Node.js 20.19.4.

## 4.2.5 (2026-09-07)

### Bug Fixes

- **string-remove-widows:** preserve HTML and template boundaries ([39d94a4](https://github.com/codsen/codsen/commit/39d94a42bd90f92f0e13ec2a62b5375bf6064a9f))

## 4.2.4 (2026-09-06)

### Performance Improvements

- Recorded a 8.57% higher normalized benchmark score than v4.2.2 (38,479 → 41,775).

## 4.2.3 (2026-09-01)

### Bug Fixes

- align adjacent range value merging ([a812fd7](https://github.com/codsen/codsen/commit/a812fd7c5569a08a20b460519cf191bb32f0d011))
- align range input and output types ([1a13db6](https://github.com/codsen/codsen/commit/1a13db665fe2f9e77c6b5fd509980c87e5a57baf))
- **string-remove-widows:** preserve text and API contracts ([3bba0cf](https://github.com/codsen/codsen/commit/3bba0cffdbcc140f76bec09fa124e230f43fe07d))

## 4.2.2 (2026-08-22)

### Performance Improvements

- Recorded a 471.92% higher normalized benchmark score than v4.2.1 (6,728 → 38,479).
- optimise package hot paths and JSON editing ([f3112bd](https://github.com/codsen/codsen/commit/f3112bd7fc0d7c9bc09312d3744c950691d72ca5))

## 4.2.1 (2026-08-19)

### Performance Improvements

- Recorded a 63.54% higher normalized benchmark score than v4.1.3 (4,114 → 6,728).

## 4.2.0 (2026-08-19)

### Bug Fixes

- make validation diagnostics safe ([7b01074](https://github.com/codsen/codsen/commit/7b0107476f12734aeb8e82852ba980b187280110))
- require a plain options object ([99991b2](https://github.com/codsen/codsen/commit/99991b2833d83c55a787aabd3365c25c63f6fb40))
- resolve various review findings ([b60e9ee](https://github.com/codsen/codsen/commit/b60e9eeb499af94685cfb87b4970fe025be1fc10))
- retire direct publish aliases ([f98e31e](https://github.com/codsen/codsen/commit/f98e31eb89bc185471225664e610b55f34fbf648))

### Features

- add codsen-glob and migrate glob consumers ([5595a2b](https://github.com/codsen/codsen/commit/5595a2b267eaa6cb60072d037aef00b7a28edd42))
- migrate to biome, format all sources, sort the imports, refresh the setup ([693c542](https://github.com/codsen/codsen/commit/693c542058043cf5de77e8d8310f5c8f157c41ca))
- refresh the tooling and generate with the latest dependencies ([781f802](https://github.com/codsen/codsen/commit/781f802911066a82a4533b0e5a3fcbd742d0dd83))

## 4.1.3 (2026-01-15)

### Performance Improvements

- Recorded a 27.96% higher normalized benchmark score than v4.0.36 (3,215 → 4,114).

## 4.0.0 (2022-12-01)

### BREAKING CHANGES

- Minimum supported Node version is v14.18; we're dropping v12 support

## 3.1.0 (2022-08-12)

### Features

- export types ([9d2e8ad](https://github.com/codsen/codsen/commit/9d2e8ad18fbac2478fca6d261a5fa8451f3a85f7))
- export types ([11b5fb9](https://github.com/codsen/codsen/commit/11b5fb936ce20e0a77c3a09806773e1cd7695c50))

## 3.0.23 (2022-07-26)

### Performance Improvements

- Recorded a 7.38% higher normalized benchmark score than v3.0.22 (6,466 → 6,943).

## 3.0.21 (2022-07-13)

### Performance Improvements

- Recorded a 22.94% higher normalized benchmark score than v3.0.19 (6,795 → 8,354).

## 3.0.18 (2022-05-04)

### Performance Improvements

- Recorded a 149.6% higher normalized benchmark score than v3.0.17 (2,770 → 6,914).

## 3.0.17 (2022-04-18)

### Fixed

- tweak types ([0aee2bd](https://github.com/codsen/codsen/commit/0aee2bdf4ce7fc7357c56b8a281630c4542c9791))

## 3.0.15 (2022-04-11)

### Performance Improvements

- Recorded a 14.27% higher normalized benchmark score than v3.0.14 (2,915 → 3,331).

## 3.0.13 (2022-03-21)

### Performance Improvements

- Recorded a 16.03% higher normalized benchmark score than v3.0.12 (3,088 → 3,583).

## 3.0.12 (2022-01-22)

### Performance Improvements

- Recorded a 13.28% higher normalized benchmark score than v3.0.11 (2,726 → 3,088).

## 3.0.10 (2021-12-24)

### Performance Improvements

- Recorded a 15.61% higher normalized benchmark score than v3.0.9 (3,402 → 3,933).

## 3.0.9 (2021-12-24)

### Performance Improvements

- Recorded a 12.31% higher normalized benchmark score than v3.0.8 (3,029 → 3,402).

## 3.0.7 (2021-11-30)

### Performance Improvements

- Recorded a 117.84% higher normalized benchmark score than v3.0.5 (2,489 → 5,422).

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

- rewrite in TS, fix a typo ([00475af](https://github.com/codsen/codsen/commit/00475af4accebc91d16e525951201ca0c45c2056))

### BREAKING CHANGES

- output object's `log.timeTakenInMiliseconds` had a typo, "l" missing, it's now `log.timeTakenInMilliseconds`

## 1.7.0 (2020-11-28)

Accidental version bump during migration to SourceHut. Sorry about that.

## 1.6.0 (2020-04-26)

### Features

- harden the linting rules set and rebase a little ([2988292](https://gitlab.com/codsen/codsen/commit/29882925c521853f4458112b72669ec8b2a0cb5b))

## 1.5.2 (2019-10-21)

### Fixed

- remove rogue `require()` which was present instead of import ([233a8d1](https://gitlab.com/codsen/codsen/commit/233a8d11d70f62c7a521e97207acfdb3b64d5f63))

## 1.5.0 (2019-10-02)

### Fixed

- fix a case where nbsp could be replaced with itself ([7ca664a](https://gitlab.com/codsen/codsen/commit/7ca664a))

### Features

- reporting `res.whatWasDone` - widow removal, decoding or both or neither ([630a08d](https://gitlab.com/codsen/codsen/commit/630a08d))

## 1.4.0 (2019-09-11)

### Fixed

- properly recognise single line breaks, not counts are reset correctly ([ec5578b](https://gitlab.com/codsen/codsen/commit/ec5578b))

### Features

- add `opts.ignore` option "all" ([a02dc78](https://gitlab.com/codsen/codsen/commit/a02dc78))
- improvements to the algorithm ([8a37c1d](https://gitlab.com/codsen/codsen/commit/8a37c1d))

## 1.3.0 (2019-09-04)

### Features

- add `opts.tagRanges` ([662bd6e](https://gitlab.com/codsen/codsen/commit/662bd6e))

## 1.2.0 (2019-08-18)

### Fixed

- disable min char count setting so it's off by default ([60aa23c](https://gitlab.com/codsen/codsen/commit/60aa23c))
- further tweaks to m-dash rules ([bec2683](https://gitlab.com/codsen/codsen/commit/bec2683))

### Features

- enforce that `nbsp`'s in front of dashes would be added only if whitespace follows that dash ([9b23232](https://gitlab.com/codsen/codsen/commit/9b23232))

## 1.1.0 (2019-08-08)

### Features

- init ([29000b2](https://gitlab.com/codsen/codsen/commit/29000b2))
- `opts.reportProgressFuncFrom` and `opts.reportProgressFuncTo` ([751c8d7](https://gitlab.com/codsen/codsen/commit/751c8d7))

## 1.0.0 (2019-08-07)

- First public release
