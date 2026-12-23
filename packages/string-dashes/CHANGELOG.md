# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## 2.0.0 (2026-12-23)

- feat(string-dashes)!: require Node.js 20.19.4 or newer ([c9e79a1](https://github.com/codsen/codsen/commit/c9e79a1abb179232d5c628d8f48445c996bd6b47))

### BREAKING CHANGES

- Node.js 18 is no longer supported; the minimum is now Node.js 20.19.4.

## 1.4.5 (2026-09-07)

### Bug Fixes

- **string-dashes:** honor spans and arithmetic dash context ([010da3b](https://github.com/codsen/codsen/commit/010da3bd654015b95e954286edd8e2287b27536a))

## 1.4.4 (2026-09-06)

### Performance Improvements

- Recorded a 22.77% higher normalized benchmark score than v1.4.1 (643,241 → 789,696).

## 1.4.3 (2026-09-01)

### Bug Fixes

- classify Unicode letters by code point ([e166119](https://github.com/codsen/codsen/commit/e166119a72e032ff4e3faffe6d35d766f8a011d0))

## 1.4.2 (2026-08-22)

### Performance Improvements

- optimise package hot paths and JSON editing ([f3112bd](https://github.com/codsen/codsen/commit/f3112bd7fc0d7c9bc09312d3744c950691d72ca5))

## 1.4.1 (2026-08-19)

### Performance Improvements

- Recorded a 5.24% higher normalized benchmark score than v1.3.3 (611,232 → 643,241).

## 1.4.0 (2026-08-19)

### Bug Fixes

- make validation diagnostics safe ([7b01074](https://github.com/codsen/codsen/commit/7b0107476f12734aeb8e82852ba980b187280110))
- resolve various review findings ([b60e9ee](https://github.com/codsen/codsen/commit/b60e9eeb499af94685cfb87b4970fe025be1fc10))
- retire direct publish aliases ([f98e31e](https://github.com/codsen/codsen/commit/f98e31eb89bc185471225664e610b55f34fbf648))

### Features

- add codsen-glob and migrate glob consumers ([5595a2b](https://github.com/codsen/codsen/commit/5595a2b267eaa6cb60072d037aef00b7a28edd42))
- refresh the tooling and generate with the latest dependencies ([781f802](https://github.com/codsen/codsen/commit/781f802911066a82a4533b0e5a3fcbd742d0dd83))

### Performance Improvements

- skip non-dash characters during conversion ([ed7dad4](https://github.com/codsen/codsen/commit/ed7dad4de14cc57241ac2cf237283af57fb77830))

## 1.3.3 (2026-01-15)

### Performance Improvements

- Recorded a 558.67% higher normalized benchmark score than v1.2.27 (92,798 → 611,232).

## 1.2.27 (2025-10-08)

### Performance Improvements

- Recorded a 513.34% higher normalized benchmark score than v1.0.0 (15,130 → 92,798).

## 1.2.0 (2023-01-06)

### Bug Fixes

- apply letter-dash-letter to capital letters only ([221281c](https://github.com/codsen/codsen/commit/221281cc5d3b89e9ee56cc830bc138b6d5f7fbba))

### Features

- fix cut-off speech quotes ([83f1ab2](https://github.com/codsen/codsen/commit/83f1ab248642bbdf969f22c90c4640ffd6d7aa74))

## 1.1.0 (2022-12-27)

### Features

- algorithm improvements ([ebc6345](https://github.com/codsen/codsen/commit/ebc6345451427344e25cbdd8e4e28e5ab2b7dec0))

## 1.0.1 (2022-12-26)

### Bug Fixes

- init ([a530e92](https://github.com/codsen/codsen/commit/a530e92d886a1ed1688022da5d57245b7a0ef90b))
