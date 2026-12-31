import type { NextConfig } from "next";
import path from "node:path";
import createMDX from "@next/mdx";

const nextConfig: NextConfig = {
  pageExtensions: ["js", "jsx", "md", "mdx", "ts", "tsx"],
  turbopack: {
    root: path.resolve(__dirname),
  },
};

const withMDX = createMDX({
  options: {
    // Turbopack requires serializable plugin options (plugin names as strings)
    remarkPlugins: ["remark-gfm"],
  },
});

export default withMDX(nextConfig);
