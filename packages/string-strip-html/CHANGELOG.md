# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## 14.0.0 (2026-12-23)

- feat(string-strip-html)!: require Node.js 20.19.4 or newer ([4ad9cea](https://github.com/codsen/codsen/commit/4ad9cea329b461d24a93cafd265915073dffc4c1))

### BREAKING CHANGES

- Node.js 18 is no longer supported; the minimum is now Node.js 20.19.4.

## 13.7.8 (2026-11-04)

### Bug Fixes

- **string-strip-html:** report malformed markup and all attributes to callbacks ([bf1305d](https://github.com/codsen/codsen/commit/bf1305da9704f477f79c7c17c450e088a3059fba))

## 13.7.7 (2026-09-29)

### Bug Fixes

- **string-strip-html:** stop dumping stale or undefined link hrefs ([4c74d08](https://github.com/codsen/codsen/commit/4c74d08139006deae494bd16b2301c962c3f682c))

## 13.7.6 (2026-09-25)

### Bug Fixes

- pattern, apostrophe inside angle brackets plus apostrophe ([6cfaecf](https://github.com/codsen/codsen/commit/6cfaecf4be82bc8ab8c9ca7d030afcd25371cc1c))

## 13.7.5 (2026-09-21)

### Bug Fixes

- **string-strip-html:** preserve literal RCDATA content ([1b757c3](https://github.com/codsen/codsen/commit/1b757c313404781a70c1482555bf73a8b2a8d42a))

## 13.7.3 (2026-09-09)

### Bug Fixes

- **string-strip-html:** keep quoted brackets inside attribute values ([11b9fda](https://github.com/codsen/codsen/commit/11b9fdaed7a45a52e1dd20e7f675708b76271637))

## 13.7.1 (2026-09-06)

### Performance Improvements

- Recorded a 12.38% higher normalized benchmark score than v13.7.0 (315 → 354).

### Bug Fixes

- remove title the npm dev-dependency and the single example consumer of it ([b48ee05](https://github.com/codsen/codsen/commit/b48ee059d87e2a72ea53e084e1ff1f5b40d386f3))
- **string-strip-html:** use canonical HTML entity decoding and preserve attribute state ([5e1f8d3](https://github.com/codsen/codsen/commit/5e1f8d3874388fd8e91eabf19a26b8966f7a401e))

## 13.7.0 (2026-09-01)

### Bug Fixes

- align combined callback range fields ([fcb5336](https://github.com/codsen/codsen/commit/fcb533644e4a5e538a0d5a482ba46f74ab386682))
- align incomplete tag policy at EOF ([f5a3bff](https://github.com/codsen/codsen/commit/f5a3bff68b717e1299fd9e487a5727bc2502a72c))
- align range input and output types ([1a13db6](https://github.com/codsen/codsen/commit/1a13db665fe2f9e77c6b5fd509980c87e5a57baf))
- **ast-monkey:** preserve traversal data semantics ([861b9fc](https://github.com/codsen/codsen/commit/861b9fc242abb9e6a06c665a80e884970276b22d))
- avoid quote-named callback attributes ([efa75c9](https://github.com/codsen/codsen/commit/efa75c9cbccd35921fe4a0e3d590bd611c4b72e0))
- derive filtered tag locations from output ranges ([d1141e0](https://github.com/codsen/codsen/commit/d1141e0bb9fc81edf5d5017dcf4ff0c8f9344cc6))
- expose callback coordinates in source space ([ed2f109](https://github.com/codsen/codsen/commit/ed2f109b5634323416da93dd306d66fe90fdc641))
- isolate callback metadata snapshots ([0e8a4c4](https://github.com/codsen/codsen/commit/0e8a4c40ce55e0fa7229aa1106dfa8ff969ff5bd))
- isolate dirty-tag recognition probes ([b2fc940](https://github.com/codsen/codsen/commit/b2fc94034906bdf7e0ec501ee2e38a4f51577522))
- match configured tag names case-insensitively ([d526a12](https://github.com/codsen/codsen/commit/d526a12535fce5ac2576e807f1afbc64d4b06c14))
- normalize callback-forwarded edge ranges ([b1bf8d1](https://github.com/codsen/codsen/commit/b1bf8d19f69cb4d8d6d52939f184f118c9b99cf5))
- parse unquoted attribute values ([078194b](https://github.com/codsen/codsen/commit/078194bef3b31a137547b066a047acc5c937acd3))
- publish truthful callback token shapes ([3decb41](https://github.com/codsen/codsen/commit/3decb41207762ab0cda853c74aa25f1078315622))
- report progress across skipped input spans ([5604860](https://github.com/codsen/codsen/commit/56048602d89719d59773014b80c4436540a8bf7b))
- require exact script closing tag names ([bed43c6](https://github.com/codsen/codsen/commit/bed43c699f8f94ccbc600c6f4bb2eba805170381))
- reset malformed tag candidates ([e6a42e9](https://github.com/codsen/codsen/commit/e6a42e929759be33549557fe77851b59b37688da))
- tweak the perf ([d5c7290](https://github.com/codsen/codsen/commit/d5c72900152ba83bb92425d10ea402038634884e))
- validate callback options eagerly ([0f8c8e0](https://github.com/codsen/codsen/commit/0f8c8e010331e2cdbcdafb5cc7b594bfd008c3f5))

### Features

- correct the proposedReturn ending range index to cover the whole tag ([047304f](https://github.com/codsen/codsen/commit/047304fa1aac34a23f02a3124e052ebc51add04d))
- perf improvements ([1c444a3](https://github.com/codsen/codsen/commit/1c444a3bb8725c7f53144f3d1f70006ce669cb20))

### Performance Improvements

- Recorded a 14.96% higher normalized benchmark score than v13.6.2 (274 → 315).
- record string-strip-html regression ([23e7842](https://github.com/codsen/codsen/commit/23e7842913f2c3128755fc8d2ce3ddaa2df29474))

## 13.6.2 (2026-08-22)

### Performance Improvements

- Recorded a 4.58% higher normalized benchmark score than v13.6.1 (262 → 274).
- optimise package hot paths and JSON editing ([f3112bd](https://github.com/codsen/codsen/commit/f3112bd7fc0d7c9bc09312d3744c950691d72ca5))
- record lodash-es removal benchmarks ([0f69b6f](https://github.com/codsen/codsen/commit/0f69b6fdb8c3be04eaa02f82de107390b5263ce9))

## 13.6.1 (2026-08-19)

### Performance Improvements

- Recorded a 191.95% higher normalized benchmark score than v13.6.0 (89.742286422008 → 262).

## 13.6.0 (2026-08-19)

### Bug Fixes

- make validation diagnostics safe ([7b01074](https://github.com/codsen/codsen/commit/7b0107476f12734aeb8e82852ba980b187280110))
- migrate the formatting to biome, sort the imports, process all files ([91bd919](https://github.com/codsen/codsen/commit/91bd9190100e1999613c0bb5eb721a952a5aee56))
- reject invalid HTML tag-name starters ([8a6d780](https://github.com/codsen/codsen/commit/8a6d780883bbfab8f677b2f8cac02d032aa0a124)), closes [#97](https://github.com/codsen/codsen/issues/97)
- resolve various review findings ([b60e9ee](https://github.com/codsen/codsen/commit/b60e9eeb499af94685cfb87b4970fe025be1fc10))
- retire direct publish aliases ([f98e31e](https://github.com/codsen/codsen/commit/f98e31eb89bc185471225664e610b55f34fbf648))
- trim production type dependencies ([426e081](https://github.com/codsen/codsen/commit/426e081f78e72bf3caecc138b339722309630dd8))

### Features

- add codsen-glob and migrate glob consumers ([5595a2b](https://github.com/codsen/codsen/commit/5595a2b267eaa6cb60072d037aef00b7a28edd42))
- algorithm improvements, also migrate to biome and format everything ([8ca03c0](https://github.com/codsen/codsen/commit/8ca03c0aeed63755c69d7240270fcc981bf4073f))
- refresh the tooling and generate with the latest dependencies ([781f802](https://github.com/codsen/codsen/commit/781f802911066a82a4533b0e5a3fcbd742d0dd83))
- replace string-strip-html's per-tag range re-merge with a ranges-push predicate ([913a9f6](https://github.com/codsen/codsen/commit/913a9f6323e5d4b7f95c9f282e0dacfcf145c128))

### Performance Improvements

- stop shipping debug-only work in published bundles ([6fe5fee](https://github.com/codsen/codsen/commit/6fe5feebdf726b553ae3034690634166b461fca5))

## 13.4.8 (2024-04-04)

### Bug Fixes

- do not store value into attrObj if empty quotes ([9faad8f](https://github.com/codsen/codsen/commit/9faad8f827f11a9d3ec5ab0597c8101ace60b951))

## 8.5.0 (2023-05-14)

### Features

- back-porting the latest v13.4.0 to CJS and releasing as non-pure ESM (no `type: module` in package.json).

## 13.4.0 (2023-05-14)

### Features

- add `opts.ignoreIndentations` (useful when stripping tags from markdown) ([70a8e69](https://github.com/codsen/codsen/commit/70a8e69ffca71d621a208677f16322fcba81ea40)), closes [#71](https://github.com/codsen/codsen/issues/71)

## 13.3.0 (2023-05-14)

### Features

- improve breadcrumb pattern recognition ([bc05dcb](https://github.com/codsen/codsen/commit/bc05dcb02c9492839e3e551c84ab984e7b06ef70)), closes [#78](https://github.com/codsen/codsen/issues/78)

## 13.2.0 (2023-02-22)

### Features

- make `ignoreTagsWithTheirContents` to recognise self-closing tags ([7946d68](https://github.com/codsen/codsen/commit/7946d685cf882b4e0e6157522e2dd23655616d66)), closes [#66](https://github.com/codsen/codsen/issues/66)

## 13.1.0 (2023-02-04)

### Features

- strip tags inside HTML attribute values ([94a25c7](https://github.com/codsen/codsen/commit/94a25c71a531e185f4634a51ca11d3daaeacb9a7)), closes [#65](https://github.com/codsen/codsen/issues/65)

## 8.4.0 (2022-12-22)

### Features

- back-porting the latest v13.0.3 to CJS and releasing as non-pure ESM (no `type: module` in package.json).

## 13.0.0 (2022-12-01)

### BREAKING CHANGES

- minimum supported Node version is v14.18; we're dropping v12 support

## 12.0.0 (2022-11-14)

### Bug Fixes

- improve throw messages and rebase few tests ([c60cbf5](https://github.com/codsen/codsen/commit/c60cbf58f69fd5e2c06665abf736e7c27e94c70c))

### Features

- return both string and ranges ([3932619](https://github.com/codsen/codsen/commit/39326195ebf97a2ef3e3b29534a08c2c8b115f9e))

### BREAKING CHANGES

- main function returns both string and ranges; output is not a plain object; no more
  opts.returnRangesOnly

## 11.6.13 (2022-10-13)

### Fixed

- tweaks to broken code algorithm to align `dumpLinkHrefsNearby` enabled and disabled ([234faa1](https://github.com/codsen/codsen/commit/234faa1094f0dbc0c2cc8ba4345a5b91aa7cc94d))

## 11.6.10 (2022-10-05)

### Fixed

- respect `stripTogetherWithTheirContents` when dumpLinkHrefsNearby is on ([43209e7](https://github.com/codsen/codsen/commit/43209e7bc2a0d13ee5392171ea120b00c377b345)), closes [#54](https://github.com/codsen/codsen/issues/54)

## 11.6.0 (2022-08-31)

### Features

- treat HTML-encoded _Combining Grapheme Joiner_ (`U+034F`) character as whitespace ([5a0d7ec](https://github.com/codsen/codsen/commit/5a0d7ec6347459c67beae621902d6fee79d6db98))

## 11.5.0 (2022-08-31)

### Features

- add `opts.reportProgressFunc` ([4045496](https://github.com/codsen/codsen/commit/4045496da3624442a811522962d173c519a88164))

## 11.4.0 (2022-08-31)

### Features

- remove indentations in front of text too ([6527eb8](https://github.com/codsen/codsen/commit/6527eb8d3995f39b8d8736194ac1d78cedaf4b6b))

## 11.3.0 (2022-08-18)

### Features

- make `opts.dumpLinkHrefsNearby` sub-keys all optional too ([90810d8](https://github.com/codsen/codsen/commit/90810d8a2474a230d5b3413bf14fbcfe4cf4c7f1))

## 11.2.0 (2022-08-12)

### Features

- export types ([11b5fb9](https://github.com/codsen/codsen/commit/11b5fb936ce20e0a77c3a09806773e1cd7695c50))

## 11.1.0 (2022-08-01)

### Features

- improvements to `opts.dumpLinkHrefsNearby` against punctuation ([daab255](https://github.com/codsen/codsen/commit/daab255c7b4736031ccead973e084c296e6ddba7))

## 11.0.1 (2022-07-26)

### Fixed

- add more precautions when assuming string methods will exist ([00804b6](https://github.com/codsen/codsen/commit/00804b65a243f61fcf343fed6906e3b49646b156))
- align edge whitespace processing on cb and not on cb ([43ee6d5](https://github.com/codsen/codsen/commit/43ee6d585b8c7ae68a896d4c23a1cbca104fc83a))
- fix stripRecognisedHTMLOnly enabled to strip single letter tags ([1b7ff49](https://github.com/codsen/codsen/commit/1b7ff494290f019beb3dee191533d4dff2878606))

## 11.0.0 (2022-07-16)

### Features

- add inline tag recognition - `x<b>y</b>z` strips to `xyz` because `b` is [inline](https://developer.mozilla.org/en-US/docs/Web/HTML/Inline_elements) element — but — `x<div>y</div>z` strips to `x y z` because `div` is not inline element ([cbac254](https://github.com/codsen/codsen/commit/cbac254860419488c2a5e72c9a4e7d4663d840a3)), closes [#49](https://github.com/codsen/codsen/issues/49)

### BREAKING CHANGES

- Bumping major just formally, there are no API changes. The inline tags now have the correct surrounding whitespace.

## 10.1.0 (2022-07-13)

### Features

- improve whitespace control around punctuation ([d8318a7](https://github.com/codsen/codsen/commit/d8318a70d95425eddbea2976e3b26fd519068538)), closes [#49](https://github.com/codsen/codsen/issues/49)

## 10.0.0 (2022-07-06)

### Features

- Efficiency improvements — any tags within `<script>` are now skipped. From now, we won't be able to tackle the weird case when two paired tags are overlapping,

  ```html
  <script>
    a
    <style>
      b
    </script>
    c
  </style>
  ```

  That's the reason of a major semver bump. Our perf measurement doesn't cover the particular branch of the algorithm, so there is no perf difference in the [records](https://github.com/codsen/codsen/blob/main/packages/string-strip-html/perf/historical.json).

### Fixed

- Correct `DOCTYPE` attribute values pinged to the callback (all-`name`, no `value`)
- Fixes a rare [case](https://github.com/codsen/codsen/issues/48) when the program could enter the infinite loop condition when it encounters Nunjucks-Jinja-like (but different) templating literals. We added a hard check to prevent the backwards index offset.

### BREAKING CHANGES

- Bumping major just because formally, `DOCTYPE` tag attributes are now pinged to the callback differently than before (it's done correctly now, but differently nonetheless).

## 9.1.7 (2022-03-21)

### Fixed

- correct the types ([7ec82ab](https://github.com/codsen/codsen/commit/7ec82aba4f80e90ef6564dcff60f8e4fe5e19fc8))

## 9.1.0 (2021-11-22)

### Features

- `opts.ignoreTagsWithTheirContents` ([39dad96](https://github.com/codsen/codsen/commit/39dad967940208f7ac0e88fb1faa04a019f83b75))
- `opts.stripRecognisedHTMLOnly` ([50010a8](https://github.com/codsen/codsen/commit/50010a8e48fd4c66a7160da8a6400942d6eca102))

## 9.0.0 (2021-09-09)

### Features

- migrate to ES Modules ([8c9d95d](https://github.com/codsen/codsen/commit/8c9d95d5dea0b769c2f070397141918a4893d575))

### BREAKING CHANGES

- programs now are in ES Modules and won't work with Common JS `require()`

## 8.3.0 (2021-05-24)

### Fixed

- skip jinja-nunjucks tags to run faster ([307a578](https://github.com/codsen/codsen/commit/307a5784278b94f4287cf8306f7c19f40e68ca43))

### Features

- config file based major bump blacklisting ([e15f9bb](https://github.com/codsen/codsen/commit/e15f9bba1c4fd5f847ac28b3f38fa6ee633f5dca))

## 8.2.12 (2021-04-11)

### Reverts

- Revert "chore: setup refresh" ([23cf206](https://github.com/codsen/codsen/commit/23cf206970a087ff0fa04e61f94d919f59ab3881))

## 8.2.0 (2021-02-07)

### Features

- better recognition for Rails or Phoenix templating tags ([9aeddc3](https://github.com/codsen/codsen/commit/9aeddc3e47d7e488b6c63f205df3f7a05c78c017)), closes [#2](https://github.com/codsen/codsen/issues/2)

## 8.1.0 (2021-01-28)

### Features

- extend ESP tag recognition to all <%... tags ([d552f86](https://github.com/codsen/codsen/commit/d552f86f98d7e2d9743e709dd088ea2ba8d011dc))

## 8.0.1 (2021-01-28)

### Fixed

- add `testStats` to npmignore ([f3c84e9](https://github.com/codsen/codsen/commit/f3c84e95afc5514214312f913692d85b2e12eb29))

## 8.0.0 (2021-01-23)

### Features

- rewrite in TS, start using named exports ([e6fe544](https://github.com/codsen/codsen/commit/e6fe544cb94727b18793d0e13303ee3b407cde1b))

### BREAKING CHANGES

- previously you'd consume like: `import stripHtml from ...` - now: `import { stripHtml } from ...`

## 7.0.0 (2020-11-28)

Accidental version bump during migration to SourceHut. Sorry about that.

## 6.3.0 (2020-11-10)

### Features

- algorithm improvements ([5c2a45f](https://gitlab.com/codsen/codsen/commit/5c2a45f176cbb3ff200668ab2357571ccec4ba09))

## 6.2.0 (2020-10-26)

### Features

- better recognise some JSON patterns ([450d30a](https://gitlab.com/codsen/codsen/commit/450d30a9a662ab9097da9661c515979ae35651a7))

## 6.1.0 (2020-10-13)

### Fixed

- fix filteredTagLocations closing location on paired tags ([43ce393](https://gitlab.com/codsen/codsen/commit/43ce393391f81dcc8de4e3de70e463356f4d0af5))

### Features

- wildcard ALL option for `opts.stripTogetherWithTheirContents` ([d2031ab](https://gitlab.com/codsen/codsen/commit/d2031ab11260a24f436cef64ca5d8d43b9ae10e1))

## 6.0.0 (2020-09-15)

### Fixed

- correct `filteredTagLocations` for pair tags which are stripped with content ([6bd6f4c](https://gitlab.com/codsen/codsen/commit/6bd6f4c8639571089bb3baa3b8146045ca891375))

### BREAKING CHANGES

- now filteredTagLocations shows only one range for pair tags which are to be
  stripped with their contents

## 5.0.0 (2020-08-16)

Why change what's returned, upon user's request, when we can return everything and let the user pick?

### BREAKING CHANGES

That's why we removed `opts.returnRangesOnly`.

Function's output is a plain object now, containing:

1. cleaned string (considering `opts.ignoreTags` and `opts.onlyStripTags`)
2. gathered _ranges_, used to produce cleaned string (considering `opts.ignoreTags` and `opts.onlyStripTags`)
3. tag locations of all spotted HTML tags IGNORING the whitelist/blacklist `opts.ignoreTags` and `opts.onlyStripTags`
4. locations of filtered HTML tags (considering `opts.ignoreTags` and `opts.onlyStripTags`)
5. plus, some statistics goodies

```js
stripHtml("abc<a>click me</a>def");
// => {
//      log: {
//        timeTakenInMilliseconds: 6
//      },
//      result: "abc click me def",
//      ranges: [
//        [3, 6, " "],
//        [14, 18, " "],
//      ],
//      allTagLocations: [
//        [3, 6],
//        [14, 18],
//      ],
//      filteredTagLocations: [
//        [3, 6],
//        [14, 18],
//      ],
//    }
```

`allTagLocations` can be used for syntax highlighting, for example.

**Migration instructions:**

Previously, function on defaults returned result string. Now it's under `result` key, in output plain object.
Previously, you could request _ranges_ output via `opts.returnRangesOnly`. Now _ranges_ are always present under key `ranges`.

Some people mistakenly took _ranges_ output for exact tag locations. Now exact tag locations are under `allTagLocations` key.

That's different from _ranges_ output, because _ranges_ are instructions: what to add, what to replace and can be merged and their character indexes covered will include whitespace management.

`allTagLocations`, on other hand, are exact tag locations. If you slice them using `String.slice()` you'll get string from bracket-to-bracket like `<a>`.

## 4.4.0 (2020-04-26)

### Features

- harden the linting rules and make them all pass ([812d17e](https://gitlab.com/codsen/codsen/commit/812d17e02f2d2e1d45e05e94c64ef28a4b3eb017))

## 4.3.0 (2019-09-23)

### Features

- respect double line breaks ([2c09d59](https://gitlab.com/codsen/codsen/commit/2c09d59)), closes [#15](https://gitlab.com/codsen/codsen/issues/15)

## 4.2.0 (2019-09-04)

### Features

- add previously missing `tag.lastClosingBracketAt` on ignored tags ([f35e595](https://gitlab.com/codsen/codsen/commit/f35e595))
- make the callback (`opts.cb`) ping the ignored tags too ([d9302e7](https://gitlab.com/codsen/codsen/commit/d9302e7))
- report `tag.slashPresent` as index of the slash, not as a boolean ([96ce6c8](https://gitlab.com/codsen/codsen/commit/96ce6c8))

## 4.1.0 (2019-08-24)

### Features

- implement callback interface, `opts.cb` ([79bc8dc](https://gitlab.com/codsen/codsen/commit/79bc8dc))

## 3.5.0 (2019-01-20)

- Various documentation and setup tweaks after we migrated to monorepo
- Setup refresh: updated dependencies and all config files using automated tools

## 3.3.0 (2018-12-26)

### Fixed

- 🐛 Throwing case when tag is the last in string and has closing bracket missing ([ef44f63](https://gitlab.com/codsen/codsen/tree/master/packages/string-strip-html/commits/ef44f63))

### Features

- Algorithm improvements ([8a82b8e](https://gitlab.com/codsen/codsen/tree/master/packages/string-strip-html/commits/8a82b8e))
- Delete trailing whitespace after dirty code chunk: tag + missing opening bracket tag ([71f720c](https://gitlab.com/codsen/codsen/tree/master/packages/string-strip-html/commits/71f720c))
- Improvements to exclamation mark punctuation ([e31fd3b](https://gitlab.com/codsen/codsen/tree/master/packages/string-strip-html/commits/e31fd3b))
- `opts.dumpLinkHrefsNearby` and algorithm improvements ([777407e](https://gitlab.com/codsen/codsen/tree/master/packages/string-strip-html/commits/777407e))
- Add `opts.onlyStripTags` ([7bb49c8](https://gitlab.com/codsen/codsen/tree/master/packages/string-strip-html/commits/7bb49c8))
- Add `opts.trimOnlySpaces` ([b8c6f29](https://gitlab.com/codsen/codsen/tree/master/packages/string-strip-html/commits/b8c6f29))

## 3.2.0 (2018-07-22)

- Fixed `opts.returnRangesOnly` - when there are no HTML tags in the input and the option is on, an empty array is returned (as opposed to the input string, incorrectly returned previously). Sorry about that.

## 3.1.0 (2018-07-17)

- Added `opts.onlyStripTags`

## 3.0.0 (2018-07-03)

Breaking changes: `opts.dumpLinkHrefsNearby` was previously Boolean. Now it's a plain object and its key `enabled` (`opts.dumpLinkHrefsNearby.enabled`) does the same thing that `opts.dumpLinkHrefsNearby` did before `v3`.

This makes it easier for us to contain all new `opts.dumpLinkHrefsNearby` settings in one place:

```js
{
  ignoreTags: [],
  stripTogetherWithTheirContents: stripTogetherWithTheirContentsDefaults,
  skipHtmlDecoding: false,
  returnRangesOnly: false,
  trimOnlySpaces: false,
  dumpLinkHrefsNearby: { // <------ CHANGED!
    enabled: false, // <-------- 💥 NEW!
    putOnNewLine: false, // <--- 💥 NEW!
    wrapHeads: "", // <--------- 💥 NEW!
    wrapTails: "" // <---------- 💥 NEW!
  }
}
```

- Now, input string is returned trimmed of whitespace in the beginning and in the end.

## 2.4.0 (2018-06-20)

- Two `range-` dependencies have been renamed, namely [ranges-push](https://www.npmjs.com/package/ranges-push) and [ranges-apply](https://www.npmjs.com/package/ranges-apply). We tapped them.

## 2.3.0 (2018-06-08)

- Improvements to dirty code recognition algorithm

## 2.2.0 (2018-06-02)

- `opts.dumpLinkHrefsNearby` - handy when producing Email Text versions
- Improved algorithm to understand HTML code that has been abruptly chopped off. If you select bunch of HTML where beginning is valid, but ending is somewhere in the middle of the tags, styles or whatnot, now that tag will be removed.
- Improved algorithm to detect and clean tags without closing bracket, if a new tag follows, with or without whitespace in between.

64 unit tests, 451 assertions, 2,226 lines of unit tests at 90% line coverage.

## 2.1.0 (2018-05-31)

- `opts.trimOnlySpaces` - up until now, by default, the outsides of the string was trimmed using `String.trim()` which erased:
  - non-breaking spaces (in combination with recursive entity decoding this means `&nbsp;` will also be erased)
  - tabs
  - line breaks (`\n`), carriage returns (`\r`) and combination thereof (`\r\n`)
  - some other less common but space-like characters.

  This becomes a challenge in automated environments where data is considered to be clean and multiple datum can be parts of another. For example, we might be cleaning JSON fields where value is "sandwitched" out of three fields: "Hi&nbsp;", "%%-firstname-%%", ", welcome to special club!". To improve formatting, some outer spaces like after "Hi" can be replaced with a non-breaking space. This way, words would never wrap there. However, if all fields were cleaned by a tool which used this HTML stripping function, outer non-breaking spaces would get deleted and result would end up: "HiJohn, welcome to special club!". This option makes trimming more strict - only spaces deleted during string trimming.

## 2.0.0 (2018-05-30)

One day I noticed that my [Nunjucks](https://mozilla.github.io/nunjucks/) code (just a greater-than comparison against a number) gets falsely interpreted as HTML by this library and went on to rewrite the whole thing from scratch. Now it's leaner, cleaner and with the same and double extra more unit tests.

### Features

- An even smarter algorithm, now being able to detect missing opening bracket on a tag, for example. Even latest Chrome `v.66` can't do that.
- Increased unit test assertion count from 148 to 370. Covering even more legit and stinky code cases.
- `opts.returnRangesOnly`

## 1.4.0 (2018-05-11)

- Set up [Prettier](https://prettier.io)
- Removed `package.lock` and `.editorconfig`
- Wired Rollup to remove comments from non-dev builds. It means, we can now leave the `console.log`s in the source code — Rollup will remove from production code.
- Unit tests are pointing at ES modules build, which means that code coverage is correct now, without Babel functions being missed

## 1.3.0 (2018-02-19)

- Now strips HTML comments too.

## 1.2.0 (2017-12-31)

- Improvements to `opts.stripTogetherWithTheirContents` and done a lot of rebasing.

## 1.1.0 (2017-12-07)

- Add `opts.stripTogetherWithTheirContents`

## 1.0.0 (2017-11-27)

- First public release
