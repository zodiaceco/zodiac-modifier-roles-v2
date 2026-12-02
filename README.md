> [!IMPORTANT]
> **This repository hosts Roles v2, the version in production today, and its tooling**: the contracts at `0xF2964CE6161ce0e75964Fe7927cE114cb0B283D5` and the `zodiac-roles-sdk` 4.x releases on npm.
>
> **The latest version, Roles v3, is developed at [zodiaceco/zodiac-modifier-roles](https://github.com/zodiaceco/zodiac-modifier-roles).** It is not yet released for production.

---

# Zodiac Roles Modifier v2

[![Build Status](https://github.com/zodiaceco/zodiac-modifier-roles-v2/actions/workflows/ci.yml/badge.svg)](https://github.com/zodiaceco/zodiac-modifier-roles-v2/actions/workflows/ci.yml)
[![Coverage Status](https://coveralls.io/repos/github/zodiaceco/zodiac-modifier-roles-v2/badge.svg?branch=main)](https://coveralls.io/github/zodiaceco/zodiac-modifier-roles-v2?branch=main)
[![Contributor Covenant](https://img.shields.io/badge/Contributor%20Covenant-2.1-4baaaa.svg)](https://github.com/gnosisguild/CODE_OF_CONDUCT)

The Roles Modifier belongs to the [Zodiac](https://github.com/gnosisguild/zodiac) collection of tools, which can be accessed through the Zodiac App available on [Safe](https://safe.global/).

If you have any questions about Zodiac, join the [Gnosis Guild Discord](http://discord.gnosisguild.org). Follow [@GnosisGuild](https://twitter.com/gnosisguild) on Twitter for updates.

### About the Roles Modifier

This modifier allows avatars to enforce granular, role-based, permissions for attached modules.

Modules that have been granted a role are able to unilaterally make calls to any approved addresses, approved functions, and using approved parameters.

The interface mirrors the relevant parts of the Safe's interface, so this contract can be placed between Safe modules and the Safe itself to enforce role-based permissions.

The contracts have been developed with [Solidity 0.8.21](https://github.com/ethereum/solidity/releases/tag/v0.8.21) targeting evm version shanghai.

### Features

- Create multiple roles
- Assign roles to addresses
- Allow roles access to call, delegate call, and/or send to address
- Scope which functions a role can call on given address
- Define conditions on function parameters

### Flow

- Define a role by setting targets, functions, and parameters that it can call
- Assign the role to an address with `assignRoles()`
- Address can now trigger the safe to call those targets, functions, and parameters via `execTransactionWithRole()`

### Deployments

#### Chains

- [Mainnet](https://etherscan.io/address/0xF2964CE6161ce0e75964Fe7927cE114cb0B283D5#code)
- [Optimism](https://optimistic.etherscan.io/address/0xF2964CE6161ce0e75964Fe7927cE114cb0B283D5#code)
- [Gnosis](https://gnosisscan.io/address/0xF2964CE6161ce0e75964Fe7927cE114cb0B283D5#code)
- [Polygon](https://www.polygonscan.com/address/0xF2964CE6161ce0e75964Fe7927cE114cb0B283D5#code)
- [Polygon zkEVM](https://zkevm.polygonscan.com/address/0xF2964CE6161ce0e75964Fe7927cE114cb0B283D5#code)
- [Arbitrum One](https://arbiscan.io/address/0xF2964CE6161ce0e75964Fe7927cE114cb0B283D5#code)
- [Avalanche C-Chain](https://snowtrace.io/address/0xF2964CE6161ce0e75964Fe7927cE114cb0B283D5/contract/43114/code)
- [BSC](https://bscscan.com/address/0xF2964CE6161ce0e75964Fe7927cE114cb0B283D5#code)
- [Base](https://basescan.org/address/0xF2964CE6161ce0e75964Fe7927cE114cb0B283D5#code)
- [Celo](https://celoscan.io/address/0xF2964CE6161ce0e75964Fe7927cE114cb0B283D5#code)
- [Sonic](https://sonicscan.org/address/0xF2964CE6161ce0e75964Fe7927cE114cb0B283D5#code)
- [Katana](https://katanascan.com/address/0xF2964CE6161ce0e75964Fe7927cE114cb0B283D5#code)
- [Berachain](https://berascan.com/address/0xF2964CE6161ce0e75964Fe7927cE114cb0B283D5#code)
- [HyperEVM](https://www.hyperscan.com/address/0xF2964CE6161ce0e75964Fe7927cE114cb0B283D5#code)
- [World Chain](https://worldscan.org/address/0xF2964CE6161ce0e75964Fe7927cE114cb0B283D5#code)
- [MegaETH](https://mega.etherscan.io/address/0xF2964CE6161ce0e75964Fe7927cE114cb0B283D5#code)
- [Base Sepolia](https://sepolia.basescan.org/address/0xF2964CE6161ce0e75964Fe7927cE114cb0B283D5#code)
- [Sepolia](https://sepolia.etherscan.io/address/0xF2964CE6161ce0e75964Fe7927cE114cb0B283D5#code)

#### Contracts

| Contract              | Description                                                                     | Address                                      |
| --------------------- | ------------------------------------------------------------------------------- | -------------------------------------------- |
| Roles                 | Main roles modifier contract                                                    | `0xF2964CE6161ce0e75964Fe7927cE114cb0B283D5` |
| Integrity             | Library contract for condition integrity checks                                 | `0x6a6Af4b16458Bc39817e4019fB02BD3b26d41049` |
| Packer                | Library contract for optimized condition storage                                | `0x869718c939652084bc491fbc5ce0d3c1d5b309f0` |
| MultiSendUnwrapper    | Transaction unwrapper for Safe's MultiSend                                      | `0xB4Cd4bb764C089f20DA18700CE8bc5e49F369efD` |
| AvatarIsOwnerOfERC721 | Custom condition useful for permissioned interaction with Uniswap NFT positions | `0x91B1bd7BCC5E623d5CE76b0152253499a9C819d1` |

#### Deprecated contracts

The following contracts are deprecated and no longer safe to use. Do not deploy Roles mods from them or register them as transaction unwrappers. If you already use one, follow the steps in its security notice.

| Contract                | Version | Address                                      | Security notice                                                     |
| ----------------------- | ------- | -------------------------------------------- | ------------------------------------------------------------------- |
| Roles                   | 2.1.0   | `0x9646fDAD06d3e24444381f44362a3B0eB343D337` | [ERC-1271 authorization bypass](SECURITY_NOTICES.md#roles-2-1-0)    |
| MorphoBundler3Unwrapper | 2.1.0   | `0x7533922A155DC6b4Cc0ae4E74D70a73bc86dD3E8` | [Nested call bypass](SECURITY_NOTICES.md#morpho-bundler3-unwrapper) |

### Development environment setup

1. For each package where a `.env.sample` file is present, copy the content of the file into a `.env` file at the same location and populate it with your keys, etc.
2. From the repo root run `yarn`
3. From the repo root run `yarn build`

After that, you can start working on the different packages.

### Packages

This monorepo uses [yarn workspaces](https://yarnpkg.com/features/workspaces) and is comprised of:

- **evm**: Roles mod smart contracts
- **sdk**: a TypeScript SDK for managing roles: `zodiac-roles-sdk`
- **app**: a webapp for viewing roles: https://roles.gnosisguild.org
- **docs**: the documentation page: https://docs.roles.gnosisguild.org

### Audits

Audits have been performed by the [G0 group](https://github.com/g0-group) and [Omniscia](https://omniscia.io).

All identified issues have been resolved as of commit [a19c0ebda97f7d645335f2c386818546641f832b](https://github.com/gnosisguild/zodiac-modifier-roles/tree/a19c0ebda97f7d645335f2c386818546641f832b/packages/evm/contracts)

All audit reports are available at [packages/evm/docs](packages/evm/docs).

### Security and Liability

All contracts are WITHOUT ANY WARRANTY; without even the implied warranty of MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.

### License

Created under the [LGPL-3.0+ license](LICENSE).
