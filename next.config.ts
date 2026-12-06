import { createRequire } from "node:module";
import createBundleAnalyzer from "@next/bundle-analyzer";
import type { NextConfig } from "next";

const requireFromProject = createRequire(`${process.cwd()}/package.json`);
const tailwindLoader = requireFromProject.resolve("@tailwindcss/turbopack");

const withBundleAnalyzer = createBundleAnalyzer({
  enabled: process.env.ANALYZE === "true",
});

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      "*.css": {
        loaders: [tailwindLoader],
      },
    },
  },
};

export default withBundleAnalyzer(nextConfig);
