/**
 * expo-config-plugin-typescript
 * Type definitions
 */

export interface TypescriptPluginOptions {
  /** Enable strict TypeScript mode. Default: false */
  strict?: boolean;
  /** Base URL for module resolution. Default: "." */
  baseUrl?: string;
  /** Path aliases mapping (tsconfig `paths`). Default: {} */
  paths?: Record<string, string[]>;
  /** TypeScript compilation target. Default: "ES2020" */
  target?: string;
  /** Module resolution strategy. Default: "bundler" */
  moduleResolution?: "bundler" | "node" | "node16" | "nodenext";
}

export interface MetroConfigOptions {
  /** Additional node module aliases beyond tsconfig paths */
  extraNodeModules?: Record<string, string>;
  /** Additional folders for Metro file watching */
  watchFolders?: string[];
}

export interface TsConfigOptions {
  /** Enable strict mode. Default: true */
  strict?: boolean;
  /** Base URL. Default: "." */
  baseUrl?: string;
  /** Path aliases. Default: {} */
  paths?: Record<string, string[]>;
  /** Compilation target. Default: "ES2020" */
  target?: string;
  /** TypeScript lib entries. Default: ["ES2020", "DOM"] */
  lib?: string[];
  /** Included file globs */
  include?: string[];
  /** Excluded file globs */
  exclude?: string[];
}

export interface EnvironmentReport {
  /** Current JS runtime, e.g. "bun@1.1.0" or "node@v22.0.0" */
  runtime: string;
  /** Detected package manager: "bun" | "pnpm" | "yarn" | "npm" */
  packageManager: "bun" | "pnpm" | "yarn" | "npm";
  /** Installed TypeScript version or "not installed" */
  typescript: string;
  /** Platform/arch string, e.g. "linux/x64" */
  platform: string;
  /** Whether the environment is fully compatible */
  compatible: boolean;
  /** Non-fatal warnings */
  warnings: string[];
}

/**
 * Expo Config Plugin that configures TypeScript settings.
 *
 * @example
 * // app.config.ts
 * import { withTypescript } from "expo-config-plugin-typescript";
 * export default withTypescript({ name: "MyApp", slug: "my-app" }, { strict: true });
 */
export declare function withTypescript(config: object, options?: TypescriptPluginOptions): object;

/**
 * Returns Metro bundler configuration for TypeScript path alias support.
 *
 * @example
 * // metro.config.js
 * const { mergeConfig } = require("@expo/metro-config");
 * const { getMetroConfig } = require("expo-config-plugin-typescript");
 * module.exports = mergeConfig(getDefaultConfig(__dirname), getMetroConfig(__dirname));
 */
export declare function getMetroConfig(projectRoot?: string, options?: MetroConfigOptions): object;

/**
 * Generates a tsconfig.json base configuration optimized for Expo + Bun.
 *
 * @example
 * import { getTsConfig } from "expo-config-plugin-typescript";
 * // bun generate-tsconfig.ts
 * Bun.write("tsconfig.json", JSON.stringify(getTsConfig({ strict: true }), null, 2));
 */
export declare function getTsConfig(options?: TsConfigOptions): object;

/**
 * Validates TypeScript toolchain compatibility for the current project.
 * Returns a structured report; never throws.
 */
export declare function checkEnvironment(options?: { projectRoot?: string }): EnvironmentReport;

/**
 * Detects the active package manager based on lockfile presence.
 */
export declare function detectPackageManager(projectRoot?: string): "bun" | "pnpm" | "yarn" | "npm";

export default withTypescript;
