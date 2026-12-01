#!/usr/bin/env node

import { createRequire } from "node:module";
import { parseArgs } from "node:util";
import { generateWallet, displayWallet } from "../index.js";

const pkg = createRequire(import.meta.url)("../package.json");

const usage = `
Usage: ${pkg.name} [options]

Generate a new Ethereum wallet with address, private key, and mnemonic phrase.

Options:
  -h, --help     Show this help message
  -v, --version  Show version number
  -j, --json     Output wallet data as JSON

Examples:
  ${pkg.name}           Generate wallet with formatted output
  ${pkg.name} --json    Generate wallet with JSON output
`;

let values;
try {
  // Parse before generating anything: a typo must never print secrets.
  ({ values } = parseArgs({
    args: process.argv.slice(2),
    strict: true,
    allowPositionals: false,
    options: {
      help: { type: "boolean", short: "h" },
      version: { type: "boolean", short: "v" },
      json: { type: "boolean", short: "j" },
    },
  }));
} catch (error) {
  console.error(`${pkg.name}: ${error.message}`);
  console.error(usage);
  process.exit(2);
}

if (values.help) {
  console.log(usage);
} else if (values.version) {
  console.log(`${pkg.name} v${pkg.version}`);
} else {
  const walletInfo = generateWallet();

  if (values.json) {
    console.log(JSON.stringify(walletInfo, null, 2));
  } else {
    displayWallet(walletInfo);
  }
}
