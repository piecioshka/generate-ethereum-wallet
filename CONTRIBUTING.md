# Contributing to generate-ethereum-wallet

How to work on the code. For what the tool does and how to use it, see the [README](README.md).

## Getting started

Prerequisites: Node.js from `.nvmrc` (`lts/krypton`, Node 24). The package itself declares `node >= 20.19` in `engines`, and CI tests on Node 20, 22 and 24.

```bash
git clone https://github.com/piecioshka/generate-ethereum-wallet
cd generate-ethereum-wallet
nvm use
npm install
```

`npm install` also sets up the husky pre-commit hook.

## Scripts

| Command                | What it does                       |
| ---------------------- | ---------------------------------- |
| `npm start`            | runs the CLI (`node bin/cli.js`)   |
| `npm test`             | unit and CLI tests (`node --test`) |
| `npm run lint`         | ESLint                             |
| `npm run format`       | Prettier, writes changes           |
| `npm run format:check` | Prettier, check only               |

The pre-commit hook runs `lint-staged`: Prettier and `eslint --fix` on staged `*.js`/`*.mjs` files, Prettier on `*.json`, `*.md`, `*.yml` and `*.ts`.

## Project structure

| Path               | Contents                                                                        |
| ------------------ | ------------------------------------------------------------------------------- |
| `index.js`         | library entry: `generateWallet()`, `walletFromMnemonic()` and `displayWallet()` |
| `bin/cli.js`       | CLI behind `generate-ethereum-wallet` and `eth-wallet`                          |
| `types/index.d.ts` | TypeScript declarations                                                         |
| `test/`            | `node:test` suites                                                              |
| `eslint.config.js` | ESLint flat config                                                              |

Runtime dependencies are the audited [@scure/bip39](https://github.com/paulmillr/scure-bip39), [@scure/bip32](https://github.com/paulmillr/scure-bip32), [@noble/curves](https://github.com/paulmillr/noble-curves) and [@noble/hashes](https://github.com/paulmillr/noble-hashes). [ethers](https://docs.ethers.org/) is a dev dependency only, used in tests as the reference implementation (it pulls in `ws`, which is why it is not a runtime dependency). The package is published to npm; `files` in `package.json` limits it to `index.js`, `bin/`, `types/`, `LICENSE` and `README.md`.

## CI

`.github/workflows/ci.yml` runs on pushes and pull requests to `main`:

- `quality` - `npm run format:check` and `npm run lint` on Node 24
- `testing` - `npm test` on Node 20, 22 and 24

## Conventions

- Commit messages follow Conventional Commits (`feat:`, `fix:`, `chore:`, `ci:`, `docs:`, `refactor:`).
- Run `npm run format:check`, `npm run lint` and `npm test` before committing.
