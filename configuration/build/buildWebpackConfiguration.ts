import webpack from "webpack";
import { BuildOptions } from "./types/webpackConfigurationTypes";
import { buildWebpackLoaders } from "./buildWebpackLoaders";
import { buildWebpackPlugins } from "./buildWebpackPlugins";
import { buildWebpackResolvers } from "./buildWebpackResolvers";
import path from "path";

export function buildWebpackConfiguration(options: BuildOptions): webpack.Configuration {
  const { mode, paths } = options;

  return {
    mode: mode,
    entry: paths.entry,
    output: {
      filename: "[name].[contenthash].js",
      path: paths.build,
      clean: true,
    },
    plugins: buildWebpackPlugins(options),
    module: {
      rules: buildWebpackLoaders(),
    },
    resolve: buildWebpackResolvers(),
  };
}
