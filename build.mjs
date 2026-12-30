import { build } from "esbuild";
import { copyFile } from "node:fs/promises";
const output = "Spaza Tech Management/wwwroot";
await build({
  entryPoints: ["index.js"],
  outfile: output + "/bundle.js",
  loader: { ".js": "jsx" },
  bundle: true,
  minify: true,
  logLevel: "info"
});
await copyFile("index.html", output + "/index.html");
