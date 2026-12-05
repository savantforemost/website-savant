import { createRequire } from "node:module";
import type { NextConfig } from "next";

const requireFromProject = createRequire(`${process.cwd()}/package.json`);
const tailwindLoader = requireFromProject.resolve("@tailwindcss/turbopack");

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      "*.css": {
        loaders: [tailwindLoader],
      },
    },
  },
};

export default nextConfig;
