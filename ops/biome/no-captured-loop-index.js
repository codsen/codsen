import {
  ast,
  defineRule,
  nodeKinds,
  registerDiagnostic,
} from "@biomejs/runtime/plugin";

const callbackExpressions = nodeKinds(
  "JS_ARROW_FUNCTION_EXPRESSION",
  "JS_FUNCTION_EXPRESSION",
  "JS_METHOD_OBJECT_MEMBER",
);
const otherClosures = nodeKinds(
  "JS_FUNCTION_DECLARATION",
  "JS_GETTER_OBJECT_MEMBER",
  "JS_SETTER_OBJECT_MEMBER",
  "JS_CLASS_DECLARATION",
  "JS_CLASS_EXPRESSION",
);

// Method names alone cannot prove the receiver's runtime type. Never offer
// a rewrite that could change what a retained callback observes.
const arrayMethods = new Set([
  "every",
  "filter",
  "find",
  "findIndex",
  "findLast",
  "findLastIndex",
  "flatMap",
  "forEach",
  "map",
  "reduce",
  "reduceRight",
  "some",
  "sort",
  "toSorted",
]);
const matchers = new Set([
  "matchLeft",
  "matchLeftIncl",
  "matchRight",
  "matchRightIncl",
]);

function isInlineCallback(fn) {
  if (fn.asyncToken || fn.starToken) return false;
  let expression = fn;
  while (expression.parent?.kind === "JS_PARENTHESIZED_EXPRESSION") {
    expression = expression.parent;
  }
  const parent = expression.parent;
  if (parent?.kind === "JS_CALL_EXPRESSION") return true;
  if (parent?.kind === "JS_CALL_ARGUMENT_LIST") {
    const args = parent.parent;
    const callee = args?.parent?.callee;
    // Only the first argument is the callback. Biome returns a fresh
    // syntax wrapper on each access, so object identity cannot locate it.
    return (
      callee?.kind === "JS_STATIC_MEMBER_EXPRESSION" &&
      arrayMethods.has(callee.member?.text) &&
      args.args[0]?.text === expression.text
    );
  }

  // string-match-left-right invokes options.cb before returning.
  const property = fn.kind === "JS_METHOD_OBJECT_MEMBER" ? fn : parent;
  if (property?.name?.text !== "cb") return false;
  const options = property.parent?.parent;
  const args = options?.parent?.parent;
  return (
    args?.kind === "JS_CALL_ARGUMENTS" &&
    matchers.has(args.parent?.callee?.text) &&
    args.args[3]?.text === options.text
  );
}

function capturedInline(binding) {
  const depth = binding.scope().ancestors().length;
  let captured = false;
  for (const reference of binding.allReferences()) {
    // Scope chains start at the use. Stop at the declaring loop, even when
    // another loop or block separates the callback from the declaration.
    const scopes = reference.scope().ancestors();
    for (let i = 0; i < scopes.length - depth; i++) {
      const node = scopes[i].syntax();
      if (otherClosures.has(node)) return false;
      if (!callbackExpressions.has(node)) continue;
      if (reference.syntax().parent?.kind === "TS_TYPEOF_TYPE") break;
      // Even one escaping capture can make sharing this index incorrect.
      if (!isInlineCallback(node)) return false;
      captured = true;
    }
  }
  return captured;
}

export const noCapturedLoopIndex = defineRule({
  query: ast("JS_FOR_STATEMENT", { semantic: true }),
  run(loop, { model }) {
    const declaration = loop.initializer;
    if (
      declaration?.kind !== "JS_VARIABLE_DECLARATION" ||
      declaration.kindToken !== "let"
    )
      return;
    for (const { id } of declaration.declarators) {
      if (id?.kind !== "JS_IDENTIFIER_BINDING") continue;
      const binding = model.asBinding(id);
      if (binding && capturedInline(binding)) {
        registerDiagnostic(
          id,
          "error",
          `Capturing '${id.text}' from a for header can cause repeated V8 deoptimizations. Move its declaration before the loop only if all callbacks finish within the iteration.`,
        );
      }
    }
  },
});
