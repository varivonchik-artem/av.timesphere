import path from "path";
import webpack from "webpack";

import { buildWebpackConfiguration } from "./configuration/build/buildWebpackConfiguration";
import { BuildEnvironmentVariables, BuildPaths } from "./configuration/build/types/webpackConfigurationTypes";

export default (env: BuildEnvironmentVariables) => {
  const PATHS: BuildPaths = {
    entry: path.resolve(__dirname, "src", "index.tsx"),
    build: path.resolve(__dirname, "build"),
    html: path.resolve(__dirname, "public", "index.html"),
  };

  const PORT = env.port || 3000;
  const MODE = env.mode || "development";
  const _isDevelopment = MODE === "development";

  const webpackConfiguration: webpack.Configuration = buildWebpackConfiguration({
    mode: MODE,
    paths: PATHS,
    port: PORT,
    isDevelopment: _isDevelopment,
  });

  return webpackConfiguration;
};
