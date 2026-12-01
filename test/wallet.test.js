import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { HDNodeWallet, getAddress } from "ethers";
import { generateWallet, walletFromMnemonic } from "../index.js";

// Public test vectors. Never use these wallets for real funds.
const VECTORS = [
  {
    // Default Hardhat / Anvil development mnemonic, account #0.
    mnemonic: "test test test test test test test test test test test junk",
    address: "0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266",
    privateKey:
      "0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80",
  },
  {
    // BIP-39 vector: 256 bits of 0x00 entropy.
    mnemonic: `${"abandon ".repeat(23)}art`,
    address: "0xF278cF59F82eDcf871d630F28EcC8056f25C1cdb",
    privateKey:
      "0x1053fae1b3ac64f178bcc21026fd06a3f4544ec2f35338b001f02d1d8efa3d5f",
  },
  {
    // BIP-39 vector: 256 bits of 0xff entropy.
    mnemonic: `${"zoo ".repeat(23)}vote`,
    address: "0x1959f5f4979c5Cd87D5CB75c678c770515cb5E0E",
    privateKey:
      "0x105434ca932be16664cb5e44e5b006728577dd757440d068e6d15ef52c15a82f",
  },
];

describe("walletFromMnemonic()", () => {
  for (const vector of VECTORS) {
    it(`derives the known wallet for "${vector.mnemonic.slice(0, 20)}..."`, () => {
      assert.deepEqual(walletFromMnemonic(vector.mnemonic), {
        address: vector.address,
        privateKey: vector.privateKey,
        mnemonic: vector.mnemonic,
      });
    });
  }

  it("rejects a mnemonic with a bad checksum", () => {
    assert.throws(() => walletFromMnemonic("test ".repeat(12).trim()));
  });

  it("rejects words outside the English BIP-39 wordlist", () => {
    assert.throws(() => walletFromMnemonic("foo ".repeat(24).trim()));
  });
});

describe("generateWallet()", () => {
  it("returns a 24-word mnemonic, a 32-byte key and an EIP-55 address", () => {
    const wallet = generateWallet();

    assert.deepEqual(Object.keys(wallet).sort(), [
      "address",
      "mnemonic",
      "privateKey",
    ]);
    assert.equal(wallet.mnemonic.split(" ").length, 24);
    assert.match(wallet.privateKey, /^0x[0-9a-f]{64}$/);
    assert.match(wallet.address, /^0x[0-9a-fA-F]{40}$/);
    assert.equal(wallet.address, getAddress(wallet.address.toLowerCase()));
  });

  it("matches ethers for freshly generated mnemonics", () => {
    for (let i = 0; i < 10; i++) {
      const wallet = generateWallet();
      const reference = HDNodeWallet.fromPhrase(wallet.mnemonic);

      assert.equal(reference.path, "m/44'/60'/0'/0/0");
      assert.equal(wallet.address, reference.address);
      assert.equal(wallet.privateKey, reference.privateKey);
    }
  });

  it("never repeats a mnemonic", () => {
    const phrases = new Set();
    for (let i = 0; i < 50; i++) {
      phrases.add(generateWallet().mnemonic);
    }
    assert.equal(phrases.size, 50);
  });
});
