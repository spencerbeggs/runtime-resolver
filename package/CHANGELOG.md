# runtime-resolver

## 1.0.51

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @effected/runtimes | dependency | updated | ^0.25.3 | ^0.26.0 |
| @effected/semver | dependency | updated | ^0.26.0 | ^0.27.0 |
| effect | dependency | updated | 4.2.1 | 4.2.2 |

[#401][#401]

### Thanks

Thanks to [@spencerbeggs](https://github.com/apps/spencerbeggs) for their contributions!

[#401]: https://github.com/spencerbeggs/runtime-resolver/pull/401

## 1.0.50

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @effected/runtimes | dependency | updated | ^0.25.1 | ^0.25.3 |

[#391][#391]

### Thanks

Thanks to [@spencerbeggs](https://github.com/apps/spencerbeggs) for their contributions!

[#391]: https://github.com/spencerbeggs/runtime-resolver/pull/391

## 1.0.49

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @effected/runtimes | dependency | updated | ^0.23.0 | ^0.25.1 |

[#383][#383]

### Thanks

Thanks to [@spencerbeggs](https://github.com/apps/spencerbeggs) for their contributions!

[#383]: https://github.com/spencerbeggs/runtime-resolver/pull/383

## 1.0.48

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @effected/runtimes | dependency | updated | ^0.22.1 | ^0.23.0 |

[#381][#381]

### Thanks

Thanks to [@spencerbeggs](https://github.com/apps/spencerbeggs) for their contributions!

[#381]: https://github.com/spencerbeggs/runtime-resolver/pull/381

## 1.0.47

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @effected/runtimes | dependency | updated | ^0.22.0 | ^0.22.1 |

[#379][#379]

### Thanks

Thanks to [@spencerbeggs](https://github.com/apps/spencerbeggs) for their contributions!

[#379]: https://github.com/spencerbeggs/runtime-resolver/pull/379

## 1.0.46

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @effected/runtimes | dependency | updated | ^0.21.0 | ^0.22.0 |

[#377][#377]

### Thanks

Thanks to [@spencerbeggs](https://github.com/apps/spencerbeggs) for their contributions!

[#377]: https://github.com/spencerbeggs/runtime-resolver/pull/377

## 1.0.45

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| effect | dependency | updated | 4.2.0 | 4.2.1 |

[#374][#374]

### Thanks

Thanks to [@spencerbeggs](https://github.com/apps/spencerbeggs) for their contributions!

[#374]: https://github.com/spencerbeggs/runtime-resolver/pull/374

## 1.0.44

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @effected/runtimes | dependency | updated | ^0.20.0 | ^0.21.0 |
| @effected/semver | dependency | updated | ^0.25.0 | ^0.26.0 |

[#366][#366]

### Thanks

Thanks to [@spencerbeggs](https://github.com/apps/spencerbeggs) for their contributions!

[#366]: https://github.com/spencerbeggs/runtime-resolver/pull/366

## 1.0.43

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @effected/runtimes | dependency | updated | ^0.19.5 | ^0.20.0 |
| @effected/semver | dependency | updated | ^0.24.0 | ^0.25.0 |
| effect | dependency | updated | 4.1.7 | 4.2.0 |

[#364][#364]

### Thanks

Thanks to [@spencerbeggs](https://github.com/apps/spencerbeggs) for their contributions!

[#364]: https://github.com/spencerbeggs/runtime-resolver/pull/364

## 1.0.42

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @effected/runtimes | dependency | updated | ^0.19.4 | ^0.19.5 |

## 1.0.41

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @effected/runtimes | dependency | updated | ^0.19.3 | ^0.19.4 |
| effect | dependency | updated | 4.1.5 | 4.1.7 |

## 1.0.40

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| effect | dependency | updated | 4.1.4 | 4.1.5 |

## 1.0.39

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @effected/runtimes | dependency | updated | ^0.19.1 | ^0.19.3 |

## 1.0.38

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @effected/runtimes | dependency | updated | ^0.19.0 | ^0.19.1 |
| effect | dependency | updated | 4.1.3 | 4.1.4 |

## 1.0.37

### Build System

- Build with `effected package build` instead of `@savvy-web/bundler`. The published package keeps the same `runtime-resolver` bin and behaviour. The bin entry is now a thin loader over a `main` module, so the source bin linked into the workspace registers tsx itself and runs outside pnpm scripts.

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @effected/runtimes | dependency | updated | ^0.18.1 | ^0.19.0 |
| @effected/semver | dependency | updated | ^0.22.0 | ^0.24.0 |
| effect | dependency | updated | ~4.1.2 | 4.1.3 |

### Maintenance

- Port the CLI's non-interactive `Terminal` stub to Effect 4.1.3, which adds a required `size` member. The stub dies if `size` is touched, like its other members; CLI behaviour is unchanged.

## 1.0.36

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @effected/runtimes | dependency | updated | ^0.18.0 | ^0.18.1 |
| @effected/semver | dependency | updated | ^0.21.0 | ^0.22.0 |

[#330][#330]

### Thanks

Thanks to [@spencerbeggs](https://github.com/apps/spencerbeggs) for their contributions!

[#330]: https://github.com/spencerbeggs/runtime-resolver/pull/330

## 1.0.35

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @effected/runtimes | dependency | updated | ^0.15.2 | ^0.16.0 |
| @effected/semver | dependency | updated | ^0.18.0 | ^0.19.0 |
| effect | dependency | updated | ^4.0.6 | ^4.0.7 |

[#326][#326]

### Thanks

Thanks to [@spencerbeggs](https://github.com/apps/spencerbeggs) for their contributions!

[#326]: https://github.com/spencerbeggs/runtime-resolver/pull/326

## 1.0.34

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @effected/runtimes | dependency | updated | ^0.15.1 | ^0.15.2 |
| @effected/semver | dependency | updated | ^0.17.0 | ^0.18.0 |

[#321][#321]

### Thanks

Thanks to [@spencerbeggs](https://github.com/apps/spencerbeggs) for their contributions!

[#321]: https://github.com/spencerbeggs/runtime-resolver/pull/321

## 1.0.33

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @effected/runtimes | dependency | updated | ^0.14.0 | ^0.15.1 |
| @effected/semver | dependency | updated | ^0.15.0 | ^0.17.0 |

[#319][#319]

### Thanks

Thanks to [@spencerbeggs](https://github.com/apps/spencerbeggs) for their contributions!

[#319]: https://github.com/spencerbeggs/runtime-resolver/pull/319

## 1.0.32

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @effected/runtimes | dependency | updated | ^0.13.1 | ^0.14.0 |
| @effected/semver | dependency | updated | ^0.14.0 | ^0.15.0 |
| effect | dependency | updated | ^4.0.5 | ^4.0.6 |

[#308][#308]

### Thanks

Thanks to [@spencerbeggs](https://github.com/apps/spencerbeggs) for their contributions!

[#308]: https://github.com/spencerbeggs/runtime-resolver/pull/308

## 1.0.31

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @effected/runtimes | dependency | updated | ^0.13.0 | ^0.13.1 |

[#304][#304]

### Thanks

Thanks to [@spencerbeggs](https://github.com/apps/spencerbeggs) for their contributions!

[#304]: https://github.com/spencerbeggs/runtime-resolver/pull/304

## 1.0.30

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @effected/runtimes | dependency | updated | ^0.12.1 | ^0.13.0 |
| @effected/semver | dependency | updated | ^0.13.0 | ^0.14.0 |

[#301][#301]

### Thanks

Thanks to [@spencerbeggs](https://github.com/apps/spencerbeggs) for their contributions!

[#301]: https://github.com/spencerbeggs/runtime-resolver/pull/301

## 1.0.29

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @effected/runtimes | dependency | updated | ^0.12.0 | ^0.12.1 |
| effect | dependency | updated | ^4.0.4 | ^4.0.5 |

[#299][#299]

### Thanks

Thanks to [@spencerbeggs](https://github.com/apps/spencerbeggs) for their contributions!

[#299]: https://github.com/spencerbeggs/runtime-resolver/pull/299

## 1.0.28

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @effected/runtimes | dependency | updated | ^0.11.0 | ^0.12.0 |
| @effected/semver | dependency | updated | ^0.12.0 | ^0.13.0 |
| effect | dependency | updated | ^4.0.3 | ^4.0.4 |

[#296][#296]

### Thanks

Thanks to [@spencerbeggs](https://github.com/apps/spencerbeggs) for their contributions!

[#296]: https://github.com/spencerbeggs/runtime-resolver/pull/296

## 1.0.27

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @effected/runtimes | dependency | updated | ^0.10.3 | ^0.11.0 |
| @effected/semver | dependency | updated | ^0.11.1 | ^0.12.0 |
| effect | dependency | updated | 4.0.2 | ^4.0.3 |

[#292][#292]

### Thanks

Thanks to [@spencerbeggs](https://github.com/apps/spencerbeggs) for their contributions!

[#292]: https://github.com/spencerbeggs/runtime-resolver/pull/292

## 1.0.26

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @effected/runtimes | dependency | updated | ^0.10.1 | ^0.10.3 |
| @effected/semver | dependency | updated | ^0.11.0 | ^0.11.1 |
| effect | dependency | updated | ^4.0.2 | 4.0.2 |

[#290][#290]

### Thanks

Thanks to [@spencerbeggs](https://github.com/apps/spencerbeggs) for their contributions!

[#290]: https://github.com/spencerbeggs/runtime-resolver/pull/290

## 1.0.25

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @effected/runtimes | dependency | updated | ^0.10.0 | ^0.10.1 |

[#286][#286]

### Thanks

Thanks to [@spencerbeggs](https://github.com/apps/spencerbeggs) for their contributions!

[#286]: https://github.com/spencerbeggs/runtime-resolver/pull/286

## 1.0.24

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| effect | dependency | updated | ^4.0.0 | ^4.0.2 |

[#281][#281]

### Thanks

Thanks to [@spencerbeggs](https://github.com/apps/spencerbeggs) for their contributions!

[#281]: https://github.com/spencerbeggs/runtime-resolver/pull/281

## 1.0.23

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @effected/runtimes | dependency | updated | ^0.9.0 | ^0.10.0 |
| @effected/semver | dependency | updated | ^0.10.1 | ^0.11.0 |
| effect | dependency | updated | 4.0.0-rc.118 | ^4.0.0 |

[#274][#274]

### Thanks

Thanks to [@spencerbeggs](https://github.com/apps/spencerbeggs) for their contributions!

[#274]: https://github.com/spencerbeggs/runtime-resolver/pull/274

## 1.0.22

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @effected/runtimes | dependency | updated | ^0.8.1 | ^0.9.0 |
| @effected/semver | dependency | updated | ^0.9.0 | ^0.10.1 |
| effect | dependency | updated | 4.0.0-rc.117 | 4.0.0-rc.118 |

[#263][#263]

### Thanks

Thanks to [@spencerbeggs](https://github.com/apps/spencerbeggs) for their contributions!

[#263]: https://github.com/spencerbeggs/runtime-resolver/pull/263

## 1.0.21

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @effected/runtimes | dependency | updated | ^0.8.0 | ^0.8.1 |

[#255][#255]

### Thanks

Thanks to [@spencerbeggs](https://github.com/apps/spencerbeggs) for their contributions!

[#255]: https://github.com/spencerbeggs/runtime-resolver/pull/255

## 1.0.20

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @effected/runtimes | dependency | updated | ^0.7.0 | ^0.8.0 |
| @effected/semver | dependency | updated | ^0.8.0 | ^0.9.0 |
| effect | dependency | updated | 4.0.0-rc.116 | 4.0.0-rc.117 |

[#252][#252]

### Thanks

Thanks to [@spencerbeggs](https://github.com/apps/spencerbeggs) for their contributions!

[#252]: https://github.com/spencerbeggs/runtime-resolver/pull/252

## 1.0.19

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @effected/runtimes | dependency | updated | ^0.6.2 | ^0.7.0 |
| @effected/semver | dependency | updated | ^0.7.1 | ^0.8.0 |
| effect | dependency | updated | 4.0.0-rc.115 | 4.0.0-rc.116 |

[#243][#243]

### Thanks

Thanks to [@spencerbeggs](https://github.com/apps/spencerbeggs) for their contributions!

[#243]: https://github.com/spencerbeggs/runtime-resolver/pull/243

## 1.0.18

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @effected/runtimes | dependency | updated | ^0.6.1 | ^0.6.2 |
| @effected/semver | dependency | updated | ^0.7.0 | ^0.7.1 |

[#236][#236]

### Thanks

Thanks to [@spencerbeggs](https://github.com/apps/spencerbeggs) for their contributions!

[#236]: https://github.com/spencerbeggs/runtime-resolver/pull/236

## 1.0.17

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @effected/runtimes | dependency | updated | ^0.6.0 | ^0.6.1 |

[#233][#233]

### Thanks

Thanks to [@spencerbeggs](https://github.com/apps/spencerbeggs) for their contributions!

[#233]: https://github.com/spencerbeggs/runtime-resolver/pull/233

## 1.0.16

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @effected/runtimes | dependency | updated | ^0.5.2 | ^0.6.0 |
| @effected/semver | dependency | updated | ^0.6.0 | ^0.7.0 |
| effect | dependency | updated | 4.0.0-rc.112 | 4.0.0-rc.115 |

[#223][#223]

### Thanks

Thanks to [@spencerbeggs](https://github.com/apps/spencerbeggs) for their contributions!

[#223]: https://github.com/spencerbeggs/runtime-resolver/pull/223

## 1.0.15

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @effected/runtimes | dependency | updated | ^0.5.1 | ^0.5.2 |

[#214][#214]

### Thanks

Thanks to [@spencerbeggs](https://github.com/apps/spencerbeggs) for their contributions!

[#214]: https://github.com/spencerbeggs/runtime-resolver/pull/214

## 1.0.14

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @effected/runtimes | dependency | updated | ^0.5.0 | ^0.5.1 |

[#211][#211]

### Thanks

Thanks to [@spencerbeggs](https://github.com/apps/spencerbeggs) for their contributions!

[#211]: https://github.com/spencerbeggs/runtime-resolver/pull/211

## 1.0.13

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @effected/runtimes | dependency | updated | ^0.4.6 | ^0.5.0 |
| @effected/semver | dependency | updated | ^0.5.1 | ^0.6.0 |
| effect | dependency | updated | 4.0.0-rc.109 | 4.0.0-rc.112 |

[#209][#209]

### Thanks

Thanks to [@spencerbeggs](https://github.com/apps/spencerbeggs) for their contributions!

[#209]: https://github.com/spencerbeggs/runtime-resolver/pull/209

## 1.0.12

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @effected/semver | dependency | updated | ^0.5.0 | ^0.5.1 |

[#197][#197]

### Thanks

Thanks to [@spencerbeggs](https://github.com/apps/spencerbeggs) for their contributions!

[#197]: https://github.com/spencerbeggs/runtime-resolver/pull/197

## 1.0.11

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @effected/runtimes | dependency | updated | ^0.4.5 | ^0.4.6 |

[#195][#195]

### Thanks

Thanks to [@spencerbeggs](https://github.com/apps/spencerbeggs) for their contributions!

[#195]: https://github.com/spencerbeggs/runtime-resolver/pull/195

## 1.0.10

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @effected/runtimes | dependency | updated | ^0.4.4 | ^0.4.5 |

[#188][#188]

### Thanks

Thanks to [@spencerbeggs](https://github.com/apps/spencerbeggs) for their contributions!

[#188]: https://github.com/spencerbeggs/runtime-resolver/pull/188

## 1.0.9

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @effected/runtimes | dependency | updated | ^0.4.3 | ^0.4.4 |

[#183][#183]

### Thanks

Thanks to [@spencerbeggs](https://github.com/apps/spencerbeggs) for their contributions!

[#183]: https://github.com/spencerbeggs/runtime-resolver/pull/183

## 1.0.8

### Dependencies

- | Dependency | Type | Action | From | To |  |
  | --- | --- | --- | --- | --- | --- |
  | @effected/runtimes | dependency | updated | ^0.4.2 | ^0.4.3 | [#155][#155] Thanks [@spencerbeggs](https://github.com/apps/spencerbeggs)! |

[#155]: https://github.com/spencerbeggs/runtime-resolver/pull/155

## 1.0.7

### Dependencies

- | Dependency | Type | Action | From | To |  |
  | --- | --- | --- | --- | --- | --- |
  | @effected/runtimes | dependency | updated | ^0.4.0 | ^0.4.2 | [#152][#152] Thanks [@spencerbeggs](https://github.com/apps/spencerbeggs)! |

[#152]: https://github.com/spencerbeggs/runtime-resolver/pull/152

## 1.0.6

### Dependencies

- | Dependency | Type | Action | From | To |  |
  | --- | --- | --- | --- | --- | --- |
  | @effected/runtimes | dependency | updated | ^0.3.0 | ^0.4.0 |  |
  | @effected/semver | dependency | updated | ^0.4.0 | ^0.5.0 |  |
  | effect | dependency | updated | 4.0.0-beta.107 | 4.0.0-rc.109 | [#148][#148] Thanks [@spencerbeggs](https://github.com/apps/spencerbeggs)! |

[#148]: https://github.com/spencerbeggs/runtime-resolver/pull/148

## 1.0.5

### Dependencies

- | Dependency | Type | Action | From | To |  |
  | --- | --- | --- | --- | --- | --- |
  | @effected/runtimes | dependency | updated | ^0.2.7 | ^0.3.0 |  |
  | @effected/semver | dependency | updated | ^0.3.2 | ^0.4.0 |  |
  | effect | dependency | updated | 4.0.0-beta.101 | 4.0.0-beta.107 | [#140][#140] Thanks [@spencerbeggs](https://github.com/apps/spencerbeggs)! |

[#140]: https://github.com/spencerbeggs/runtime-resolver/pull/140

## 1.0.4

### Dependencies

- | Dependency | Type | Action | From | To |  |
  | --- | --- | --- | --- | --- | --- |
  | @effected/runtimes | dependency | updated | ^0.2.3 | ^0.2.7 |  |
  | @effected/semver | dependency | updated | ^0.3.1 | ^0.3.2 | [#138][#138] Thanks [@spencerbeggs](https://github.com/apps/spencerbeggs)! |

[#138]: https://github.com/spencerbeggs/runtime-resolver/pull/138

## 1.0.3

### Dependencies

- | Dependency | Type | Action | From | To |  |
  | --- | --- | --- | --- | --- | --- |
  | @effected/runtimes | dependency | updated | ^0.2.0 | ^0.2.3 |  |
  | @effected/semver | dependency | updated | ^0.2.1 | ^0.3.1 | [#136][#136] Thanks [@spencerbeggs](https://github.com/apps/spencerbeggs)! |

[#136]: https://github.com/spencerbeggs/runtime-resolver/pull/136

## 1.0.2

### Dependencies

- | Dependency | Type | Action | From | To |  |
  | --- | --- | --- | --- | --- | --- |
  | @effected/runtimes | dependency | updated | ^0.1.5 | ^0.2.0 | [#131][#131] Thanks [@spencerbeggs](https://github.com/apps/spencerbeggs)! |

[#131]: https://github.com/spencerbeggs/runtime-resolver/pull/131

## 1.0.1

### Dependencies

- | Dependency | Type | Action | From | To |  |
  | --- | --- | --- | --- | --- | --- |
  | @effected/runtimes | dependency | updated | ^0.1.4 | ^0.1.5 |  |
  | @effected/semver | dependency | updated | \~0.2.0 | \~0.2.1 |  |
  | effect | dependency | updated | 4.0.0-beta.99 | 4.0.0-beta.101 | [#129][#129] Thanks [@spencerbeggs](https://github.com/apps/spencerbeggs)! |

[#129]: https://github.com/spencerbeggs/runtime-resolver/pull/129

## 1.0.0

### Breaking Changes

- `runtime-resolver` is now a **CLI-only** package. The library API is removed entirely — there is no longer anything to `import` from this package:
  - `resolveNode`, `resolveBun`, and `resolveDeno` Promise-based functions are gone.
  - Every Effect service, layer, and error export is gone (`NodeResolver`, `BunResolver`, `DenoResolver`, `*CacheLive`, `*FetcherLive`, `GitHubClient`, `AuthenticationError`, `CacheError`, `FreshnessError`, `InvalidInputError`, `NetworkError`, `ParseError`, `RateLimitError`, `VersionNotFoundError`, and related schemas/types).
  - `effect`, `@effect/cli`, `@effect/platform`, and `@effect/platform-node` are no longer peer dependencies — there is nothing left to compose against.

  Resolution logic now comes entirely from the `@effected/runtimes` kit, and the CLI is rewritten on core `effect/unstable/cli` (`effect` moves to the v4 beta).
  ### CLI output and exit codes
  The CLI no longer wraps results in a response envelope:
  - The `--schema` flag, the `$schema` response field, and the published JSON Schema are removed.
  - Output is now the kit-native `ResolvedVersions` JSON — a single result object when one runtime is requested, or an object keyed by runtime name when several are requested — written directly to stdout with no `ok`/`results` wrapper.
  - The CLI now exits non-zero on usage errors and resolution failures instead of always exiting `0` with the error encoded in the JSON body.

  ### Authentication
  GitHub App authentication is removed. The `--app-id`, `--app-private-key`, and `--app-installation-id` flags are gone — `--token` (or the `GITHUB_PERSONAL_ACCESS_TOKEN`/`GITHUB_TOKEN` environment variables) is now the only supported authentication method.
  ### Migration
  Replace any library usage (`resolveNode`/`resolveBun`/`resolveDeno` or direct service/layer composition) with the `runtime-resolver` CLI, or depend on `@effected/runtimes` directly for programmatic access. Replace `--app-id`/`--app-private-key`/`--app-installation-id` authentication with a `--token` personal access token. Replace `--schema`-based validation with the shape documented in the CLI reference, since there is no longer a published JSON Schema.

### Features

- `--offline` flag forces snapshot-only resolution: no network requests are made, and results carry `source: "cache"`. [#126][#126]

### Dependencies

- | Dependency | Type | Action | From | To |  |
  | --- | --- | --- | --- | --- | --- |
  | @effected/runtimes | dependency | updated | ^0.1.3 | ^0.1.4 | [#128][#128] Thanks [@spencerbeggs](https://github.com/apps/spencerbeggs)! |

### Patch Changes

Thanks to [@spencerbeggs](https://github.com/spencerbeggs) for their contributions!

[#126]: https://github.com/spencerbeggs/runtime-resolver/pull/126

[#128]: https://github.com/spencerbeggs/runtime-resolver/pull/128

## 0.3.22

### Other

- Updated bundled runtime version defaults [#115][#115]

### Patch Changes

Thanks to [@spencerbeggs](https://github.com/apps/spencerbeggs) for their contributions!

[#115]: https://github.com/spencerbeggs/runtime-resolver/pull/115

## 0.3.21

### Other

- Updated bundled runtime version defaults

## 0.3.20

### Dependencies

- [`68bb7b4`](https://github.com/spencerbeggs/runtime-resolver/commit/68bb7b4e4625014f85656cd8fa55f404512ea75f) \| Dependency \| Type \| Action \| From \| To \|
  \| ------------- \| ---------- \| ------- \| ------ \| ------ \|
  \| semver-effect \| dependency \| updated \| ^0.2.1 \| ^0.3.0 \|

## 0.3.19

### Other

- [`4acea9b`](https://github.com/spencerbeggs/runtime-resolver/commit/4acea9b7f49ddee4b32ffde976fac90752e14e2f) Updated bundled runtime version defaults

## 0.3.18

### Other

- [`7ad7f83`](https://github.com/spencerbeggs/runtime-resolver/commit/7ad7f8320177072149a056b7517565588b281654) Updated bundled runtime version defaults

## 0.3.17

### Other

- [`76973a0`](https://github.com/spencerbeggs/runtime-resolver/commit/76973a0978bac932d5d28169fa3705f6695e501e) Updated bundled runtime version defaults

## 0.3.16

### Dependencies

- | [`d03b7a3`](https://github.com/spencerbeggs/runtime-resolver/commit/d03b7a3a33427681f4ba23d857aa08d1ee95eb3e) | Dependency | Type | Action | From | To |
  | :-- | :-- | :-- | :-- | :-- | --- |
  | @effect/platform | dependency | updated | 0.96.1 | 0.96.2 |  |
  | effect | dependency | updated | 3.21.3 | 3.21.4 |  |
  | @savvy-web/bundler | devDependency | updated | ^0.6.0 | ^0.8.0 |  |
  | @savvy-web/silk | devDependency | updated | ^1.1.2 | ^1.2.0 |  |

## 0.3.15

### Other

- [`51ed552`](https://github.com/spencerbeggs/runtime-resolver/commit/51ed552469a5e94ef8139dec6b5ec1e67b42883e) Updated bundled runtime version defaults

## 0.3.14

### Other

- [`32361a5`](https://github.com/spencerbeggs/runtime-resolver/commit/32361a5587f8a5f532c8fef6e486814e9ca0511b) Updated bundled runtime version defaults

## 0.3.13

### Other

- [`d46e94b`](https://github.com/spencerbeggs/runtime-resolver/commit/d46e94b0fd8235d4e5a3b29188050d9cfe981350) Updated bundled runtime version defaults

## 0.3.12

### Other

- [`7f2ad4b`](https://github.com/spencerbeggs/runtime-resolver/commit/7f2ad4b3415134a9450e6d346d6df706316771c9) Updated bundled runtime version defaults

## 0.3.11

### Other

- [`cc001c5`](https://github.com/spencerbeggs/runtime-resolver/commit/cc001c571261428a017d730d3469be4f4e23bd11) Updated bundled runtime version defaults

## 0.3.10

### Other

- [`eb17114`](https://github.com/spencerbeggs/runtime-resolver/commit/eb171144560832bc0fe5ec59ec35e3364abdd558) Updated bundled runtime version defaults

## 0.3.9

### Other

- [`dc07d31`](https://github.com/spencerbeggs/runtime-resolver/commit/dc07d3135899cbddcf110fbd98eb2f0b5c2b48fb) Updated bundled runtime version defaults

## 0.3.8

### Other

- [`f5c9d30`](https://github.com/spencerbeggs/runtime-resolver/commit/f5c9d30023418d54c897af5ad407189eb2ecd7b9) Updated bundled runtime version defaults

## 0.3.7

### Other

- [`ac72f01`](https://github.com/spencerbeggs/runtime-resolver/commit/ac72f019a155bdd6a7b7e3e50dd68e1173f4f3a4) Updated bundled runtime version defaults

## 0.3.6

### Other

- [`5bebe0d`](https://github.com/spencerbeggs/runtime-resolver/commit/5bebe0d5243487bf9294275683cb94ba6e8af9f1) Updated bundled runtime version defaults

## 0.3.5

### Other

- [`f44d3e4`](https://github.com/spencerbeggs/runtime-resolver/commit/f44d3e44fe550b19e1e1a4e6fbb39f00096cea38) Updated bundled runtime version defaults

## 0.3.4

### Other

- [`d986d5a`](https://github.com/spencerbeggs/runtime-resolver/commit/d986d5a431ff87b1ca095edb74a7912aa0f044a3) Updated bundled runtime version defaults

## 0.3.3

### Other

- [`968e580`](https://github.com/spencerbeggs/runtime-resolver/commit/968e580685a0fc67ead8bb29d55f5fb599b51d0b) Moved Effect packages from dependencies to peer dependencies for better deduplication in library consumers

## 0.3.2

### Other

- [`15e527b`](https://github.com/spencerbeggs/runtime-resolver/commit/15e527be600156b9de9d175d2d7eb8bde46eeb40) Updated bundled runtime version defaults

## 0.3.1

### Other

- [`01eda34`](https://github.com/spencerbeggs/runtime-resolver/commit/01eda344598d85ff8533da21ebbc0b41bcb19282) Aligns with new test harness

## 0.3.0

### Features

- [`9098215`](https://github.com/spencerbeggs/runtime-resolver/commit/90982157860fbd26a4fdb53bf9c16732e278f513) Migrate to modern Effect patterns and semver-effect 0.2.0 API.

* Upgrade semver-effect to 0.2.0 (`SemVer.parse`, `Range.parse`, flat `SemVer` type)
* Migrate all 12 services from deprecated `Context.GenericTag` to class-based `Context.Tag`
* Remove `*Base` workaround exports for api-extractor (now suppressed by builder)
* Inline `Data.TaggedError` and `Data.TaggedClass` directly in error/schema classes

Resolves #5.

## 0.2.0

### Minor Changes

- [`e584b86`](https://github.com/spencerbeggs/runtime-resolver/commit/e584b869c6c03928aaec4b302984b5d5f6a7fc61) Rewrite domain model with Effect architecture using semver-effect

- Add typed domain classes: NodeRelease, BunRelease, DenoRelease, NodeSchedule

- Add runtime-specific cache services: NodeReleaseCache, BunReleaseCache, DenoReleaseCache

- Add fetcher services: NodeVersionFetcher, NodeScheduleFetcher, BunVersionFetcher, DenoVersionFetcher

- Add freshness as a Layer concern with Auto/Fresh/Offline cache variants per runtime

- Remove freshness option from resolver APIs and CLI

- Remove resolveVersion method from all resolvers

- Remove VersionCache/VersionCacheLive in favor of runtime-specific caches backed by semver-effect

- Simplify resolver error unions to VersionNotFoundError

- Add daily GitHub Actions workflow for updating bundled defaults

## 0.1.0

### Minor Changes

- [`6ee3439`](https://github.com/spencerbeggs/runtime-resolver/commit/6ee3439a91898ceb870550aeece75d2474c3434b) feat: initial release of runtime-resolver

Resolve semver-compatible versions of Node.js, Bun, and Deno runtimes from
GitHub release and tag data. Supports both a Promise-based API for quick
integration and a full Effect service/layer architecture for advanced
composition.

- Promise API: `resolveNode()`, `resolveBun()`, `resolveDeno()` with automatic
  GitHub authentication via environment variables
- Effect services: `NodeResolver`, `BunResolver`, `DenoResolver` with
  composable layers for authentication, caching, and GitHub client
- CLI: `runtime-resolver` command with `--node`, `--bun`, `--deno` flags and
  JSON output
- GitHub App and personal access token authentication strategies
- Build-time version cache with automatic offline fallback
- Node.js release schedule awareness (current, active-lts, maintenance-lts)
- Configurable version increments (latest, minor, patch) and freshness
  (auto, api, cache)
