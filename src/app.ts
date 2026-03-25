import { envs } from "./config/envs.config";
import { RoutesApp } from "./presentation/routes";
import { Server } from "./presentation/server";

(async() => {
  main();
})()

function main() {
  const server = new Server({
    port: envs.PORT,
    publicPath: envs.PUBLIC_PATH,
    routes: RoutesApp.routes,
  });
  server.start();
}

