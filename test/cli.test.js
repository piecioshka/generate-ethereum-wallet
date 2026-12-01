import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const CLI = fileURLToPath(new URL("../bin/cli.js", import.meta.url));
const pkg = createRequire(import.meta.url)("../package.json");

function run(...args) {
  return spawnSync(process.execPath, [CLI, ...args], { encoding: "utf8" });
}

describe("CLI", () => {
  it("prints the wallet as JSON with --json", () => {
    const result = run("--json");

    assert.equal(result.status, 0);
    const wallet = JSON.parse(result.stdout);
    assert.deepEqual(Object.keys(wallet).sort(), [
      "address",
      "mnemonic",
      "privateKey",
    ]);
    assert.match(wallet.address, /^0x[0-9a-fA-F]{40}$/);
    assert.match(wallet.privateKey, /^0x[0-9a-f]{64}$/);
    assert.equal(wallet.mnemonic.split(" ").length, 24);
  });

  it("accepts -j as an alias of --json", () => {
    const result = run("-j");

    assert.equal(result.status, 0);
    assert.doesNotThrow(() => JSON.parse(result.stdout));
  });

  it("prints the formatted wallet without flags", () => {
    const result = run();

    assert.equal(result.status, 0);
    assert.match(result.stdout, /Ethereum Wallet Generated Successfully!/);
  });

  it("prints the version with --version", () => {
    const result = run("--version");

    assert.equal(result.status, 0);
    assert.equal(result.stdout.trim(), `${pkg.name} v${pkg.version}`);
  });

  it("prints usage with --help", () => {
    const result = run("--help");

    assert.equal(result.status, 0);
    assert.match(result.stdout, /Usage:/);
  });

  for (const args of [["--jsno"], ["-x"], ["--json", "extra"], ["wallet"]]) {
    it(`fails with a usage error and no wallet for: ${args.join(" ")}`, () => {
      const result = run(...args);

      assert.equal(result.status, 2);
      assert.equal(result.stdout, "");
      assert.match(result.stderr, /Usage:/);
      assert.doesNotMatch(result.stderr, /0x[0-9a-fA-F]{40}/);
    });
  }
});
