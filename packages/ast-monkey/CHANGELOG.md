# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## 11.0.0 (2026-12-23)

- feat(ast-monkey)!: require Node.js 20.19.4 or newer ([f4c9aa9](https://github.com/codsen/codsen/commit/f4c9aa9b3fbbffc449b087e499d2b5790d710c5b))

### BREAKING CHANGES

- Node.js 18 is no longer supported; the minimum is now Node.js 20.19.4.

## 10.0.0 (2026-09-19)

- feat(ast-monkey)!: consolidate traversal APIs and lightweight entries ([f8b7330](https://github.com/codsen/codsen/commit/f8b73303c6360d0001752b04354da9483b99dc30))

### BREAKING CHANGES

- DELETE now belongs to ast-monkey's generated declarations.
  Migrate traverse, DELETE, and callback type imports together; mixing legacy
  and canonical unique symbol types is no longer assignable. Validation errors
  use ast-monkey prefixes, and traverse's tree and callback throw IDs are now
  01 and 02, respectively.

## 9.2.4 (2026-09-06)

### Performance Improvements

- Recorded a 61.07% higher normalized benchmark score than v9.2.1 (111,801 → 180,078).

## 9.2.3 (2026-09-01)

### Bug Fixes

- **ast-compare:** correct matching semantics ([2ebcd60](https://github.com/codsen/codsen/commit/2ebcd601c231a01043f46bc5afbcac2eaaf91db3))
- **ast-monkey:** preserve traversal data semantics ([861b9fc](https://github.com/codsen/codsen/commit/861b9fc242abb9e6a06c665a80e884970276b22d))
- **check-types-mini:** harden validation contracts ([ee91068](https://github.com/codsen/codsen/commit/ee910686461b2fcc531a37710917ae6cd58118f2))
- **util-nonempty:** harden shallow value checks ([6f1eda6](https://github.com/codsen/codsen/commit/6f1eda6108ec38d15d30d4b3cb24a8880fcb4656))

## 9.2.2 (2026-08-22)

### Performance Improvements

- optimise package hot paths and JSON editing ([f3112bd](https://github.com/codsen/codsen/commit/f3112bd7fc0d7c9bc09312d3744c950691d72ca5))

## 9.2.1 (2026-08-19)

### Performance Improvements

- Recorded a 67.73% higher normalized benchmark score than v9.1.3 (66,657 → 111,801).

## 9.2.0 (2026-08-19)

### Bug Fixes

- normalise validation errors ([821e9ec](https://github.com/codsen/codsen/commit/821e9ecd06f80f2c08836c03f289ff662ba64274))
- resolve various review findings ([b60e9ee](https://github.com/codsen/codsen/commit/b60e9eeb499af94685cfb87b4970fe025be1fc10))
- retire direct publish aliases ([f98e31e](https://github.com/codsen/codsen/commit/f98e31eb89bc185471225664e610b55f34fbf648))

### Features

- add codsen-glob and migrate glob consumers ([5595a2b](https://github.com/codsen/codsen/commit/5595a2b267eaa6cb60072d037aef00b7a28edd42))
- refresh the tooling and generate with the latest dependencies ([781f802](https://github.com/codsen/codsen/commit/781f802911066a82a4533b0e5a3fcbd742d0dd83))

## 9.1.3 (2026-01-15)

### Performance Improvements

- Recorded a 17.46% higher normalized benchmark score than v9.0.40 (56,751 → 66,657).

## 9.0.40 (2025-10-08)

### Performance Improvements

- Recorded a 14% higher normalized benchmark score than v8.0.21 (49,781 → 56,751).

## 9.0.0 (2022-12-01)

### BREAKING CHANGES

- Minimum supported Node version is v14.18; we're dropping v12 support

## 8.1.0 (2022-08-12)

### Features

- export types ([11b5fb9](https://github.com/codsen/codsen/commit/11b5fb936ce20e0a77c3a09806773e1cd7695c50))

## 8.0.21 (2022-08-01)

### Performance Improvements

- Recorded a 47.32% higher normalized benchmark score than v8.0.20 (33,791 → 49,781).

## 8.0.18 (2022-05-04)

### Performance Improvements

- Recorded a 235.62% higher normalized benchmark score than v8.0.17 (14,771 → 49,574).

## 8.0.16 (2022-04-18)

### Fixed

- correct the types ([3ad3026](https://github.com/codsen/codsen/commit/3ad30268e4eca204d9b99edf14c20ac6cf34693e))
- remove unused opts key and tweak regexes ([3cf7a4c](https://github.com/codsen/codsen/commit/3cf7a4c9619ce723a57abc81aa7d6daf22f42c12))
- tweak types ([a890de1](https://github.com/codsen/codsen/commit/a890de158d734c7fe247cfcc5d96c555372fe9b7))

### Performance Improvements

- Recorded a 82.04% higher normalized benchmark score than v8.0.15 (13,689 → 24,920).

## 8.0.13 (2022-04-10)

### Performance Improvements

- Recorded a 27% higher normalized benchmark score than v8.0.12 (21,637 → 27,479).

## 8.0.12 (2022-01-22)

### Performance Improvements

- Recorded a 4.99% higher normalized benchmark score than v8.0.11 (20,609 → 21,637).

## 8.0.9 (2021-12-24)

### Performance Improvements

- Recorded a 45.5% higher normalized benchmark score than v8.0.8 (18,017 → 26,215).

## 8.0.7 (2021-11-30)

### Performance Improvements

- Recorded a 3.4% higher normalized benchmark score than v8.0.5 (26,983 → 27,901).

## 8.0.0 (2021-09-09)

### Features

- migrate to ES Modules ([8c9d95d](https://github.com/codsen/codsen/commit/8c9d95d5dea0b769c2f070397141918a4893d575))

### BREAKING CHANGES

- programs now are in ES Modules and won't work with Common JS `require()`

## 7.15.0 (2021-05-24)

### Features

- config file based major bump blacklisting ([e15f9bb](https://github.com/codsen/codsen/commit/e15f9bba1c4fd5f847ac28b3f38fa6ee633f5dca))

## 7.14.0 (2021-04-14)

### Features

- support undefined as a value within plain objects ([6cdea34](https://github.com/codsen/codsen/commit/6cdea340e6a3d398f8cd388644bbb9bb6fefb717))

## 7.13.15 (2021-04-11)

### Reverts

- Revert "chore: setup refresh" ([23cf206](https://github.com/codsen/codsen/commit/23cf206970a087ff0fa04e61f94d919f59ab3881))

## 7.13.1 (2021-01-28)

### Fixed

- add `testStats` to npmignore ([f3c84e9](https://github.com/codsen/codsen/commit/f3c84e95afc5514214312f913692d85b2e12eb29))

## 7.13.0 (2021-01-23)

### Features

- rewrite in TS ([136fc5f](https://github.com/codsen/codsen/commit/136fc5fadf6fc8ad0a969e33ea3db2a125adbb7e))

## 7.12.0 (2020-11-28)

Accidental version bump during migration to SourceHut. Sorry about that.

## 7.11.0 (2020-01-26)

### Features

- remove two dependencies and "info" mode which never worked ([89c06f4](https://gitlab.com/codsen/codsen/commit/89c06f4b8db591fc7d6b9f6cfeb287495985a04d))

## 7.10.0 (2019-01-20)

- Various documentation and setup tweaks after we migrated to monorepo
- Setup refresh: updated dependencies and all config files using automated tools

## 7.6.0 (2018-10-14)

- Updated all dependencies and restored coverage tracking both via terminal when testing and through coveralls.io

## 7.5.0 (2018-06-10)

- Moved to BitBucket. GitHub sold us out.
- Removed Travis and BitHound (RIP), enabled Codacy (for code quality audit)
- Removed `package-lock`

## 7.4.0 (2018-05-02)

### Features

- Set up [Prettier](https://prettier.io)
- Removed `package.lock` and `.editorconfig`
- Wired Rollup to remove comments from non-dev builds. This means we can now leave the `console.log`s in the source code — Rollup will remove from production code.

## 7.3.0 (2018-01-03)

### Features

- Updated to the latest release of `ast-monkey-traverse` ([npm](https://www.npmjs.com/package/ast-monkey-traverse), [GitLab](https://gitlab.com/codsen/codsen/tree/master/packages/ast-monkey-traverse)) which gives the `innerObj.path` in the callback object. The path is exactly the same notation as per popular [object-path](https://www.npmjs.com/package/object-path) and you can feed `innerObj.path` to `object-path`, you'd get `current`. However, this enables us to traverse up the tree, following the path. That's the reason why I added this feature - to traverse the AST up to root when resolving variables in [json-variables](https://www.npmjs.com/package/json-variables).

## 7.2.0 (2017-12-23)

### Changes

- Separated `traverse()` into a standalone library, `ast-monkey-traverse` ([npm](https://www.npmjs.com/package/ast-monkey-traverse), [GitLab](https://gitlab.com/codsen/codsen/tree/master/packages/ast-monkey-traverse)) and then tapped it

## 7.1.0 (2017-10-29)

### Features

- `find()` and `del()` methods previously were using string-to-string comparisons. I replaced `lodash.isequal` with `ast-compare` ([npm](https://www.npmjs.com/package/ast-compare), [GitLab](https://gitlab.com/codsen/codsen/tree/master/packages/ast-compare)) running in strict mode with wildcards enabled. Now you can use [matcher](https://github.com/sindresorhus/matcher/) API when querying the keys or values.
- Some rebasing done to improve the algorithm's performance. For example, `find()` and `del()` previously matched the actual content first, then checked `opts.only` conditions. It was not effective because why perform a check if `opts.only` is not satisfied anyway? Now, `opts.only` checks, is it of a desired type, and if so, continues to compare the values.

## 7.0.0 (2017-10-23)

### Changes

- The main source now is in ES2015 modules with `import`/`export`.
- Implemented Rollup to generate 3 flavours of this package: CommonJS, UMD and ESM `module` with `import`/`export`.

## 6.4.0 (2017-09-19)

### Fixed

- 🔧 JS Standard and replaced it with raw ESLint on `airbnb-base` config, with override to ban semicolons.

## 6.3.0 (2017-07-29)

### Fixed

- 🔧 Removed `object-assign` and replaced it with ES6 native `Object.assign`.

## 6.2.0 (2017-06-18)

### Fixed

- 🔧 Removed `monkey.existy()` from the exported methods list. It's not used any more as checks are done stricly against `undefined`. Now `null` can be a valid value, as per JSON data types spec.

## 6.1.0 (2017-06-18)

### Features

- Added checkTypes() onto drop(). Missed it this morning. Now all sorted.

## 6.0.0 (2017-06-18)

BREAKING CHANGES

JSON spec allows objects to have `null` in values. However, the traversal algotithm has not (until now) considered that. The key in an array would have `val` reported as `null` - same as (theoretical) object that has `null` as key's value.

This now changes.

**Now, the absence of value will be marked with `undefined`. Checking does a key/value pair have a value should be done checking if value is not `undefined`.**

This changes how you interact with `traversal()` function. Sorry about this breaking change, but it's part of my major drive to have all my libraries to support JSON spec. And in JSON, objects can have `null` values.

### Changes

- 🔧 Absence of value during traversal (as is the case when traversing arrays) is now marked as `undefined`. Previously it was `null`. This will surely break all the algorithms that use `monkey.traverse()`. On a positive side, once you migrate your code to `ast-monkey` v6, you'll be able to support `null` in object key values, as per JSON spec.

### Features

- `opts.only` is now present on all relevant `ast-monkey`'s methods and allows you to describe in natural language do you want to query only objects, or arrays or both. Previously it was only both. Supported values for `opts.only` are quite wide:

```js
// keywords for `opts.only` to query only objects:
["object", "objects", "obj", "ob", "o"][
  // keywords for `opts.only` to query only arrays:
  ("array", "arrays", "arr", "aray", "arr", "a")
][
  // keywords for `opts.only` to query both:
  ("any",
  "all",
  "everything",
  "both",
  "either",
  "each",
  "whatever",
  "whatevs",
  "e")
];
```

## 5.5.0 (2017-06-17)

Hardened the API, namely, all added more validations to options object key values.

### Features

- Recoded all options objects' validations, on each method. Preparing for next big secret feature. We'll need this.

## 5.4.0 (2017-06-10)

### Features

- [Holes in arrays](http://speakingjs.com/es5/ch18.html#array_holes) were skipped in `traverse()` as if they didn't exist. Now I push it further, `traverse()` will silently delete any holes in arrays it encounters. I think this feature a no-brainer since array holes have no use in JS.

## 5.3.0 (2017-05-15)

### Features

- Set `standard` to be consumer under normal semver range, not _the latest_ in order to prevent surprises in the future. Which happened as late as v10.

## 5.2.0 (2017-05-15)

### Features

- Tighetened the API in cases when `monkey()` inputs are missing or falsy.

## 5.1.0 (2017-05-02)

### Features

- `innerObj.parent` to `traverse()`. Now you can query sibling elements. I needed this for `json-variables` ([npm](https://www.npmjs.com/package/json-variables), [GitLab](https://gitlab.com/codsen/codsen/tree/master/packages/json-variables)) to allow variables lookup at deeper levels, not only at the root. 🦄

## 5.0.0 (2017-04-30)

After spending nearly whole Sunday testing [v4], I discovered that passing `undefined` as an instruction to delete is wrong, because how do you pass the message that the current item is an array? Previously, when there were no `null` values allowed, null in the value meant array, but also, when received as a result of `traverse()` it meant an instruction to delete. Now we can't touch `null` because it's a legitimate value! So we switched to `undefined`. But we can't use it for both as an instruction to delete AND as a marker of an array, because that way we will not be able to delete from arrays.

### Changes

- 🔧 Internally, the message to delete in `traverse()` is now `NaN`.

### Fixed

- 🔧 All the methods stay the same. I just rewired all internal messaging to use `NaN` instead of `undefined` as an instruction for `traverse()` to delete.

## 4.0.0 (2017-04-30)

The good thing about being not popular is you can make breaking changes and very few (if anybody) will care. I will make use of this privilege and do some cardinal yet necessary API changes.

### Changes

- 🔧 Removing options from `traverse()`. It's not necessary any more. See below why.
- 🔧 When particular node is to be deleted, the message (function's `return` value) previously was `null`. This is not effective as JSON objects can have `null` values and this means `monkey.traverse()` does not know, is it value `null` being returned recursively, or is it an instruction coming from deeper resursions to delete current thing. That's why I decided to move onto `undefined` as a _deletion message_ — it can't be a JSON value, and it does not belong among the object values — it's perfect format for a deletion message.

### Fixed

- 🔧 All the methods stay the same. I just rewired all internal messaging to use `undefined` instead of `null` as an instruction for `traverse()` to delete.

## 3.3.0 (2017-04-29)

### Features

- `🐒.traverse()` gets _options_! ✨ Optional `opts.nullDeletes===false` now let's you to write `null` values during traversal. Previously on all cases (and currently during default `opts.nullDeletes===true`) `null` would be interpreted as an instruction to delete the current piece of AST. Now you can essentially turn off the deletion in favor of being able to write `null` as value. For the record, `null` is a valid JSON value type. 🦄

## 3.2.0 (2017-04-04)

### Features

- Imagine, you're using `🐒.traverse()` ([ast-monkey on npm](https://www.npmjs.com/package/ast-monkey#traverse)/[ast-monkey on GitLab](https://gitlab.com/codsen/codsen/tree/master/packages/ast-monkey#traverse)) on the following piece of AST:

```js
{
  title: ['something', 'anything'],
  title_data: {
    subtitle: 'text',
    submarine: 'ship'
  }
}
```

When you'll be traversing the array, `['something', 'anything']`, you'll have access to the **key name**, `title`, via `innerObj.topmostKey` on the callback. ✨

I needed this feature for `json-variables` ([npm](https://www.npmjs.com/package/json-variables), [GitLab](https://gitlab.com/codsen/codsen/tree/master/packages/json-variables)) where I wanted to access `title_data` key, same-named key except with appended string, at the same level as parent. This does not affect any unit tests, it's a handy extra information piece which was always there, only just now tapped. 👍

## 3.1.0 (2017-04-01) International Fools day No tricks here though

### Improvements

- 🔧 All this Saturday morning I worked on `🐒.traverse()`. Yesterday night I discovered that when you delete something on `traverse()`, the traversal reports extra non-existing nodes. The solution is not so elementary. Yes, the iterator was not being reduced in the `for` loop - `i--` was missing - but there were also more fixes necessary to implement for this to work. Now when you want to instruct `traverse()` to delete current node, you have to pass `null` (`undefined` won't work). I believe that's how everybody were using it anyway, so it doesn't warrant major semver bump. ✨

### Features

- Added `traverse()` unit tests, namely, `09.x` group.

### Fixed

- Unit test coverage stays solid 100% lines.

## 3.0.0 (2017-03-20)

### Changes

BREAKING API CHANGES.

- 🔧 `flatten()` method renamed to `arrayFirstOnly()` to reflect better what this does. The real "flatten" is [object-flatten-all-arrays](https://www.npmjs.com/package/object-flatten-all-arrays) and while it could be rewritten in `ast-monkey`, it goes against the overall flow of the `ast-monkey`'s algorithm — 🐒 goes horizontal, by branch, while `flatten-all-arrays` goes vertically, by array, all keys at once. The new `arrayFirstOnly()` is easy feature because it simply filters the first element of each array encountered during the traversal.

### Features

- Exposed `.traverse()` too; shielded its inner API with another function (one input arguement-less now)

## 2.9.0 (2017-03-09) International recursive alrorithms day

### Features

- `.flatten()`
- related unit tests.

### Changes

- `.info()` now returns the input, not `undefined`. This doesn't warrant major version bump because method was for logging only and nothing changes in this aspect.

## 2.8.0 (2017-03-02)

### Features

- Now cloning all arguments in main `🐒()` and auxiliary `traverse()` functions' input object args to prevent any accidental mutation. **This is big and very important.**

## 2.7.0 (2017-02-20)

### Fixed

- Replaced spread operator with lodash equivalent to avoid unnecessary Babel use 😌

## 2.6.0 (2017-02-19) Actual day of NTFS invention

### Features

- Incoming input is cloned upon receiving and clone is used instead, so that original input is not mutated. This is very important. ✨

## 2.5.0 (2017-02-18)

### Features

- Rebased the requirements for `opts.key` or `opts.val` to exist, now `find()` and `del()` are combined.

## 2.4.0 (2017-02-18)

### Features

- Enforcing the {index: ?} to be provided for `drop()`. ✨

## 2.3.0 (2017-02-18)

### Features

- Added `index` key to each of `find()` result object. 👌

## 2.2.0 (2017-02-16) International software testers commemoration day

### Features

- Added `del()` method which deletes pieces from AST's by key or by value or by both. It leaves empty stumps and does not clean after deletion.

## 2.0.0 (2017-02-16)

### Changes

- 🔧 Major API change. Initial release's `get()` didn't make sense. It was returning a "synthetic" object with a separate keys containing info about fetched piece of AST, not the piece itself. This meant, it was not possible to actually _get_ the whole intact piece! Now, I am simply returning the whole finding from `get()`. That's it. 😌
