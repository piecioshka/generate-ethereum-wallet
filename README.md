# 💎 generate-ethereum-wallet

![cli-available](https://badgen.net/static/cli/available/?icon=terminal)
[![node version](https://img.shields.io/node/v/generate-ethereum-wallet.svg)](https://www.npmjs.com/package/generate-ethereum-wallet)
[![npm version](https://badge.fury.io/js/generate-ethereum-wallet.svg)](https://badge.fury.io/js/generate-ethereum-wallet)
[![downloads count](https://img.shields.io/npm/dt/generate-ethereum-wallet.svg)](https://www.npmjs.com/package/generate-ethereum-wallet)
[![size](https://packagephobia.com/badge?p=generate-ethereum-wallet)](https://packagephobia.com/result?p=generate-ethereum-wallet)
[![license](https://img.shields.io/npm/l/generate-ethereum-wallet.svg)](https://piecioshka.mit-license.org)
[![github-ci](https://github.com/piecioshka/generate-ethereum-wallet/actions/workflows/ci.yml/badge.svg)](https://github.com/piecioshka/generate-ethereum-wallet/actions/workflows/ci.yml)

A simple Node.js tool to generate Ethereum blockchain wallets with address, private key, and mnemonic phrase.

![generate-ethereum-wallet - generated wallet](docs/screenshots/wallet.png)

## ✨ Features

- 🔐 Generate secure Ethereum wallets
- 🔑 Provides wallet address, private key, and 24-word mnemonic phrase
- 📦 Built on the audited [@scure](https://paulmillr.com/noble/) and [@noble](https://paulmillr.com/noble/) libraries _(no network code)_
- 💻 CLI support with multiple output formats

## 📥 Installation

Requires Node.js 20.19 or newer.

```bash
npm install -g generate-ethereum-wallet
```

## 🚀 Usage

```bash
# Generate a new wallet
generate-ethereum-wallet

# Or use the short alias
eth-wallet

# Output as JSON (useful for scripting)
eth-wallet --json

# Show help
eth-wallet --help

# Show version
eth-wallet --version
```

### ⚙️ CLI Options

| Option      | Alias | Description                |
| ----------- | ----- | -------------------------- |
| `--help`    | `-h`  | Show help message          |
| `--version` | `-v`  | Show version number        |
| `--json`    | `-j`  | Output wallet data as JSON |

### 📚 Programmatic Usage

```javascript
import {
  generateWallet,
  walletFromMnemonic,
  displayWallet,
} from "generate-ethereum-wallet";

const wallet = generateWallet();
console.log(wallet.address);
console.log(wallet.privateKey);
console.log(wallet.mnemonic);

// Restore the same wallet from its mnemonic phrase
walletFromMnemonic(wallet.mnemonic);

// Or display formatted output
displayWallet(wallet);
```

The package is ESM, but `require("generate-ethereum-wallet")` also works on Node.js 20.19+ (`require(esm)`).

The tool will output:

- 📍 **Address**: Your Ethereum wallet address (public)
- 🔑 **Private Key**: Your wallet's private key (keep secret!)
- 📝 **Mnemonic Phrase**: 24-word recovery phrase (keep secret!)

## ⚠️ Security Warning

- 🚫 **Never share your private key or mnemonic phrase** with anyone
- 🔒 Store them securely offline
- 💸 Anyone with access to your private key or mnemonic can access your funds
- 🎓 This tool is for educational purposes or creating new wallets
- ✅ Always verify you're using trusted code when dealing with real cryptocurrency

## 📋 Example Output

```
==============================================
  Ethereum Wallet Generated Successfully!
==============================================

Address:
  0x1234567890123456789012345678901234567890

Private Key:
  0xabcdef...

Mnemonic Phrase (24 words):
  word1 word2 word3 word4 word5 word6 word7 word8 word9 word10 word11 word12
  word13 word14 word15 word16 word17 word18 word19 word20 word21 word22 word23 word24

==============================================
IMPORTANT: Keep your private key and mnemonic
phrase secure. Never share them with anyone!
==============================================
```

## 🔧 How It Works

1. 🎲 Generate 256-bit cryptographically secure entropy (`crypto.getRandomValues()`)
2. 📝 Create a BIP-39 24-word mnemonic phrase from the entropy ([@scure/bip39](https://github.com/paulmillr/scure-bip39))
3. 🔐 Derive the private key at path `m/44'/60'/0'/0/0` ([@scure/bip32](https://github.com/paulmillr/scure-bip32)), the default path of ethers, MetaMask and most Ethereum wallets
4. 📍 Compute the address from the secp256k1 public key with keccak256 and the EIP-55 checksum ([@noble/curves](https://github.com/paulmillr/noble-curves), [@noble/hashes](https://github.com/paulmillr/noble-hashes))

The results are tested against ethers.js on known and random mnemonics.

## 🤝 Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).

## 📄 License

[The MIT License](https://piecioshka.mit-license.org) @ 2026
