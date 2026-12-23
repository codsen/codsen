# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## 7.0.0 (2026-12-23)

- feat(html-crush)!: require Node.js 20.19.4 or newer ([c2fc2b6](https://github.com/codsen/codsen/commit/c2fc2b6b71637fc461053bea796c6f594a766c3f))

### BREAKING CHANGES

- Node.js 18 is no longer supported; the minimum is now Node.js 20.19.4.

## 6.3.5 (2026-09-29)

### Bug Fixes

- **html-crush:** match tag names and markup keywords in any ASCII case ([7045a16](https://github.com/codsen/codsen/commit/7045a1679fcf4989bca96e885f641bb4818b717c))

## 6.3.4 (2026-09-21)

### Bug Fixes

- **html-crush:** preserve HTML raw text and attribute boundaries ([b1075fe](https://github.com/codsen/codsen/commit/b1075fe2870e3e4099e2a5b44b5096de376ab228))
- **html-crush:** preserve Yahoo media-query targeting whitespace ([4da66c2](https://github.com/codsen/codsen/commit/4da66c2d9d0be49e4c17dbc9c3696c051d6849d0))

## 6.3.3 (2026-09-09)

### Bug Fixes

- **html-crush:** preserve CSS escapes across whitespace edits ([0c1ce07](https://github.com/codsen/codsen/commit/0c1ce07cba1850cc59b9bb0f9abecac87993b0d1))
- **html-crush:** preserve CSS strings and decoded inline contexts ([4157b3c](https://github.com/codsen/codsen/commit/4157b3c864f5a99ba161d29b9f80542242718d54))
- **html-crush:** preserve token boundaries when removing CSS comments ([ce3b25f](https://github.com/codsen/codsen/commit/ce3b25fc01af59b04eba64e2e9ecdaa42b04db66))
- **html-crush:** report only effective CSS comment removal ([0d53f83](https://github.com/codsen/codsen/commit/0d53f83ee1e7b4e77c512a3e36882fa998411d97))

## 6.3.0 (2026-09-01)

### Bug Fixes

- align input option types with runtime ([ecbe95f](https://github.com/codsen/codsen/commit/ecbe95f3776101ae759b632b964c5f53579f012b))
- align range input and output types ([1a13db6](https://github.com/codsen/codsen/commit/1a13db665fe2f9e77c6b5fd509980c87e5a57baf))
- avoid unrelated comment line breaks ([e5e2ae6](https://github.com/codsen/codsen/commit/e5e2ae681ece0695a74d2f4b022665d81e867835))
- classify Unicode letters by code point ([e166119](https://github.com/codsen/codsen/commit/e166119a72e032ff4e3faffe6d35d766f8a011d0))
- keep progress within configured bounds ([4486713](https://github.com/codsen/codsen/commit/4486713f5c7a94e5c6e9ccb8aabcd6dbdc31e834))
- normalize end-of-file whitespace cleanup ([e13fd99](https://github.com/codsen/codsen/commit/e13fd99e705d6fd92ec39d0efedbaea6d60f7dce))
- preserve comment-like CSS strings ([4680eac](https://github.com/codsen/codsen/commit/4680eac5b16d868a4022e846e53b81e571415f53))
- preserve quoted attribute values ([6b0546e](https://github.com/codsen/codsen/commit/6b0546e98947ee98fdc4bd466fef46285eaec064))
- protect raw HTML element contents ([c6ffb0a](https://github.com/codsen/codsen/commit/c6ffb0a50a33a8586e83eeff409c0fefe6222730))
- remove unfinished CSS comments through EOF ([a0ebd01](https://github.com/codsen/codsen/commit/a0ebd01ba92970299ca7c5763eb9edc1e5cbb724))
- report conditional comment applicability ([2ee76fd](https://github.com/codsen/codsen/commit/2ee76fd9441715cfe5cde00121b359ad3ac2ae18))
- report terminal ranges-apply progress ([329e080](https://github.com/codsen/codsen/commit/329e0800a6b6186a0ff140619c07908c4923c8ac))

### Features

- report explicit output size units ([70f0cad](https://github.com/codsen/codsen/commit/70f0cada7e74b6451e5eaade3432a3a8d316372a))

### Performance Improvements

- avoid repeated range normalization ([07185c0](https://github.com/codsen/codsen/commit/07185c053a644004f378295758def93d66b90d02))

## 6.2.2 (2026-08-22)

### Performance Improvements

- optimise package hot paths and JSON editing ([f3112bd](https://github.com/codsen/codsen/commit/f3112bd7fc0d7c9bc09312d3744c950691d72ca5))

## 6.2.1 (2026-08-19)

### Performance Improvements

- Recorded a 3,440.01% higher normalized benchmark score than v6.1.3 (4.209022369707907 → 149).

## 6.2.0 (2026-08-19)

### Bug Fixes

- do not let a Jinja expression shorten an enclosing protection ([85d955d](https://github.com/codsen/codsen/commit/85d955da49bc586a39e8eb09af5b7bdb9c729145))
- isolate range state per crush call ([dec5331](https://github.com/codsen/codsen/commit/dec53312c4e55e6519398bd48246d92610a21b06))
- make validation diagnostics safe ([7b01074](https://github.com/codsen/codsen/commit/7b0107476f12734aeb8e82852ba980b187280110))
- protect every Jinja expression, not only the first ([741d3f5](https://github.com/codsen/codsen/commit/741d3f50c2727b46c124ae26cad048932fa2a180))
- resolve various review findings ([b60e9ee](https://github.com/codsen/codsen/commit/b60e9eeb499af94685cfb87b4970fe025be1fc10))
- retire direct publish aliases ([f98e31e](https://github.com/codsen/codsen/commit/f98e31eb89bc185471225664e610b55f34fbf648))

### Features

- add codsen-glob and migrate glob consumers ([5595a2b](https://github.com/codsen/codsen/commit/5595a2b267eaa6cb60072d037aef00b7a28edd42))
- refresh the tooling and generate with the latest dependencies ([781f802](https://github.com/codsen/codsen/commit/781f802911066a82a4533b0e5a3fcbd742d0dd83))

## 6.0.0 (2022-12-01)

### BREAKING CHANGES

- Minimum supported Node version is v14.18; we're dropping v12 support

## 5.0.22 (2022-08-02)

### Fixed

- export Opts and Res types ([a91c313](https://github.com/codsen/codsen/commit/a91c31378be43a93a51893d3383a3b53cb2bc5f0))

### Performance Improvements

- Recorded a 74.74% higher normalized benchmark score than v5.0.21 (4.961380484122148 → 8.66929113024107).

## 5.0.19 (2022-07-05)

### Performance Improvements

- Recorded a 73.35% higher normalized benchmark score than v5.0.18 (7.006415294859441 → 12.145485913370925).

## 5.0.18 (2022-05-04)

### Performance Improvements

- Recorded a 76.45% higher normalized benchmark score than v5.0.16 (3.9706987428986844 → 7.006415294859441).

## 5.0.16 (2022-04-18)

### Fixed

- tweak types ([104a64a](https://github.com/codsen/codsen/commit/104a64ab783c05af4ae8bd3eb653742eb95d0cd2))

## 5.0.15 (2022-04-17)

### Performance Improvements

- Recorded a 40.42% higher normalized benchmark score than v5.0.14 (4.349890317664265 → 6.108300966767633).

## 5.0.10 (2021-12-24)

### Performance Improvements

- Recorded a 29.01% higher normalized benchmark score than v5.0.9 (4.936752654741147 → 6.36902994522682).

## 5.0.9 (2021-12-24)

### Performance Improvements

- Recorded a 2.77% higher normalized benchmark score than v5.0.8 (4.803840859907383 → 4.936752654741147).

## 5.0.7 (2021-11-30)

### Performance Improvements

- Recorded a 29.15% higher normalized benchmark score than v5.0.5 (6.773020416495399 → 8.747356153811113).

## 5.0.0 (2021-09-09)

### Fixed

- tweaks to the line length calculation ([4ec1fe2](https://github.com/codsen/codsen/commit/4ec1fe224f8e2c32e94c085afb8cf517cc806a8c))

### Features

- avoid two closing curlies in a sequence ([b7293b0](https://github.com/codsen/codsen/commit/b7293b0bd5e132946936d41cfa36d27e61a11522)), closes [#16](https://github.com/codsen/codsen/issues/16)
- migrate to ES Modules ([8c9d95d](https://github.com/codsen/codsen/commit/8c9d95d5dea0b769c2f070397141918a4893d575))

### BREAKING CHANGES

- programs now are in ES Modules and won't work with Common JS `require()`

## 4.2.0 (2021-05-24)

### Features

- config file based major bump blacklisting ([e15f9bb](https://github.com/codsen/codsen/commit/e15f9bba1c4fd5f847ac28b3f38fa6ee633f5dca))

## 4.1.9 (2021-04-11)

### Reverts

- Revert "chore: setup refresh" ([23cf206](https://github.com/codsen/codsen/commit/23cf206970a087ff0fa04e61f94d919f59ab3881))

## 4.1.5 (2021-03-28)

### Fixed

- retain the same type of line endings as the input ([b171628](https://github.com/codsen/codsen/commit/b171628d3fc1c0909af61530c1bcaf970c310159))

## 4.1.0 (2021-02-27)

### Features

- single line break to be replaced with a single space ([020c26b](https://github.com/codsen/codsen/commit/020c26b9af81675f0b9dde097e218381a0ea3ef3)), closes [#3](https://github.com/codsen/codsen/issues/3)

## 4.0.1 (2021-01-28)

### Fixed

- add `testStats` to npmignore ([f3c84e9](https://github.com/codsen/codsen/commit/f3c84e95afc5514214312f913692d85b2e12eb29))
- correct the line length calculation around inline tags ([073f7a5](https://github.com/codsen/codsen/commit/073f7a5a2bb3f8ce0460e674deed9cf1eff63409))

## 4.0.0 (2021-01-23)

### Features

- rewrite in TS ([0ad6b4b](https://github.com/codsen/codsen/commit/0ad6b4bb7f3f883323b63dd26d4b196fa8cd50ed))

### BREAKING CHANGES

- there are no changes to the API, but just for safety, we're bumping _major_

## 2.0.5 (2020-09-15)

### Fixed

- improve CRLF line ending recognition ([ff3e3e7](https://gitlab.com/codsen/codsen/commit/ff3e3e7d7943a52e2339fb78e0cbd4677b72a11a))

## 2.0.0 (2020-07-04)

### Fixed

- fix typo in the output, in `log.timeTakenInMilliseconds` ([48debda](https://gitlab.com/codsen/codsen/commit/48debda98858aa83d6f7df4a3b7f85895756d67e))

### Features

- `opts.removeHTMLComments` ([2e51439](https://gitlab.com/codsen/codsen/commit/2e514393a3d25c9ebcc858435598964a1171f7d0))
- add recognition for outlook conditionals ([61f61c1](https://gitlab.com/codsen/codsen/commit/61f61c1ec5769e27f2ddd9a7d849a3b65c75d5d8))
- crop tighter around conditional comments ([cbc7383](https://gitlab.com/codsen/codsen/commit/cbc7383b702607e0b889d578433d78c838596b9f))
- report `applicableOpts` in the output ([fd3c879](https://gitlab.com/codsen/codsen/commit/fd3c8799d299b65ecdd090d964174fe7bd028f22))

### BREAKING CHANGES

- in output, `log.timeTakenInMiliseconds` is now called `log.timeTakenInMilliseconds`
  (two l's)

## 1.9.35 (2020-05-24)

### Fixed

- fixes the `pre`, `code`, `CDATA` and other code chunk skipping ([ec0408a](https://gitlab.com/codsen/codsen/commit/ec0408afee0b1a09cd711549cab6fefdc55efde8)), closes [#29](https://gitlab.com/codsen/codsen/issues/29)

## 1.9.0 (2019-09-14)

### Features

- don't remove space in front of !important within HTML conditionals ([e997f51](https://gitlab.com/codsen/codsen/commit/e997f51))

Davide Riva reported on emailgeeks slack that space in front of `!important` should not be removed, for example:

```html
<!--[if lte mso 11]>
  <style type="text/css">
    .class {
      width: 100% !important;
    }
  </style>
<![endif]-->
```

That's now implemented.

## 1.8.5 (2019-09-04)

### Fixed

- stop breaking `<!--<![endif]-->` into two parts, in front of `<![endif]` ([af421c7](https://gitlab.com/codsen/codsen/commit/af421c7))

## 1.8.3 (2019-08-24)

### Fixed

- adding one more breaking point for insurance, thanks Mark Robbins ([b21651b](https://gitlab.com/codsen/codsen/commit/b21651b))

## 1.8.0 (2019-08-08)

### Fixed

- previously inner tag whitespace removal was too lax, risking false positives ([ab59492](https://gitlab.com/codsen/codsen/commit/ab59492))
- update the program's name on throw error reports ([abd093a](https://gitlab.com/codsen/codsen/commit/abd093a))

### Features

- don't minify whitespace around brackets if there is a number on either side ([21ea2ff](https://gitlab.com/codsen/codsen/commit/21ea2ff))

## 1.7.0 (2019-07-24)

### Features

- Don't delete whitespace between closing curly brace and opening curly brace ([ef5efaa](https://gitlab.com/codsen/codsen/commit/ef5efaa))

## 1.6.0 (2019-07-15)

### Fixed

- Fix the rare cases where state of being within style tag was not terminated properly ([fefc206](https://gitlab.com/codsen/codsen/commit/fefc206)), closes [#11](https://gitlab.com/codsen/codsen/issues/11)

### Features

- Inline tag recognition and proper spacing ([ad97faf](https://gitlab.com/codsen/codsen/commit/ad97faf))

## 1.5.0 (2019-06-29)

### Features

- Set up perf checks ([c3ff0bf](https://gitlab.com/codsen/codsen/commit/c3ff0bf))

## 1.4.0 (2019-06-21)

### Features

- Break to the right of opening style tag if breaking on the left is turned on ([67ca84a](https://gitlab.com/codsen/codsen/commit/67ca84a))

## 1.3.0 (2019-06-18)

### Features

- `opts.reportProgressFuncFrom` and `opts.reportProgressFuncTo` ([4ebf439](https://gitlab.com/codsen/codsen/commit/4ebf439))
- Re-distribute the ratio of progress reported during main and final tasks ([1e80408](https://gitlab.com/codsen/codsen/commit/1e80408))

## 1.2.0 (2019-06-01)

### Features

- Delete leading whitespace inside inline CSS ([614d11b](https://gitlab.com/codsen/codsen/commit/614d11b))

## 1.1.0 (2019-06-01)

### Features

- Inline CSS minification ([0518f05](https://gitlab.com/codsen/codsen/commit/0518f05))
- Only replace line breaks when result will be smaller in size, not the same ([a431686](https://gitlab.com/codsen/codsen/commit/a431686))

## 1.0.11 (2019-04-06)

### Fixed

- Algorithm improvement not to break in front of `</a>` to prevent accidentally adding new spaces ([8939654](https://gitlab.com/codsen/codsen/commit/8939654))

## 0.8.0 (2019-01-20)

- Various documentation and setup tweaks after we migrated to monorepo
- Setup refresh: updated dependencies and all config files using automated tools

## 0.7.0 (2019-01-11)

- Add one more tag before which there will be a line break ([4f00871](https://gitlab.com/codsen/codsen/tree/master/packages/html-crush/commits/4f00871))

## 0.6.0 (2018-12-26)

- Add licence block at the top of built files in dist/ folder ([cb2c259](https://gitlab.com/codsen/codsen/tree/master/packages/html-crush/commits/cb2c259))
- Add more logging for doNothing state ([25262e5](https://gitlab.com/codsen/codsen/tree/master/packages/html-crush/commits/25262e5))
- Do not touch `CDATA` blocks ([920e9d9](https://gitlab.com/codsen/codsen/tree/master/packages/html-crush/commits/920e9d9))
- Don't minify script tags contents ([557e8fa](https://gitlab.com/codsen/codsen/tree/master/packages/html-crush/commits/557e8fa))
- Don't touch code within pre-code blocks ([d32c092](https://gitlab.com/codsen/codsen/tree/master/packages/html-crush/commits/d32c092))
- Fetch a handful of real websites and minify them for tests ([f7e8153](https://gitlab.com/codsen/codsen/tree/master/packages/html-crush/commits/f7e8153))
- Remove whitespace within `<script>` blocks, in front of `</script>` ([d1efb20](https://gitlab.com/codsen/codsen/tree/master/packages/html-crush/commits/d1efb20))
- Treat the whitespace in front of `<script>` ([75d85dc](https://gitlab.com/codsen/codsen/tree/master/packages/html-crush/commits/75d85dc))

## 0.5.0 (2018-12-14)

- Added licence banner at the top of each built file (all files in `dist/` folder)
- Improved readme file

## 0.4.0 (2018-12-13)

- Delete whitespace within `<script>` tag, before closing `</script>`.
- Added unit tests minifying a handful of real-world websites. If URL fetch succeeds and source HTML is a string and not an empty-one, we minify with couple settings and measure, are results less than or equal to the original sources.

## 0.3.0 (2018-12-12)

- Improvements to whitespace control in front of `<script>` tag when some options are on.

## 0.2.0 (2018-12-11)

- Program will not touch:
  - `CDATA` blocks
  - `<pre><code>...</code></pre>` blocks
  - `<script>` tag contents

## 0.1.0 (2018-12-10)

- First public release
