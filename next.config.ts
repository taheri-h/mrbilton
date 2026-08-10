import type { NextConfig } from "next";
import path from "path";
import { createRequire } from "module";

const projectRoot = __dirname;
const requireFromProject = createRequire(path.join(projectRoot, "package.json"));

const reactDir = path.dirname(
  requireFromProject.resolve("react/package.json"),
);
const reactDomDir = path.dirname(
  requireFromProject.resolve("react-dom/package.json"),
);

const reactAliases = {
  react: reactDir,
  "react-dom": reactDomDir,
} as const;

const nextConfig: NextConfig = {
  outputFileTracingRoot: projectRoot,
  turbopack: {
    root: projectRoot,
    resolveAlias: reactAliases,
  },
  webpack: (config, { isServer }) => {
    config.resolve.modules = [path.join(projectRoot, "node_modules")];
    config.resolve.restrictions = [projectRoot];
    if (!isServer) {
      config.resolve.alias = {
        ...config.resolve.alias,
        ...reactAliases,
      };
    }
    return config;
  },
};

export default nextConfig;
