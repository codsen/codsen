# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## 2.0.0 (2026-12-23)

- feat(codsen-utils)!: require Node.js 20.19.4 or newer ([8ae15ac](https://github.com/codsen/codsen/commit/8ae15ac4e0b18b361b0d97c3ba9446be7403419a))

### BREAKING CHANGES

- Node.js 18 is no longer supported; the minimum is now Node.js 20.19.4.

## 1.10.3 (2026-09-21)

### Performance Improvements

- **codsen-utils:** accelerate Unicode character trimming ([234580e](https://github.com/codsen/codsen/commit/234580e624c89bb7d134c062527c69573a8ebe62))

## 1.10.1 (2026-09-06)

### Performance Improvements

- Recorded a 57.97% higher normalized benchmark score than v1.8.0 (18,614,753 → 29,406,483).

## 1.10.0 (2026-09-01)

### Bug Fixes

- align object predicate contracts ([2268d1b](https://github.com/codsen/codsen/commit/2268d1b75188c2ec9c13b14ace4360f6836fd1bd))
- classify Unicode letters by code point ([e166119](https://github.com/codsen/codsen/commit/e166119a72e032ff4e3faffe6d35d766f8a011d0))
- copy no-op pullAll results ([d09cdf0](https://github.com/codsen/codsen/commit/d09cdf0965cf175d136a8f346d88afb1055c2767))
- harden glob inclusion matching ([ac901db](https://github.com/codsen/codsen/commit/ac901db39ef29003493a2c76beca9ee23aa5c7ad))
- parse leading-dot CLI numbers ([8372959](https://github.com/codsen/codsen/commit/8372959d53f80ed9ffe66797f9607b6cf58178bc))
- preserve deep clone runtime shapes ([a62c091](https://github.com/codsen/codsen/commit/a62c0912158f24238e73c674d8be9c2414748966))
- preserve null-prototype records ([f2ea76f](https://github.com/codsen/codsen/commit/f2ea76f830bb5d9a8239ff1f0e5c6aef0a32b5c5))
- preserve proto data keys ([6747b19](https://github.com/codsen/codsen/commit/6747b198c8af2444b75856734422e495d28c11e1))
- reject unusable regular expressions ([56b79d5](https://github.com/codsen/codsen/commit/56b79d53d4b8067e267aeec3b58328387ea36528))
- **util-nonempty:** harden shallow value checks ([6f1eda6](https://github.com/codsen/codsen/commit/6f1eda6108ec38d15d30d4b3cb24a8880fcb4656))

### Features

- isolate diagnostic value formatting ([a7dc987](https://github.com/codsen/codsen/commit/a7dc987a57d3d39f175b942dd8244bdb896ada28))

## 1.9.0 (2026-08-22)

### Features

- **codsen-utils:** add reusable type and trim helpers ([d30a73f](https://github.com/codsen/codsen/commit/d30a73fe807afd129cd7b8e776fde1fc230628b9))

### Performance Improvements

- optimise package hot paths and JSON editing ([f3112bd](https://github.com/codsen/codsen/commit/f3112bd7fc0d7c9bc09312d3744c950691d72ca5))

## 1.8.0 (2026-08-19)

### Bug Fixes

- make validation diagnostics safe ([7b01074](https://github.com/codsen/codsen/commit/7b0107476f12734aeb8e82852ba980b187280110))
- resolve various review findings ([b60e9ee](https://github.com/codsen/codsen/commit/b60e9eeb499af94685cfb87b4970fe025be1fc10))
- retire direct publish aliases ([f98e31e](https://github.com/codsen/codsen/commit/f98e31eb89bc185471225664e610b55f34fbf648))
- treat a backslash run before * like a run before any other char ([5cc839a](https://github.com/codsen/codsen/commit/5cc839abc1ba3f19f6c4ee740e8514d9122588d6))

### Features

- add codsen-glob and migrate glob consumers ([5595a2b](https://github.com/codsen/codsen/commit/5595a2b267eaa6cb60072d037aef00b7a28edd42))
- add insurance to findAllIdx() against an empty substring ([b8be7c8](https://github.com/codsen/codsen/commit/b8be7c8813d233e84eea3d5ff9ffc1bf9f0d1199))
- expand the shared utilty toolkit ([2d9a125](https://github.com/codsen/codsen/commit/2d9a125b16f01abf925be258329931f093dbbbe3))
- refresh the tooling and generate with the latest dependencies ([781f802](https://github.com/codsen/codsen/commit/781f802911066a82a4533b0e5a3fcbd742d0dd83))

## 1.6.0 (2023-05-21)

### Features

- add `intersection()` and `omit()` ([d71f024](https://github.com/codsen/codsen/commit/d71f024dd3223dfbf2182dbb7c28ac592b13bba2))

## 1.5.0 (2023-05-13)

### Bug Fixes

- type improvements ([6847c21](https://github.com/codsen/codsen/commit/6847c21ce33b36e56b767ef63504d9233810d2e9))
- type tweaks ([8173408](https://github.com/codsen/codsen/commit/8173408b57f963055cca991a0cb697c9d2d664e4))

### Features

- add `compareFn()` to tackle `@typescript-eslint/require-array-sort-compare` lint rule ([a25524a](https://github.com/codsen/codsen/commit/a25524a027067208b8e94b30b6745790ec278fbe))
- add `includes()` ([c6cf14e](https://github.com/codsen/codsen/commit/c6cf14e8a7f3fb2a063fcec3381700798341ad42))

## 1.4.0 (2023-04-16)

### Features

- add `detectEol()` ([04d2f3d](https://github.com/codsen/codsen/commit/04d2f3d36963e1b1729887098126cba5719d97c0))
- add `resolveEolSetting()` and type `EolSetting` ([ceae282](https://github.com/codsen/codsen/commit/ceae282e1f9240638e0aefc57eab48dde9de6ba1))

## 1.3.0 (2023-03-12)

### Features

- add new functions ([aee27c1](https://github.com/codsen/codsen/commit/aee27c1346fce279f7f2570c245469bafcaa72a5))

## 1.2.0 (2022-12-27)

### Features

- add `isCurrencyChar()` ([3de83c3](https://github.com/codsen/codsen/commit/3de83c3edf31c503bf394887b64915d3d74ed185))
- add `isCurrencySymbol()` ([9de553c](https://github.com/codsen/codsen/commit/9de553c30c2dbbc570409b876dde8161ac2ae693))

## 1.1.1 (2022-12-27)

### Bug Fixes

- add multiplication sign ([a93a230](https://github.com/codsen/codsen/commit/a93a2302d2385cc32f2cea0825666b683b4402e0))

## 1.1.0 (2022-12-26)

### Features

- add `findAllIdx()` ([3722d02](https://github.com/codsen/codsen/commit/3722d02eeca407f1a48c6683fff26eca44a7ad04))
- add `isWhitespaceChar()` and `thinSpace` ([77e23fe](https://github.com/codsen/codsen/commit/77e23fef4fadae4ff3cb1cdbaef483293b2b9599))
- add `stringSplice()` ([3d96011](https://github.com/codsen/codsen/commit/3d96011a3163a4e24ab8d6c23d0cf345f0c1f63f))

## 1.0.1 (2022-12-22)

### Bug Fixes

- init ([5e94b0d](https://github.com/codsen/codsen/commit/5e94b0d27d94c50dd337819279ab2e7aa082c57f))
