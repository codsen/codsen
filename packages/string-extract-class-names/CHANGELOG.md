# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## 9.0.0 (2026-12-23)

- feat(string-extract-class-names)!: require Node.js 20.19.4 or newer ([1494585](https://github.com/codsen/codsen/commit/1494585fca096501966281e2c8a8a79d154885f6))

### BREAKING CHANGES

- Node.js 18 is no longer supported; the minimum is now Node.js 20.19.4.

## 8.4.0 (2026-09-09)

### Features

- **string-extract-class-names:** expose bounded CSS token reader ([68648de](https://github.com/codsen/codsen/commit/68648de46ab834e7734a1f9ecd5b90cad289c3ed))
- **string-extract-class-names:** expose canonical attribute selector tokens ([fc2ef0b](https://github.com/codsen/codsen/commit/fc2ef0b5f9aae1a6964af9db72683dcd8c7948db))

## 8.3.1 (2026-09-06)

### Performance Improvements

- Recorded a 97.09% higher normalized benchmark score than v8.2.0 (218,979 → 431,589).

## 8.3.0 (2026-09-01)

### Bug Fixes

- follow CSS selector token rules ([fbf896e](https://github.com/codsen/codsen/commit/fbf896e25f1f48eaf5a75e22104d710bf8c512f3))
- isolate failed attribute selectors ([729ea22](https://github.com/codsen/codsen/commit/729ea2238dbf3ac47b4daa06ef9394abf75ec7aa))

### Features

- expand HTML attribute selector support ([dce1556](https://github.com/codsen/codsen/commit/dce15563659efaee1b739570346919daaddb575d))

### Performance Improvements

- keep selector extraction linear ([ae03343](https://github.com/codsen/codsen/commit/ae03343dd4f29ffc33e80c67faaf4077cfd654a1))

## 8.2.1 (2026-08-22)

### Performance Improvements

- optimise package hot paths and JSON editing ([f3112bd](https://github.com/codsen/codsen/commit/f3112bd7fc0d7c9bc09312d3744c950691d72ca5))

## 8.2.0 (2026-08-19)

### Bug Fixes

- make validation diagnostics safe ([7b01074](https://github.com/codsen/codsen/commit/7b0107476f12734aeb8e82852ba980b187280110))
- resolve various review findings ([b60e9ee](https://github.com/codsen/codsen/commit/b60e9eeb499af94685cfb87b4970fe025be1fc10))
- retire direct publish aliases ([f98e31e](https://github.com/codsen/codsen/commit/f98e31eb89bc185471225664e610b55f34fbf648))
- standardise selector extraction errs ([f26a8e1](https://github.com/codsen/codsen/commit/f26a8e11a5fda4b08e0adfac73b41fbf614a621f))

### Features

- add codsen-glob and migrate glob consumers ([5595a2b](https://github.com/codsen/codsen/commit/5595a2b267eaa6cb60072d037aef00b7a28edd42))
- decode escaped CSS selector identifiers ([8f4d301](https://github.com/codsen/codsen/commit/8f4d30143da004525a1a02bc01022d67c644f2b7)), closes [#106](https://github.com/codsen/codsen/issues/106)
- refresh the tooling and generate with the latest dependencies ([781f802](https://github.com/codsen/codsen/commit/781f802911066a82a4533b0e5a3fcbd742d0dd83))

### Performance Improvements

- Recorded a 4.74% higher normalized benchmark score than v8.1.3 (209,064 → 218,979).

## 8.0.0 (2022-12-01)

### BREAKING CHANGES

- Minimum supported Node version is v14.18; we're dropping v12 support

## 7.1.0 (2022-08-12)

### Features

- export types ([87f1b65](https://github.com/codsen/codsen/commit/87f1b65d7d650fe137958a882c984303ff2f25af))
- export types ([11b5fb9](https://github.com/codsen/codsen/commit/11b5fb936ce20e0a77c3a09806773e1cd7695c50))

## 7.0.0 (2021-09-09)

### Features

- migrate to ES Modules ([8c9d95d](https://github.com/codsen/codsen/commit/8c9d95d5dea0b769c2f070397141918a4893d575))

### BREAKING CHANGES

- programs now are in ES Modules and won't work with Common JS `require()`

## 6.1.0 (2021-05-24)

### Features

- config file based major bump blacklisting ([e15f9bb](https://github.com/codsen/codsen/commit/e15f9bba1c4fd5f847ac28b3f38fa6ee633f5dca))

## 6.0.15 (2021-04-11)

### Reverts

- Revert "chore: setup refresh" ([23cf206](https://github.com/codsen/codsen/commit/23cf206970a087ff0fa04e61f94d919f59ab3881))

## 6.0.1 (2021-01-28)

### Fixed

- add `testStats` to npmignore ([f3c84e9](https://github.com/codsen/codsen/commit/f3c84e95afc5514214312f913692d85b2e12eb29))

## 6.0.0 (2021-01-23)

Rewrote in TypeScript and simplified the API.

BREAKING CHANGES:

1. Default is not exported any more. Consume destructured:

`import { extract } from "string-extract-class-names"`

2. Result now returns both string and index ranges:

```js
import { extract, version } from "string-extract-class-names";
const res = extract("div.first-class.second-class");
console.log(res);
// => {
//      res: [".first-class", ".second-class"],
//      ranges: [
//        [3, 15],
//        [15, 28],
//      ],
//    }
```

What was the default output is now under plain object's key `res`.

When program exports a plain object, more goodies can be bundled, like current version or defaults.

Equally, when a plain object is exported, different flavours of output can be included. Also, there's headroom for various stats and logs under different keys, in the same output's plain object.

## 5.10.0 (2020-11-28)

Accidental version bump during migration to SourceHut. Sorry about that.

## 5.9.0 (2019-09-04)

### Features

- extract class and id names from bracket notation ([11032db](https://gitlab.com/codsen/codsen/commit/11032db))

## 5.8.0 (2019-01-20)

- Various documentation and setup tweaks after we migrated to monorepo
- Setup refresh: updated dependencies and all config files using automated tools

## 5.2.0 (2018-12-26)

- Complete rewrite, now allowing to request array of ranges as well. Removed all deps. ([4d888dc](https://gitlab.com/codsen/codsen/tree/master/packages/string-extract-class-names/commits/4d888dc))

## 5.1.0 (2018-10-25)

- Updated all dependencies
- Restored coveralls.io reporting
- Restored unit test linting

## 5.0.0 (2018-07-04)

- Complete rewrite. Now instead of using regexes and string `replace`, we traverse the input string once and compile the array of selectors
- Second argument as `true` will force the application to return arrays of ranges for each selector instead of values as strings
- Removed all dependencies (all of them `lodash`)
- Doubled the unit tests count - one unit test for a regular result (array of strings) and one unit test for result serving ranges
- Unit test code coverage stays at 100%

## 4.3.0 (2018-06-29)

- Set up Rollup to remove comments from the code

## 4.2.0 (2018-06-16)

GitHub sold us out. In the meantime, we:

- Migrated to BitBucket (to host repo + perform CI) and Codacy (for code quality audit)
- Dropped BitHound (RIP) and Travis

## 4.1.0 (2018-05-26)

- Set up [Prettier](https://prettier.io) on a custom ESLint rule set.
- Removed `package.lock` and `.editorconfig`
- Wired Rollup to remove comments from non-dev builds. This means we can now leave the `console.log`s in the source code — there's no need to comment-out `console.log` statements or care about them not spilling into production. Now it's done automatically.
- Unit tests are pointing at ES modules build, which means that code coverage is correct now, without Babel functions being missed. This is important because now code coverage is real again and now there are no excuses not to perfect it.

## 4.0.0 (2017-12-13)

- Rebased in ES Modules
- Now using Rollup to serve three builds: CommonJS, UMD and ES Modules

No API changes, but bumping major just in case.

## 3.4.0 (2017-08-28)

- Relaxed the requirements and made single character selector names to pass.

## 3.3.0 (2017-01-01)

- Recognises `\n`, `\t` and other escaped JS characters
- Doesn't extract empty classes and id's (`.` and `#`)
- Doesn't extract any classes or id's that are one character long

## 3.2.0 (2016-12-27)

- Readme updates

## 3.1.0 (2016-12-23)

- Standard JS precommit hooks to enforce code style

## 3.0.0 (2016-11-19)

Algorithm change.

## v.2.0.0 - 2016-11-09

### Change 1.

Breaking changes — instead of giving the first class or id as string, now we're outputting the array of them:

Previously:

```js
extract("div.class-one.class-two a[target=_blank]", "#");
// => '.class-one'
extract("div#id.class a[target=_blank]", "#");
// => '#id'
```

Now:

```js
extract("div#id.class a[target=_blank]", "#");
// => ['#id', '.class']
```

Once the space is encountered, there won't be any more additions to the array.

### Change 2.

There is no second argument any more, to choose between id's or classes. Since array can contain a mix of classes and id's, it's unpractical to impose any other restrictions upon user any more.

This library will detect the first clump of class(es)/array(s), will put each into an array, discarding everything else around.
