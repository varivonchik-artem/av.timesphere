import path from "path";
import webpack from "webpack";

import { buildWebpackConfiguration } from "./configuration/build/buildWebpackConfiguration";
import { BuildPaths } from "./configuration/build/types/webpackConfigurationTypes";

const PATHS: BuildPaths = {
  entry: path.resolve(__dirname, "src", "index.ts"),
  build: path.resolve(__dirname, "build"),
  html: path.resolve(__dirname, "public", "index.html"),
};

const MODE = "development";
const _isDevelopment = MODE === "development";

const webpackConfiguration: webpack.Configuration = buildWebpackConfiguration({
  mode: MODE,
  paths: PATHS,
  isDevelopment: _isDevelopment,
});

export default webpackConfiguration;
