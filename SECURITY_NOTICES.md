# Security notices

<a id="roles-2-1-0"></a>

## Roles 2.1.0

The Roles 2.1.0 mastercopy (`0x9646fDAD06d3e24444381f44362a3B0eB343D337`) has an ERC-1271 authorization bypass that lets an attacker act as a role member that is a Safe, without any owner signature. It is fixed in Roles 2.1.1 (`0xF2964CE6161ce0e75964Fe7927cE114cb0B283D5`). Mods deployed from 2.1.0 should migrate. See the [post-mortem](https://engineering.gnosisguild.org/posts/zodiac-post-mortem) for details and mitigation steps.

<a id="morpho-bundler3-unwrapper"></a>

## MorphoBundler3Unwrapper

The experimental MorphoBundler3Unwrapper (`0x7533922A155DC6b4Cc0ae4E74D70a73bc86dD3E8`) does not expose calls that Morpho Bundler3 executes through callbacks, so Roles never checks them. Registering it can let role members execute unscoped calls on behalf of the Safe. It is deprecated and will not be fixed. Do not register it, and if you have, remove it with `setTransactionUnwrapper`. Reported by [tcp-raw](https://github.com/tcp-raw).
