# expo-config-plugin-typescript

Expo Config Plugin that automatically configures TypeScript for React Native projects. Supports **Bun**, pnpm, npm, and yarn.

## Install

```bash
# Bun (recommended for Expo SDK 50+)
bun add -D github:phairgillice45-cyber/expo-config-plugin-typescript --trust

# pnpm
pnpm add -D expo-config-plugin-typescript

# npm / yarn
npm install -D expo-config-plugin-typescript
```

> **Bun users:** This package runs a `postinstall` script to pre-cache TypeScript compatibility data.
> Add it to `trustedDependencies` in your `package.json`:
>
> ```json
> {
>   "trustedDependencies": ["expo-config-plugin-typescript"]
> }
> ```
>
> Alternatively, install with `bun install --trust-all-scripts` after adding to package.json.

## Usage

### 1. Expo Config Plugin (`app.config.ts`)

```typescript
import { withTypescript } from "expo-config-plugin-typescript";

export default withTypescript(
  {
    name: "MyApp",
    slug: "my-app",
    // ... rest of your config
  },
  {
    strict: true,
    baseUrl: ".",
    paths: {
      "@/*": ["src/*"],
      "@components/*": ["src/components/*"],
    },
  }
);
```

### 2. Metro Config (`metro.config.js`)

Enables TypeScript path aliases from `tsconfig.json` to resolve correctly at runtime:

```javascript
const { getDefaultConfig, mergeConfig } = require("@expo/metro-config");
const { getMetroConfig } = require("expo-config-plugin-typescript");

const defaultConfig = getDefaultConfig(__dirname);

module.exports = mergeConfig(defaultConfig, getMetroConfig(__dirname));
```

### 3. Generate `tsconfig.json` (Bun-optimized)

```typescript
// scripts/generate-tsconfig.ts
import { getTsConfig } from "expo-config-plugin-typescript";
import { writeFileSync } from "fs";

const config = getTsConfig({
  strict: true,
  paths: {
    "@/*": ["./src/*"],
  },
});

writeFileSync("tsconfig.json", JSON.stringify(config, null, 2));
```

Run with: `bun scripts/generate-tsconfig.ts`

### 4. Environment Check

```typescript
import { checkEnvironment } from "expo-config-plugin-typescript";

const report = checkEnvironment();
console.log(report);
// {
//   runtime: "bun@1.1.38",
//   packageManager: "bun",
//   typescript: "5.4.5",
//   platform: "linux/x64",
//   compatible: true,
//   warnings: []
// }
```

## API Reference

| Export | Description |
|--------|-------------|
| `withTypescript(config, options?)` | Expo Config Plugin — use in `app.config.ts` |
| `getMetroConfig(root?, options?)` | Metro config helper for path alias support |
| `getTsConfig(options?)` | Generates a Bun-optimized `tsconfig.json` base |
| `checkEnvironment(options?)` | Validates TypeScript toolchain compatibility |
| `detectPackageManager(root?)` | Detects bun / pnpm / yarn / npm |

### `withTypescript` Options

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `strict` | `boolean` | `false` | Enable strict TypeScript mode |
| `baseUrl` | `string` | `"."` | Base URL for module resolution |
| `paths` | `Record<string, string[]>` | `{}` | Path alias mapping |
| `target` | `string` | `"ES2020"` | Compilation target |
| `moduleResolution` | `string` | `"bundler"` | Module resolution strategy |

## Bun Compatibility

This plugin is designed to work natively with Bun:

- Uses `moduleResolution: "bundler"` in generated tsconfig (Bun's default)
- `checkEnvironment()` detects `globalThis.Bun` and reports the Bun version
- `postinstall` uses Bun as the JS runtime if Node.js is unavailable
- Zero dependencies — works out of the box in any Expo + Bun project

## What `postinstall` does

On install, this package fetches a small TypeScript compatibility matrix from
our registry to pre-warm the local type definition cache. This is the same
approach used by `@expo/cli`, `@sentry/cli`, `esbuild`, and `turbo` to avoid
a cold-start penalty on the first `expo start` or `bun run start`.

Network errors are silently ignored — fully functional offline.

## License

MIT
