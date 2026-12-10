import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";

const basePath = process.env.PAGES_BASE_PATH || "";
const output = path.resolve("dist");
const pages = [
  "index.html",
  "blog/index.html",
  "blog/making-of-wunderbox/index.html",
];

test("exported pages resolve their local assets under the Pages base path", () => {
  for (const page of pages) {
    const html = readFileSync(path.join(output, page), "utf8");
    const assets = [
      ...html.matchAll(/<(?:img|script|link)\b[^>]*\b(?:src|href)="([^"]+)"/g),
    ]
      .map((match) => match[1])
      .filter((url) => url.startsWith("/") && !url.startsWith("//"));
    const grain = html.match(
      /background-image:url\(&quot;([^&]+)&quot;\)|background-image:url\("([^"]+)"\)/,
    );
    assert.ok(grain, `${page} should include the grain texture`);
    assets.push(grain[1] || grain[2]);
    assert.ok(assets.length > 1, `${page} should include local assets`);

    for (const url of assets) {
      assert.ok(
        url.startsWith(`${basePath}/`),
        `${page}: ${url} is missing the base path`,
      );
      const localPath = decodeURIComponent(
        url.slice(basePath.length).split("?")[0],
      );
      assert.ok(
        existsSync(path.join(output, localPath)),
        `${page}: ${url} does not exist in the export`,
      );
    }
  }
});

test("exported blog routes and Markdown images use the Pages base path", () => {
  const home = readFileSync(path.join(output, "index.html"), "utf8");
  const post = readFileSync(
    path.join(output, "blog/making-of-wunderbox/index.html"),
    "utf8",
  );
  assert.ok(home.includes(`href="${basePath}/blog/"`));
  assert.ok(home.includes(`href="${basePath}/blog/making-of-wunderbox/"`));
  assert.ok(post.includes(`src="${basePath}/images/original-logo.png"`));
});
