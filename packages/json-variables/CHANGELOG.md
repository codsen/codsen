# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## 13.0.0 (2026-12-23)

- feat(json-variables)!: require Node.js 20.19.4 or newer ([90bb4b7](https://github.com/codsen/codsen/commit/90bb4b79524d15ce49e70114799c3dd4b29b245f))

### BREAKING CHANGES

- Node.js 18 is no longer supported; the minimum is now Node.js 20.19.4.

## 12.2.6 (2026-09-19)

### Bug Fixes

- **json-variables:** use consolidated traversal entry ([9a86712](https://github.com/codsen/codsen/commit/9a867128dd140c27ce300ddbf4c780b72034fd94))

## 12.2.4 (2026-09-06)

### Performance Improvements

- Recorded a 44.94% higher normalized benchmark score than v12.1.3 (20,171 → 29,236).

## 12.2.3 (2026-09-01)

### Bug Fixes

- align range input and output types ([1a13db6](https://github.com/codsen/codsen/commit/1a13db665fe2f9e77c6b5fd509980c87e5a57baf))
- **ast-monkey:** preserve traversal data semantics ([861b9fc](https://github.com/codsen/codsen/commit/861b9fc242abb9e6a06c665a80e884970276b22d))

## 12.2.2 (2026-08-22)

### Performance Improvements

- optimise package hot paths and JSON editing ([f3112bd](https://github.com/codsen/codsen/commit/f3112bd7fc0d7c9bc09312d3744c950691d72ca5))

## 12.2.0 (2026-08-19)

### Bug Fixes

- make validation diagnostics safe ([7b01074](https://github.com/codsen/codsen/commit/7b0107476f12734aeb8e82852ba980b187280110))
- normalise resolver validation errors ([f0cf7c7](https://github.com/codsen/codsen/commit/f0cf7c70ce3ae8d9df23cad425a424f2099dd9d1))
- resolve various review findings ([b60e9ee](https://github.com/codsen/codsen/commit/b60e9eeb499af94685cfb87b4970fe025be1fc10))
- retire direct publish aliases ([f98e31e](https://github.com/codsen/codsen/commit/f98e31eb89bc185471225664e610b55f34fbf648))

### Features

- add codsen-glob and migrate glob consumers ([5595a2b](https://github.com/codsen/codsen/commit/5595a2b267eaa6cb60072d037aef00b7a28edd42))
- refresh the tooling and generate with the latest dependencies ([781f802](https://github.com/codsen/codsen/commit/781f802911066a82a4533b0e5a3fcbd742d0dd83))

## 12.1.3 (2026-01-15)

### Performance Improvements

- Recorded a 13.8% higher normalized benchmark score than v12.0.33 (17,725 → 20,171).

## 12.1.0 (2025-10-15)

### Features

- if value to be added is a number, keep it as is, don't stringify ([ce3e1a5](https://github.com/codsen/codsen/commit/ce3e1a525998ca3c0abf0142affef95b14cd1990))

```js
import { strict as assert } from "assert";
import { jVar } from "json-variables";

const data = jVar({
  shouldBeANumber: "%%_number_%%",
  shouldBeAString: "%%_string_%%",
  shouldAlsoBeAString: "%%_number_%% blah",
  number: 123,
  string: "123",
});
const target = {
  shouldBeANumber: 123, // <------ previously, would be rendered into string
  shouldBeAString: "123",
  shouldAlsoBeAString: "123 blah",
  number: 123,
  string: "123",
};

assert.deepEqual(data, target);
```

## 12.0.0 (2022-12-01)

### BREAKING CHANGES

- Minimum supported Node version is v14.18; we're dropping v12 support

## 11.1.0 (2022-08-12)

### Features

- export types ([29de20c](https://github.com/codsen/codsen/commit/29de20cec94673562d76ee6a92e12243588b7376))
- export types ([11b5fb9](https://github.com/codsen/codsen/commit/11b5fb936ce20e0a77c3a09806773e1cd7695c50))

## 11.0.18 (2022-07-05)

### Performance Improvements

- Recorded a 49.52% higher normalized benchmark score than v11.0.17 (14,098 → 21,080).

## 11.0.17 (2022-05-04)

### Performance Improvements

- Recorded a 17.98% higher normalized benchmark score than v11.0.16 (11,949 → 14,098).

## 11.0.16 (2022-04-18)

### Fixed

- tweak types ([5da8102](https://github.com/codsen/codsen/commit/5da8102fa04b52c63b5a7a32733aaf8eace13569))

### Performance Improvements

- Recorded a 16.19% higher normalized benchmark score than v11.0.15 (10,284 → 11,949).

## 11.0.14 (2022-04-11)

### Performance Improvements

- Recorded a 12.27% higher normalized benchmark score than v11.0.13 (16,444 → 18,461).

## 11.0.13 (2022-04-10)

### Performance Improvements

- Recorded a 43.19% higher normalized benchmark score than v11.0.12 (11,484 → 16,444).

## 11.0.11 (2022-01-11)

### Performance Improvements

- Recorded a 24.23% higher normalized benchmark score than v11.0.10 (12,791 → 15,890).

## 11.0.9 (2021-12-24)

### Performance Improvements

- Recorded a 25.49% higher normalized benchmark score than v11.0.8 (11,090 → 13,917).

## 11.0.7 (2021-11-30)

### Performance Improvements

- Recorded a 47.8% higher normalized benchmark score than v11.0.5 (14,775 → 21,838).

## 11.0.0 (2021-09-09)

### Features

- migrate to ES Modules ([8c9d95d](https://github.com/codsen/codsen/commit/8c9d95d5dea0b769c2f070397141918a4893d575))

### BREAKING CHANGES

- programs now are in ES Modules and won't work with Common JS `require()`

## 10.1.0 (2021-05-24)

### Features

- config file based major bump blacklisting ([e15f9bb](https://github.com/codsen/codsen/commit/e15f9bba1c4fd5f847ac28b3f38fa6ee633f5dca))

## 10.0.15 (2021-04-11)

### Reverts

- Revert "chore: setup refresh" ([23cf206](https://github.com/codsen/codsen/commit/23cf206970a087ff0fa04e61f94d919f59ab3881))

## 10.0.1 (2021-01-28)

### Fixed

- add `testStats` to npmignore ([f3c84e9](https://github.com/codsen/codsen/commit/f3c84e95afc5514214312f913692d85b2e12eb29))

## 10.0.0 (2021-01-23)

### Features

- rewrite in TS, start using named exports ([7c3419c](https://github.com/codsen/codsen/commit/7c3419cc0336dd8b6b3f964dcaead6f2b4016b20))

### BREAKING CHANGES

- previously you'd consume like: `import jVar from ...` - now: `import { jVar } from ...`

## 9.0.0 (2020-11-28)

Accidental version bump during migration to SourceHut. Sorry about that.

## 8.2.0 (2020-04-19)

### Features

- `opts.allowUnresolved` can be supplied as string ([ada2a42](https://gitlab.com/codsen/codsen/commit/ada2a42031a8cd2aa0fdf11c6e1a62812e0e5b74)) - thanks to **Thomas Ivall**

## 8.1.0 (2020-04-18)

### Features

- `opts.allowUnresolved` - boolean flag allows to resolve to optionally empty string instead of `throw`ing - thanks to **Thomas Ivall**
- some rebasing, two dependencies removed ([05e9346](https://gitlab.com/codsen/codsen/commit/05e93460cee8a02ab80bbd94f0bfa174ca785142))

## 8.0.37 (2019-10-02)

### Performance Improvements

- remove check-types-mini which gaves 6x times speed gain ([21a1cb0](https://gitlab.com/codsen/codsen/commit/21a1cb0))

## 7.7.0 (2019-01-20)

- Various documentation and setup tweaks after we migrated to monorepo
- Setup refresh: updated dependencies and all config files using automated tools

## 7.5.0 (2018-10-28)

- Updated all dependencies
- Restored unit test coverage tracking: reporting in terminal and coveralls.io
- Restored unit test linting

## 7.4.0 (2018-06-20)

- Two `range-` dependencies have been renamed, namely [ranges-push](https://www.npmjs.com/package/ranges-push) and [ranges-apply](https://www.npmjs.com/package/ranges-apply). We tapped them.

## 7.3.0 (2018-06-10)

- Migrated to BitBucket (to host repo + perform CI) and Codacy (for code quality audit)
- Dropped BitHound (RIP) and Travis
- Remove `package-lock`

## 7.2.0 (2018-03-28)

- Fixed one edge case where variables were resolving to non-strings and error was thrown.
- Set up prettier and removed `.editorconfig`.

## 7.1.2 (2018-03-06)

- 🔧 Updated all dependencies again. I was/am tinkering with [string-match-left-right](https://github.com/codsen/string-match-left-right) and its previous version could have caused `throw`s on certain cases. Sorry about that. Big features are coming soon for compensation 😋.

## 7.1.0 (2018-02-16)

- Updated all dependencies.
- Fixed some edge-cases where variables could have been wrapped where they shouldn't have been wrapped and the opposite.

## 7.0.0 (2018-02-14)

- Full rewrite. Same and more unit tests.
- Variables now can be fetched from the parent nodes, all the way up until root. Priority order: 1. key with variable's name at the same level; 2. data store at same level; 3. key with variable's name at parent node's level; 4. data store at parent's level ... and so on, until root is reached.
- Now the program will pretty much never throw. If you feed incomplete heads or tails, it will leave them unouched rather than throw an error about them. I'll implement strict mode later.
- Way leaner and efficient algorithm and dependencies' choice.
- Added more unit tests too.

## 6.0.0 (2018-01-02)

**Small but nonetheless breaking changes.**

### Changes

- 💥 Mismatching wrapping/nonwrapping heads and tails are not permitted any more. Either both are wrapping or both are non-wrapping. If you used this library in normal ways you should not see the difference. The benefits of this changes are huge - 💥 We have completely rehauled _head_ and _tail_ detection (see below) and accepting only matching pairs allows us to identify more false-positives.

**PS. Bumping _semver major_ just in case (could have bumped minor) but let's better be safe than sorry** 😉

### Improvements

- Improved _head_ and _tail_ detection algorithm. Previously we used simple string search, without considering the order of the findings. Wrong order now will help to rule-out more false positives.
- Tapped [ast-monkey-traverse](https://www.npmjs.com/package/ast-monkey-traverse) directly, without the need for the whole [ast-monkey](https://www.npmjs.com/package/ast-monkey).
- Many other improvements on the setup

## 5.0.0 (2017-12-15)

- Rebased in ES Modules
- Set up Rollup to generate three builds: CommonJS, UMD and ES Modules
- Dropped JS Standard and tapped raw ESLint on `airbnb-base` preset, with an override to ban semicolons

## 4.6.0 (2017-07-29)

- Replaced `object-assign` with ES6 `Object.assign`

## 4.5.0 (2017-05-23)

- Separated the `arrayiffy-if-string` into a standalone library and tapped it.

## 4.4.0 (2017-05-20)

- Updated all deps
- Updated Codsen name

## 4.3.0 (2017-05-15)

- Switched to [check-types-mini](https://www.npmjs.com/package/check-types-mini) and removed internal equivalents.

## 4.2.0 (2017-05-05)

- `opts.resolveToFalseIfAnyValuesContainBool` (on by default)
- `opts.throwWhenNonStringInsertedInString` (off by default)
- Now allowing to query deeper-level values. For example:

  ```js
  jv({
    a: "some text %%_b.key2_%% more text",
    b: {
      key1: "val1",
      key2: "val2",
      key3: "val3",
    },
  });
  // => {
  //      a: 'some text val2 more text',
  //      b: {
  //        key1: 'val1',
  //        key2: 'val2',
  //        key3: 'val3'
  //      }
  //    }
  ```

- Obviously, the new changes above threw the `opts.dontWrapVars` out of track a little bit since instead of `key` now we've possibly got `key.key[element.key]`, so I fixed that too and added more unit tests.

Blimey, we've got 99 unit tests! 🍾 We'll need to celebrate the 100th! 🍻✨

## 4.1.0 (2017-05-03)

- Variables are not correctly resolved from linking to the same (deeper) level. If not found, search continues in that level's data store key (default key name for data stores is `<same-key-name>_data`). If not found there, search jumps to root level, and looks for key there. If not found, search continues for data store at the root. If failed, error is thrown.
- Some rebasing done to clean things up 🚿.

## 4.0.0 (2017-04-30)

Breaking changes in the API, or rather output. When Boolean values are encountered and written as values (and no other string characters are present on the original placeholder), we output empty string, not `false` or `true`. Nobody needs Booleans converted to String. I need this for my email templating projects. 🦄

- JSON specs allow various kinds of types to be placed as key values: Booleans, arrays, plain objects and even `null`. In this release we loosen the restrictions and allow these different types to be resolved as values, particularly, `null` and Booleans.

- Added `opts.resolveToBoolIfAnyValuesContainBool` - if `true` (default), if any variable's value is Boolean, upon resolving it will set the whole value to itself. For example, `aaaa %%_var_%% bbbbb` and `var=true` would resolve to `true`. If setting is `false`, it will resolve to empty string, in this example's case, `aaaa bbbbb`. I don't see why anybody would set it to other value than `default`, but hey, the more freedom the better.
- `opts.resolveToFalseIfAnyValuesContainBool` - if Boolean variable is enountered, the whole thing always resolves to `false`. Even if the first encountered variable's value was `true`. This is needed for email templating, so that when Booleans are encountered, we bail setting the whole thing to `false`.

## 3.0.0 (2017-04-27)

- `opts.headsNoWrap` (default `%%-`) & `opts.tailsNoWrap` (default `-%%`). When the same string has multiple occasions of a variable and we want some variables to be wrapped but some not it was previously impossible. Wrapping ignores were global. Now not. I came with an idea to allow different (customiseable) `heads` and `tails` which prevent wrapping on the variable it marks.
- 💥 `opts.wrapHeads` is now `opts.wrapHeadsWith`
- 💥 `opts.wrapTails` is now `opts.wrapTailsWith`

## 2.0.0 (2017-04-25)

- 💥 Breaking changes & major semver version bump: `opts.dontWrapVarsStartingWith` and `opts.dontWrapVarsEndingWith` merged into one and allow wildcards now. It's way more powerful since you can _glob_ not only the starting/ending pieces of string but _anything within it_. You can put a wildcard in the middle now or even multiple wildcards!

## 1.2.0 (2017-04-20)

- If any key's value contains only a heads or tails marker and nothing else, it will not throw. You can force throwing (that's previous version's behaviour) setting `opts.noSingleMarkers` to `true`. But the default is `false`.
- Did some code rebasing.

## 1.1.0 (2017-04-06)

- Fixed one edge case where the source was array, it was querying variable from `_data` key store, which was in turn querying variable from its key data store.
- More tests to keep coverage at 100%

## 1.0.0 (2017-03-28)

- First public release
