# Biome checks

## Captured loop counters

In [email-comb PR #152](https://github.com/codsen/codsen/pull/152), Mathias
Lundell traced intermittent stalls on Node 24 and 26 to a character scan.
Two callbacks captured the `let` counter declared in the `for` header. V8 could
enter and leave optimized code on every character.

If every callback finishes in the current iteration, declare the counter
immediately before the loop. Keep it inside any enclosing loop so each pass
starts at the original index.

```js
let i = 0;
for (; i < str.length; i++) {
  if (markers.some((marker) => str.startsWith(marker, i))) break;
}
```

The `noCapturedLoopIndex` Biome plugin checks `packages/*/src/**` and
`packages/*/cli.js`. It resolves references to individual `let` bindings in
classic `for` headers. A callback parameter shadowing the index is harmless.
The plugin recognizes immediate calls, inline callbacks to common array
methods, and the `cb` option of the four `string-match-left-right` matchers.
It skips a binding if any capture is async, a generator, stored, or passed
to an unrecognized function. Review those cases by hand.

Hoisting changes what a callback can observe later. The plugin offers no
automatic fix. Check the receiver before changing code since a custom method
or a lazy iterator can also be called `map`. If the callback needs its own
index, keep the declaration in the header and explain why in a
`// biome-ignore lint/plugin/noCapturedLoopIndex` comment above the loop.

Biome supplies `@biomejs/runtime/plugin` when loading the JavaScript plugin.
Run `node_modules/.bin/uvu ops/helpers/tests biomeRulesCli` after changing
the rule or upgrading Biome.

## uvu runner guard

`require-uvu-test-run.grit` checks runtime runner imports from `uvu`, regardless
of whether assertions use `uvu/assert`, `node:assert`, or another library.
Assertion-only modules and explicit TypeScript type imports need no runner.

Use these forms in maintained test modules:

- Import `test` by name, optionally with `as`. All aliases refer to uvu's same
  singleton, so one direct `alias.run()` starts it.
- Import `suite` by name, optionally with `as`, and assign each direct factory
  call to a module-level identifier. Exported variable declarations and multiple
  declarators are supported. Each distinct suite needs its own `.run()` call.
- Put each runner call in a standalone module-level expression statement:
  `test.run();` or `spec.run();`. Calls inside functions, blocks, conditions,
  assignments, or other expressions do not satisfy the guard.
- Register ordinary tests. Biome's built-in rules reject `test.only` and
  `test.skip`; the plugin adds checks for aliases and suite instances.

Namespace, default, combined-default, bare side-effect, literal dynamic, and
`require("uvu")` imports receive an unsupported-import diagnostic. A runtime
`suite` import must create at least one supported suite declaration. Factory
calls outside those declarations receive an unsupported-creation diagnostic.
Use the named import and direct declaration forms instead of adding an exemption.

Indirect starts, including copied runner methods and computed `.run` access,
cannot replace a supported direct start. Once a valid direct start exists,
other indirect references are outside this guard's analysis.

This is a structural safeguard, not a control-flow or symbol-resolution check.
Keep runner and factory names unshadowed, and do not reassign suite bindings.
The guard does not follow arbitrary alias chains, computed module names, or
runtime changes to methods, nor prove that execution reaches a valid start.

The patterns use Biome syntax fields and are checked against the installed
Biome version. Re-run `ops/helpers/tests/biomeRulesCli.test.js` when changing
the plugin or upgrading Biome. Its fixtures inherit the real root configuration
and invoke the actual CLI; runner checks are exercised alongside the other
rules. Keep the root `packages/*/tap` force-ignore intact.

## Explicit-any allowances

The source override in [biome.json](../../biome.json) enables `noExplicitAny`
for `packages/*/src/**`. A later override lists the exact legacy source files
that still contain explicit `any` types. Keep that list sorted and limited to
existing type debt; new files in the same packages remain checked.

When improving a listed file's types, remove its allowance once it passes the
rule. Use correct relationships or justified local suppressions, and verify the
package's public types and consumers. Replacing every `any` with `unknown`
mechanically can break the API without making its types more useful.

The global setting remains off for generated declarations and intentional
consumer-type tests. Fix declaration types through their authored source and
build pipeline, without editing generated `.d.ts` files.

## Promise handling

`noFloatingPromises`, `noMisusedPromises`, and `useAwaitThenable` run at error
severity. Await asynchronous work or handle its rejection. Marking a promise
with `void` does not handle a rejection.

Only `noFloatingPromises` is disabled for `packages/*/perf/check.js`. Those
launchers call [runPerf](../scripts/perf.js), which catches benchmark failures,
reports them, and sets `process.exitCode`. This exception preserves that
existing ownership; new asynchronous work still needs explicit handling. The
other two promise rules remain active in benchmark launchers, and neighboring
performance scripts have no exception.

These checks use Biome's project/type inference. Keep TypeScript and runtime
tests alongside them; a clean lint result does not prove every async path.
