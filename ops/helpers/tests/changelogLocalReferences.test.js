import { test } from "uvu";
import { equal } from "uvu/assert";

import { findLocalReferences } from "../changelogLocalReferences.js";

test("01 - published links are accepted", () => {
  for (const source of [
    "- fix ([a1b2c3d](https://github.com/codsen/codsen/commit/a1b2c3d))",
    "- see http://example.com and <mailto:a@example.com>",
    "- see [ranges-offset](/os/ranges-offset/) and [above](#100)",
    "- see https://example.com/home/news/today",
    '- <a href="https://codsen.com">site</a>',
  ]) {
    equal(findLocalReferences(source), [], "01.01");
  }
});

test("02 - links which are not published addresses are reported", () => {
  for (const url of [
    "/Users/someone/mono/reference/runme.js:1",
    "/opt/mono/runme.js",
    "file:///opt/mono/runme.js",
    "vscode://file/opt/mono/runme.js",
    "C:/mono/runme.js",
    "./reference/runme.js",
    "reference/runme.js",
  ]) {
    const expected = [{ line: 3, reference: url }];
    equal(
      findLocalReferences(`# Log\n\n- Make [x](${url}) y`),
      expected,
      "02.01",
    );
    equal(findLocalReferences(`[x]\n\n[x]: ${url}`), expected, "02.02");
    equal(findLocalReferences(`# Log\n\n![x](${url})`), expected, "02.03");
  }
});

test("03 - raw HTML links are reported on their own line", () => {
  equal(
    findLocalReferences(
      '<div>\n<a href="./a.js">a</a>\n<img src=b.png>\n</div>',
    ),
    [
      { line: 2, reference: "./a.js" },
      { line: 3, reference: "b.png" },
    ],
    "03.01",
  );
});

test("04 - home directories are reported in prose and code", () => {
  equal(
    findLocalReferences(
      [
        "Read /Users/someone/a.js",
        "",
        "Read `/home/someone/a.js`",
        "",
        "```",
        "C:\\Users\\someone\\a.js",
        "```",
      ].join("\r\n"),
    ),
    [
      { line: 1, reference: "/Users/someone/" },
      { line: 3, reference: "/home/someone/" },
      { line: 6, reference: "\\Users\\someone\\" },
    ],
    "04.01",
  );
});

test("05 - links and HTML quoted as code are examples, not references", () => {
  equal(
    findLocalReferences(
      'Render `[a](./b)` and `file:` values\n\n```\n<a href="./c">\n[d](./e)\n```\n',
    ),
    [],
    "05.01",
  );
});

test.run();
