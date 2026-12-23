# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## 9.0.0 (2026-12-23)

- feat(check-types-mini)!: require Node.js 20.19.4 or newer ([41f599b](https://github.com/codsen/codsen/commit/41f599b03c9f773f961841e113f93f1d7b4f9b7b))

### BREAKING CHANGES

- Node.js 18 is no longer supported; the minimum is now Node.js 20.19.4.

## 8.2.3 (2026-09-06)

### Bug Fixes

- **check-types-mini:** replace type-detect with an internal TypeScript helper ([06d7446](https://github.com/codsen/codsen/commit/06d74468c3f28f432a8c4c4fd72d4f9807f34115))

## 8.2.2 (2026-09-01)

### Bug Fixes

- **check-types-mini:** harden validation contracts ([ee91068](https://github.com/codsen/codsen/commit/ee910686461b2fcc531a37710917ae6cd58118f2))

### Performance Improvements

- Recorded a 6.2% higher normalized benchmark score than v8.2.1 (306,214 → 325,188).

## 8.2.1 (2026-08-22)

### Performance Improvements

- optimise package hot paths and JSON editing ([f3112bd](https://github.com/codsen/codsen/commit/f3112bd7fc0d7c9bc09312d3744c950691d72ca5))

## 8.2.0 (2026-08-19)

### Bug Fixes

- make validation diagnostics safe ([7b01074](https://github.com/codsen/codsen/commit/7b0107476f12734aeb8e82852ba980b187280110))
- resolve various review findings ([b60e9ee](https://github.com/codsen/codsen/commit/b60e9eeb499af94685cfb87b4970fe025be1fc10))
- retire direct publish aliases ([f98e31e](https://github.com/codsen/codsen/commit/f98e31eb89bc185471225664e610b55f34fbf648))
- validate nested option paths correctly ([b9b83d2](https://github.com/codsen/codsen/commit/b9b83d2b537e94b35a21d8ac117c1a4057ad316d))

### Features

- add codsen-glob and migrate glob consumers ([5595a2b](https://github.com/codsen/codsen/commit/5595a2b267eaa6cb60072d037aef00b7a28edd42))
- refresh the tooling and generate with the latest dependencies ([781f802](https://github.com/codsen/codsen/commit/781f802911066a82a4533b0e5a3fcbd742d0dd83))

## 8.1.3 (2026-01-15)

### Performance Improvements

- Recorded a 263.45% higher normalized benchmark score than v8.0.33 (84,263 → 306,252).

## 8.0.33 (2025-10-08)

### Performance Improvements

- Recorded a 75.44% higher normalized benchmark score than v7.1.5 (48,030 → 84,263).

## 8.0.0 (2022-12-01)

### BREAKING CHANGES

- Minimum supported Node version is v14.18; we're dropping v12 support

## 7.2.0 (2022-08-12)

### Features

- export types ([11b5fb9](https://github.com/codsen/codsen/commit/11b5fb936ce20e0a77c3a09806773e1cd7695c50))

## 7.1.4 (2022-05-04)

### Performance Improvements

- Recorded a 22.77% higher normalized benchmark score than v7.1.3 (48,869 → 59,997).

## 7.1.3 (2022-04-18)

### Fixed

- correct the Quick Take example ([86566b9](https://github.com/codsen/codsen/commit/86566b9ba8a3ad2371b4de48b3a6a474a5e71cfc))
- tweak types ([8105826](https://github.com/codsen/codsen/commit/8105826931820464072a9320a8bfbc0e10022955))

### Performance Improvements

- Recorded a 26.24% higher normalized benchmark score than v7.1.2 (38,712 → 48,869).

## 7.1.1 (2022-04-11)

### Performance Improvements

- Recorded a 30.68% higher normalized benchmark score than v7.1.0 (31,353 → 40,973).

## 7.1.0 (2022-04-10)

### Features

- export defaults and version ([7c27fb3](https://github.com/codsen/codsen/commit/7c27fb383cc57fcf2b88566471b6f2fc405093a1))

## 7.0.12 (2022-01-22)

### Performance Improvements

- Recorded a 46.58% higher normalized benchmark score than v7.0.11 (29,323 → 42,983).

## 7.0.9 (2021-12-24)

### Performance Improvements

- Recorded a 26.63% higher normalized benchmark score than v7.0.8 (43,496 → 55,081).

## 7.0.7 (2021-11-30)

### Performance Improvements

- Recorded a 31.72% higher normalized benchmark score than v7.0.5 (49,375 → 65,038).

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

### Features

- rewrite in TS, start using named exports ([d07b568](https://github.com/codsen/codsen/commit/d07b568b27ee2b81c0b7229c25269d5bed9584ca))

### BREAKING CHANGES

- previously you'd consume like: `import checkTypesMini from ...` - now `import { checkTypesMini } from ...`

## 5.9.0 (2020-11-28)

Accidental version bump during migration to SourceHut. Sorry about that.

## 5.8.0 (2020-09-27)

### Features

- add examples ([803507b](https://gitlab.com/codsen/codsen/commit/803507b6e1057cab0d19aad26d0757487801d89f))

## 5.7.42 (2019-10-05)

### Performance Improvements

- remove dependency cardinal ([ed20231](https://gitlab.com/codsen/codsen/commit/ed20231))

## 5.7.0 (2019-01-31)

### Features

- Correctly behave if object has a key which has a value equal to literal undefined ([5c28021](https://gitlab.com/codsen/codsen/commit/5c28021))

## 5.6.0 (2019-01-20)

- Various documentation and setup tweaks after we migrated to monorepo
- Setup refresh: updated dependencies and all config files using automated tools

## 5.2.0 (2018-12-26)

### Fixed

- 🐛 Pull pullAllWithGlob inline because it was causing circular dependency clashes ([2948a28](https://gitlab.com/codsen/codsen/tree/master/packages/check-types-mini/commits/2948a28))

### Features

- Matcher under `opts.ignorePaths` and `opts.ignoreKeys` ([4648ad5](https://gitlab.com/codsen/codsen/tree/master/packages/check-types-mini/commits/4648ad5))
- `opts.ignorePaths` and nested opts support ([c1128d6](https://gitlab.com/codsen/codsen/tree/master/packages/check-types-mini/commits/c1128d6))
- `opts.schema` can now be given in nested formatting too ([d102784](https://gitlab.com/codsen/codsen/tree/master/packages/check-types-mini/commits/d102784))
- schema ignores with types 'any' and 'whatever' now apply to all children nodes of that path ([568eb33](https://gitlab.com/codsen/codsen/tree/master/packages/check-types-mini/commits/568eb33))

## 5.1.0 (2018-10-15)

- `opts.schema` now can be given in nested order as well, for example, given as:

```js
{
  schema: {
    option1: { somekey: "any" },
    option2: "whatever"
  }
}
```

instead of:

```js
{
  schema: {
    "option1.somekey": "any",
    option2: "whatever"
  }
}
```

## 5.0.0 (2018-10-13)

- 💥 BREAKING CHANGES - if you use schema and "blanket" values "any" or "whatever" for any paths, now that will apply to all children nodes of that path.

For example, if you have options object:

```js
{
  oodles: {
    enabled: true;
  }
}
```

and if you use `check-types-mini` to check its types and if you pass the following options object to `check-types-mini`:

```js
{
  schema: {
    oodles: "any";
  }
}
```

then, both paths `oodles` and `oodles.enabled` will not be checked. Previously, you had to explicitly instruct each children node to be skipped OR those children nodes had to be referenced in defaults. I found that tedious and in come cases, impossible to solve - sometimes random nested value might be passed in the options as _something to be written_. Then, it's impossible to anticipate what keys/paths user has gave.

Technically, this is a breaking change, warranting **a major semver release**.

## 4.1.0 (2018-08-23)

- Implemented [matcher](https://www.npmjs.com/package/matcher) on `opts.ignorePaths` and `opts.ignoreKeys`. Now we can use wildcards in both.
- 🔧 Now keys that are covered by `opts.ignoreKeys` won't be flagged up as not covered by schema or a reference object. Previously, every key had to be covered, `opts.ignoreKeys` was only regarding the type comparison which was skipped. I know, that's illogical, it was a bug and it's now fixed. Sorry about that.

## 4.0.0 (2018-07-03)

I felt a need for this feature since the very beginning but only now the API's of my librarires started to become complex-enough to warrant nested options' objects.

- Now, we accept and enforce _nested options objects_. For example, you can have defaults as:

  ```js
  {
    oodles: {
      noodles: true;
    }
  }
  ```

  and if user customised your options object to the following, `check-types-mini` will throw:

  ```js
  {
    oodles: {
      noodles: "zzz"; //
    }
  }
  // => oodles.noodles is a string, not Boolean
  ```

- Also, rebased the code quite substantially, with some new deps and some old deps removed.
- `opts.ignorePaths` because now `opts.ignoreKeys` is not enough - what if key names are called the same in different nested opts object key's value child object key's values?
- Implemented _throw pinning_. It's fancy term meaning all internal errors are named with an ID and all unit tests are not just checking, _does it throw_ but _does it throw the particular error_, because it can _throw_ but _throw at wrong place_ that would be a defect, yet unit test would pass. As a side effect, this doesn't lock the throw error messages in the unit tests. Since we pin against the ID, we can tweak the error messages' text as much as we want as long as ID is kept the same.

## 3.4.0 (2018-06-10)

GitHub sold us out. God bless their souls and the new billionaire. In the meantime, we:

- Migrated to BitBucket (to host repo + perform CI) and Codacy (for code quality audit)
- Dropped BitHound (RIP) and Travis

## 3.3.0 (2018-05-11)

- Now unit tests point to ES Modules build. This means, code coverage will be correct from now on... No more missed Babel functions...

## 3.2.0 (2018-05-02)

- Set up [Prettier](https://prettier.io)
- Removed `package.lock` and `.editorconfig`
- Wired Rollup to remove comments from non-dev builds. This means we can now leave the `console.log`s in the source code — Rollup will remove from production code.

## 3.1.0 (2018-01-29)

- `true` and `false` as precise types in `opts.schema`
- 💥 Removed `lodash.includes` (replaced with `Array.includes`)

## 3.0.0 (2017-12-08)

- 🔧 Rebased all the source to be in ES Modules.
- Set up Rollup and generate three flavours of the distribution: CommonJS, UMD and ES Modules (native source)

Bumping major just in case. API is the same, just when you consume from Rollup setups, `package.json` key entry `module` will be recognised and ES Modules build will be used natively. You'll get all the benefits of ES Modules, like tree-shaking.

## 2.7.0 (2017-10-14)

- 🔧 Moved to Babel's `babel-preset-env` preset, created `.babelrc` config file.
- 🔧 Set up to run unit tests against the transpiled version

## 2.6.0 (2017-09-19)

- 🔧 Now serving the main export transpiled, straight from root, `index-es5.js`.

## 2.5.0 (2017-09-12)

- 🔧 Removed JS Standard and replaced it with raw ESLint running on `airbnb-base` preset, with two exceptions: 1. no semicolons; 2. allow plus-plus in `for` loops.

## 2.4.0 (2017-08-07)

### Fixed

- 📖 **Readme**. I was thinking, we don't even need to use `lodash.clonedeep`, because the defaults are always flat, plain objects. Since `Object.assign` takes many sources, it makes our life simpler:

```js
opts = Object.assign({}, defaults, opts)
checkTypes(opts, defaults <...>)
```

- Removed dependency on `lodash.clonedeep`. We are using flat default objects, so `Object.assign({}, ...)` will suffice.
- Removed redundant cloning of `Object.keys` in `Object.keys(ref).concat(` - the `concat` does not mutate the inputs, so I don't know what I was thinking when I coded that. Anyway, it's sorted now.
- Added some line breaks on the IF conditions to make them more readable.

## 2.3.0 (2017-07-20)

- All deps and removed few redundant ones, switching to ES6 counterparts.
- Name in documentation and licenses
- Added .npmignore

## 2.2.0 (2017-07-04)

### Features

- Now `opts.schema` understands `opts.acceptArrays` setting: if the latter is `true`, that array will be traversed and each key will be matched against the types supplied in `opts.schema`. No more errors telling that array does not match the required type when `opts.acceptArrays` is on and all types inside that array match the types required by `opts.schema`.
- More unit tests. Coverage is still solid 100%.

Funny, I discovered this issue when I tried to set up `check-types-mini` on `easy-replace` ([npm](https://www.npmjs.com/package/easy-replace), [GitLab](https://gitlab.com/codsen/codsen/tree/master/packages/easy-replace)). Like they say, eat what you cook - the easiest way to discover issues is to use your own software. Especially, in production.

## 2.1.0 (2017-06-18)

### Features

- Now, the errors which are caused by misconfiguration of the `check-types-mini` itself will reference it as a source of an error. Once this library is configured correctly, then the errors can be personalised as per `opts.msg`.

## 2.0.0 (2017-06-12)

### Changes

- BREAKING API CHANGES. Third argument `msg` moved to `opts.msg`. Fourth argument `optsVarName` moved to `opts.optsVarName`. That was the right thing to do. Sorry for any hassle updating.

## 1.6.0 (2017-06-11)

### Features

- `opts.schema` - let's you enforce any schema you want for any key. Case-insensitive, just put types. `object` means plain object, not `array`. `whatever`, and `any` are also valid values. Algorithm will check the `opts.schema` first, then if the keys does not exist there, will check its type in `defaults`.

## 1.5.0 (2017-06-11)

### Changes

- 🔧 Fixed a bug involving `null` values. I overused `existy()`, in this case, using it to check existence of a key in an Object. The right way is to use `.hasOwnProperty`. Silly me. {facepalm}
- 🔧 Now `opts.enforceStrictKeyset` checks both ways, the keysets of both object and reference object have to match _strictly_. Previously I tried to cheat and check only one direction, assuming the object will be `object-assign`'ed from the reference. But this morning I was thinking, what it isn't? For me it's easy to close this error rabbit-hole, so let's do it.

## 1.4.0 (2017-06-10)

### Features

- `opts.enforceStrictKeyset` will now by default `throw` if there are any keys in the options object, that don't exist in the reference object.

## 1.3.0 (2017-05-22)

### Features

- `opts.acceptArrays` will accept arrays too, if they contain only the same type elements as the one that's being checked.
- `opts.acceptArraysIgnore` - lets you ignore per-key level when `opts.acceptArrays` is on. 👍

## 1.2.0 (2017-05-15)

### Features

- `opts.ignoreKeys` won't throw now if input is a single string.

## 1.1.0 (2017-05-15)

### Features

- `opts.ignoreKeys`

## 1.0.0 (2017-05-15)

- First public release
