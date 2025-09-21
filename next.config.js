/**
 * Run `build` or `dev` with `SKIP_ENV_VALIDATION` to skip env validation. This is especially useful
 * for Docker builds.
 */
// import "./src/env.js";

if (!process.env.SKIP_ENV_VALIDATION) {
  import("./src/env.js");
}

/** @type {import("next").NextConfig} */
const config = {};

export default config;
