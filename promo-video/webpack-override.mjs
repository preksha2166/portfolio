// Lets the video import the portfolio's own content and lib files,
// which use the site's "@/..." path alias.
// Resolved from the working directory (npm scripts always run from promo-video/):
// the Remotion CLI compiles its config to CommonJS, where import.meta.url is empty.
import path from "node:path";

const siteRoot = path.resolve(process.cwd(), "..");

export const webpackOverride = (config) => ({
  ...config,
  resolve: { ...config.resolve, alias: { ...(config.resolve?.alias ?? {}), "@": siteRoot } },
});
