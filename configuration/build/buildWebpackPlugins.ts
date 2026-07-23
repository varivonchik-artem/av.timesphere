import HtmlWebpackPlugin from "html-webpack-plugin";
import path from "path";
import webpack from "webpack";
import { BuildOptions } from "./types/webpackConfigurationTypes";

export function buildWebpackPlugins(options: BuildOptions): webpack.WebpackPluginInstance[] {
  const { paths, isDevelopment } = options;

  return [
    new webpack.ProgressPlugin(),
    new HtmlWebpackPlugin({
      title: isDevelopment ? "av.timesphere development" : "av.timesphere production",
      template: paths.html,
    }),
  ];
}
