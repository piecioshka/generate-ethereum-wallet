import {
  generateMnemonic,
  mnemonicToSeedSync,
  validateMnemonic,
} from "@scure/bip39";
import { wordlist } from "@scure/bip39/wordlists/english.js";
import { HDKey } from "@scure/bip32";
import { secp256k1 } from "@noble/curves/secp256k1.js";
import { keccak_256 } from "@noble/hashes/sha3.js";
import { bytesToHex } from "@noble/hashes/utils.js";

// First account of BIP-44 coin type 60, the default path used by ethers and
// most Ethereum wallets.
const DERIVATION_PATH = "m/44'/60'/0'/0/0";

// EIP-55: uppercase a hex letter when the matching nibble of
// keccak256(lowercase hex address) is 8 or higher.
function toChecksumAddress(lowercaseHex) {
  const hash = bytesToHex(keccak_256(new TextEncoder().encode(lowercaseHex)));
  let checksummed = "0x";
  for (let i = 0; i < lowercaseHex.length; i++) {
    const char = lowercaseHex[i];
    checksummed += parseInt(hash[i], 16) >= 8 ? char.toUpperCase() : char;
  }
  return checksummed;
}

export function walletFromMnemonic(mnemonic) {
  if (!validateMnemonic(mnemonic, wordlist)) {
    throw new Error("Invalid BIP-39 mnemonic phrase");
  }

  const seed = mnemonicToSeedSync(mnemonic);
  const { privateKey } = HDKey.fromMasterSeed(seed).derive(DERIVATION_PATH);
  // Uncompressed public key (65 bytes) without the 0x04 prefix.
  const publicKey = secp256k1.getPublicKey(privateKey, false).subarray(1);
  const address = bytesToHex(keccak_256(publicKey).subarray(-20));

  return {
    address: toChecksumAddress(address),
    privateKey: `0x${bytesToHex(privateKey)}`,
    mnemonic,
  };
}

export function generateWallet() {
  // 256-bit entropy from crypto.getRandomValues() = 24-word mnemonic
  return walletFromMnemonic(generateMnemonic(wordlist, 256));
}

export function displayWallet(walletInfo) {
  console.log("\n==============================================");
  console.log("  Ethereum Wallet Generated Successfully!");
  console.log("==============================================\n");
  console.log("Address:");
  console.log(`  ${walletInfo.address}\n`);
  console.log("Private Key:");
  console.log(`  ${walletInfo.privateKey}\n`);
  console.log("Mnemonic Phrase (24 words):");
  console.log(`  ${walletInfo.mnemonic}\n`);
  console.log("==============================================");
  console.log("IMPORTANT: Keep your private key and mnemonic");
  console.log("phrase secure. Never share them with anyone!");
  console.log("==============================================\n");
}
