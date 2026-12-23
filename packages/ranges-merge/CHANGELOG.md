# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## 10.0.0 (2026-12-23)

- feat(ranges-merge)!: require Node.js 20.19.4 or newer ([d1f6956](https://github.com/codsen/codsen/commit/d1f69563a78f14c78e81c21d6a27705c820599c7))

### BREAKING CHANGES

- Node.js 18 is no longer supported; the minimum is now Node.js 20.19.4.

## 9.2.4 (2026-09-06)

### Performance Improvements

- Recorded a 12.57% higher normalized benchmark score than v9.2.1 (1,167,056 → 1,313,719).

## 9.2.3 (2026-09-01)

### Bug Fixes

- align range input and output types ([1a13db6](https://github.com/codsen/codsen/commit/1a13db665fe2f9e77c6b5fd509980c87e5a57baf))
- align range merge progress types ([2939de8](https://github.com/codsen/codsen/commit/2939de82524580b9aaed230c08dec22d80647d1f))
- complete range sort progress reporting ([19d66bf](https://github.com/codsen/codsen/commit/19d66bfcc4a479ff31591b5ee06f08d832b58f12))
- preserve contained null range insertions ([2d9efe3](https://github.com/codsen/codsen/commit/2d9efe35a95079b63ba5b91a5a3d2047b599acd8))
- preserve tied range insertion order ([63b3fa3](https://github.com/codsen/codsen/commit/63b3fa313cd9ca822189371eac868d93cf770195))
- report terminal range merge progress ([cfdcf84](https://github.com/codsen/codsen/commit/cfdcf84de3362c390d648e3729b890972f96ab4f))
- validate range merge options ([ad062e5](https://github.com/codsen/codsen/commit/ad062e57a3b4dd64322053265b94a38b7e5fe9bd))

## 9.2.2 (2026-08-22)

### Performance Improvements

- optimise package hot paths and JSON editing ([f3112bd](https://github.com/codsen/codsen/commit/f3112bd7fc0d7c9bc09312d3744c950691d72ca5))

## 9.2.1 (2026-08-19)

### Performance Improvements

- Recorded a 27.68% higher normalized benchmark score than v9.1.3 (914,030 → 1,167,056).

## 9.2.0 (2026-08-19)

### Bug Fixes

- make validation diagnostics safe ([7b01074](https://github.com/codsen/codsen/commit/7b0107476f12734aeb8e82852ba980b187280110))
- resolve various review findings ([b60e9ee](https://github.com/codsen/codsen/commit/b60e9eeb499af94685cfb87b4970fe025be1fc10))
- retire direct publish aliases ([f98e31e](https://github.com/codsen/codsen/commit/f98e31eb89bc185471225664e610b55f34fbf648))
- standardise merge option validation ([66b7ae5](https://github.com/codsen/codsen/commit/66b7ae5db7dfa25fe4bd2fe7db76ac74c0e7d7dc))

### Features

- add codsen-glob and migrate glob consumers ([5595a2b](https://github.com/codsen/codsen/commit/5595a2b267eaa6cb60072d037aef00b7a28edd42))
- refresh the tooling and generate with the latest dependencies ([781f802](https://github.com/codsen/codsen/commit/781f802911066a82a4533b0e5a3fcbd742d0dd83))

## 9.1.3 (2026-01-15)

### Performance Improvements

- Recorded a 11.86% higher normalized benchmark score than v9.0.29 (817,129 → 914,030).

## 9.0.0 (2022-12-01)

### BREAKING CHANGES

- Minimum supported Node version is v14.18; we're dropping v12 support

## 8.2.0 (2022-08-12)

### Features

- export types ([97869d6](https://github.com/codsen/codsen/commit/97869d6812dc45a390898cacaec02ef11991681c))
- export types ([11b5fb9](https://github.com/codsen/codsen/commit/11b5fb936ce20e0a77c3a09806773e1cd7695c50))

## 8.1.3 (2022-05-04)

### Performance Improvements

- Recorded a 17.19% higher normalized benchmark score than v8.1.2 (963,304 → 1,128,871).

## 8.1.2 (2022-04-18)

### Performance Improvements

- Recorded a 13.13% higher normalized benchmark score than v8.1.1 (851,483 → 963,304).

## 8.1.0 (2022-04-11)

### Features

- export defaults and version ([1107244](https://github.com/codsen/codsen/commit/1107244b45eff96ac1fc4ab992031ede0d10ba8c))

## 8.0.12 (2022-01-22)

### Performance Improvements

- Recorded a 8.29% higher normalized benchmark score than v8.0.11 (1,102,422 → 1,193,808).

## 8.0.11 (2022-01-11)

### Performance Improvements

- Recorded a 3.44% higher normalized benchmark score than v8.0.10 (1,065,742 → 1,102,422).

## 8.0.10 (2021-12-24)

### Performance Improvements

- Recorded a 6.42% higher normalized benchmark score than v8.0.9 (1,001,413 → 1,065,742).

## 8.0.7 (2021-11-30)

### Performance Improvements

- Recorded a 89.29% higher normalized benchmark score than v8.0.5 (836,030 → 1,582,482).

## 8.0.0 (2021-09-09)

### Features

- migrate to ES Modules ([8c9d95d](https://github.com/codsen/codsen/commit/8c9d95d5dea0b769c2f070397141918a4893d575))

### BREAKING CHANGES

- programs now are in ES Modules and won't work with Common JS `require()`

## 7.1.0 (2021-05-24)

### Features

- config file based major bump blacklisting ([e15f9bb](https://github.com/codsen/codsen/commit/e15f9bba1c4fd5f847ac28b3f38fa6ee633f5dca))

## 7.0.15 (2021-04-11)

### Reverts

- Revert "chore: setup refresh" ([23cf206](https://github.com/codsen/codsen/commit/23cf206970a087ff0fa04e61f94d919f59ab3881))

## 7.0.1 (2021-01-28)

### Fixed

- add `testStats` to npmignore ([f3c84e9](https://github.com/codsen/codsen/commit/f3c84e95afc5514214312f913692d85b2e12eb29))

## 7.0.0 (2021-01-23)

### Features

- rewrite in TS and start using named exports ([3fdf215](https://github.com/codsen/codsen/commit/3fdf2155ff9c0a20661f81b4d679956cd49c989d))

### BREAKING CHANGES

- previously: `import rMerge from ...` - now `import { rMerge } from ...`

## 6.2.0 (2020-11-29)

### Features

- simplify with unary plus operator ([39a9f57](https://git.sr.ht/~royston/codsen/commit/39a9f57fd3f8387bec2db70b7e514581184f7803))

## 6.1.0 (2020-11-29)

### Features

- simplify with unary plus operator ([39a9f57](https://git.sr.ht/~royston/codsen/commit/39a9f57fd3f8387bec2db70b7e514581184f7803))

## 6.0.0 (2020-11-28)

Accidental version bump during migration to SourceHut. Sorry about that.

## 5.0.0 (2020-09-07)

### Features

- discard any null ranges when merging ([ae51bce](https://gitlab.com/codsen/codsen/commit/ae51bce0bcbdb4012548887a31633eaafda5dfdc))
- return null instead of empty array ([27fa708](https://gitlab.com/codsen/codsen/commit/27fa70879ef0fb65594ffa55de17a26d64353186))

### BREAKING CHANGES

- return null instead of empty array

## 4.3.0 (2020-02-01)

### Features

- remove a dependency, rebase a little ([625ba18](https://gitlab.com/codsen/codsen/commit/625ba1871fe12efe1f36fbbb4f67b7025d5905a9))

## 4.2.0 (2019-06-01)

### Features

- Tweak API to correctly interpret `opts.processFn` given as an empty plain object ([bcedd6e](https://gitlab.com/codsen/codsen/commit/bcedd6e))

## 4.1.0 (2019-03-17)

### Features

- `opts.joinRangesThatTouchEdges` ([40cf7e6](https://gitlab.com/codsen/codsen/commit/40cf7e6))

## 3.12.0 (2019-01-20)

- Various documentation and setup tweaks after we migrated to monorepo
- Setup refresh: updated dependencies and all config files using automated tools

## 3.8.0 (2018-12-26)

- Improvements against input argument mutation ([924c7ae](https://gitlab.com/codsen/codsen/tree/master/packages/ranges-merge/commits/924c7ae))
- Removes ranges with no third arg with identical start and end points ([707553b](https://gitlab.com/codsen/codsen/tree/master/packages/ranges-merge/commits/707553b))

## 3.7.0 (2018-11-29)

- Second input argument - `progressFn` is added, it will report percentage done so far. It's used in worker setups.

## 3.6.0 (2018-10-25)

- Updated all dependencies
- Restored coveralls.io reporting
- Restored unit test linting

## 3.5.0 (2018-08-17)

- Apparently the input arguments were mutated on some cases. That's fixed now.

## 3.4.0 (2018-08-16)

- Now, ranges with identical starting and ending points with no third argument (nothing to add) will be removed. They're futile anyway. It's like saying at this index... and saying nothing else.

## 3.3.0 (2018-06-11)

GitHub sold us out. In the meantime, we:

- Migrated to BitBucket (to host repo + perform CI) and Codacy (for code quality audit)
- Dropped BitHound (RIP) and Travis
- Removed `package-lock`

## 3.2.0 (2018-05-26)

- Set up [Prettier](https://prettier.io) on a custom ESLint rule set.
- Removed `package.lock` and `.editorconfig`
- Wired Rollup to remove comments from non-dev builds. This means we can now leave the `console.log`s in the source code — there's no need to comment-out `console.log` statements or care about them not spilling into production. Now it's done automatically.
- Unit tests are pointing at ES modules build, which means that code coverage is correct now, without Babel functions being missed. This is important because now code coverage is real again and now there are no excuses not to perfect it.

## 3.1.0 (2017-12-29)

- If third argument is `null` on any side being merged, output is always `null`. This will stand for explicit "no" to remove any content to be added. Sibling [libraries](https://github.com/codsen/string-slices-array-push) will tap this feature.

Previously `null` would have been turned into a string and shown/concatenated like that which was meaningless and kindof erroneous. We never used `null` anyway. That's why this is not a major semver bump but minor - it's only a feature, an extension of the API.

## 3.0.0 (2017-12-05)

- If you have two ranges where second-one completely overlaps the first-one and the first has third argument, something to insert in its place, that third argument will be discarded upon merge.

Let's say you got these two ranges:

```js
[
  [5, 6, " "],
  [1, 10],
];
```

Previously, result would be `[1, 10, ' ']`. Now result will be `[1, 10]`. This is logical, because each range should take care to consider its vicinity. If `[1, 10]` came in without instructions to add something in its place, we assume this was intentional.

This change is logical and natural but I'm bumping major version just in case it breaks somebody's unit tests.

## 2.0.0 (2017-12-04)

- Rebased the source in ES Modules
- Set up Rollup and now we are generating three builds: CommonJS, UMD and ES Modules (native code).

## 1.0.0 (2017-09-18)

- First public release
