# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## 3.0.0 (2026-12-23)

- feat(extract-search-index)!: require Node.js 20.19.4 or newer ([27891b4](https://github.com/codsen/codsen/commit/27891b4fd4263abfec578bc5bbbd9b84efecdd05))

### BREAKING CHANGES

- Node.js 18 is no longer supported; the minimum is now Node.js 20.19.4.

## 2.2.6 (2026-09-09)

### Bug Fixes

- **extract-search-index:** filter characters after decoding and URL removal ([e1c6882](https://github.com/codsen/codsen/commit/e1c6882947382d6aaaeb76c77cbf039ea4acbc65))
- **extract-search-index:** normalize canonical word spellings ([58b9828](https://github.com/codsen/codsen/commit/58b98286e1fa82c6ab19b7f6a4bf041274e6c292))
- **extract-search-index:** parse HTML before decoding retained text ([a6c46f4](https://github.com/codsen/codsen/commit/a6c46f42740a5c4e9615a57944128f706c4c3cd7))
- **extract-search-index:** preserve BMP words outside the surrogate range ([fef1698](https://github.com/codsen/codsen/commit/fef1698a0b837ef9761a9b8e18df70dd0e607c32))
- **extract-search-index:** preserve prose around complete URL spans ([7b392db](https://github.com/codsen/codsen/commit/7b392dbf1ad5c2717f50a1ec30d5a00731690755))

## 2.2.5 (2026-09-07)

### Performance Improvements

- Recorded a 117.5% higher normalized benchmark score than v2.2.3 (53,375 → 116,089).

## 2.2.3 (2026-09-01)

### Performance Improvements

- Recorded a 11.56% higher normalized benchmark score than v2.2.1 (47,846 → 53,375).

## 2.2.2 (2026-08-22)

### Performance Improvements

- optimise package hot paths and JSON editing ([f3112bd](https://github.com/codsen/codsen/commit/f3112bd7fc0d7c9bc09312d3744c950691d72ca5))

## 2.2.1 (2026-08-19)

### Performance Improvements

- Recorded a 67.89% higher normalized benchmark score than v2.1.3 (28,498 → 47,846).

## 2.2.0 (2026-08-19)

### Bug Fixes

- make validation diagnostics safe ([7b01074](https://github.com/codsen/codsen/commit/7b0107476f12734aeb8e82852ba980b187280110))
- resolve various review findings ([b60e9ee](https://github.com/codsen/codsen/commit/b60e9eeb499af94685cfb87b4970fe025be1fc10))
- retire direct publish aliases ([f98e31e](https://github.com/codsen/codsen/commit/f98e31eb89bc185471225664e610b55f34fbf648))

### Features

- add codsen-glob and migrate glob consumers ([5595a2b](https://github.com/codsen/codsen/commit/5595a2b267eaa6cb60072d037aef00b7a28edd42))
- refresh the tooling and generate with the latest dependencies ([781f802](https://github.com/codsen/codsen/commit/781f802911066a82a4533b0e5a3fcbd742d0dd83))

## 2.1.3 (2026-01-15)

### Performance Improvements

- Recorded a 10.56% higher normalized benchmark score than v2.0.37 (25,777 → 28,498).

## 2.0.0 (2022-12-01)

### BREAKING CHANGES

- Minimum supported Node version is v14.18; we're dropping v12 support

## 1.1.0 (2022-08-12)

### Features

- export types ([11b5fb9](https://github.com/codsen/codsen/commit/11b5fb936ce20e0a77c3a09806773e1cd7695c50))

## 1.0.7 (2022-07-26)

### Performance Improvements

- Recorded a 4.19% higher normalized benchmark score than v1.0.6 (47,696 → 49,694).

## 1.0.6 (2022-07-16)

### Performance Improvements

- Recorded a 12.43% higher normalized benchmark score than v1.0.5 (42,423 → 47,696).

## 1.0.5 (2022-07-13)

### Performance Improvements

- Recorded a 29.91% higher normalized benchmark score than v1.0.3 (32,656 → 42,423).

## 1.0.1 (2022-05-17)

### Fixed

- initial release ([4c52037](https://github.com/codsen/codsen/commit/4c52037a0b862ce38a16b9612e73b6b7b64ecf34))
