import { BuildOptions } from "./types/webpackConfigurationTypes";
import { Configuration as DevelopmentServerConfiguration } from "webpack-dev-server";

export function buildWebpackDevelopmentServer(options: BuildOptions): DevelopmentServerConfiguration {
  const { port } = options;

  return {
    port: port,
    open: true,
    historyApiFallback: true,
  };
}
