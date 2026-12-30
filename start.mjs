import "./build.mjs";
import { spawn } from "node:child_process";

const demo = !process.argv.includes("--sql");
if (!demo && !process.env.ConnectionStrings__DefaultConnection) {
  throw new Error("Set ConnectionStrings__DefaultConnection to a local SQL Server database first.");
}
const app = spawn("dotnet", ["run", "--no-launch-profile"], {
  cwd: "Spaza Tech Management",
  stdio: "inherit",
  env: { ...process.env, ASPNETCORE_ENVIRONMENT: "Development",
    ASPNETCORE_URLS: "http://127.0.0.1:3000", SpazaDemo: String(demo) }
});
app.on("error", () => { console.error("Install the .NET 8 SDK and check PATH."); process.exitCode = 1; });
app.on("exit", code => { process.exitCode = code ?? 1; });
