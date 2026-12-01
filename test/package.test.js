import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);

describe("package entry", () => {
  it("can be loaded with require()", () => {
    const lib = require("generate-ethereum-wallet");

    assert.equal(typeof lib.generateWallet, "function");
    assert.equal(typeof lib.walletFromMnemonic, "function");
    assert.equal(typeof lib.displayWallet, "function");
  });

  it("does not depend on ethers at runtime", () => {
    const pkg = require("../package.json");

    assert.equal(pkg.dependencies.ethers, undefined);
  });
});
