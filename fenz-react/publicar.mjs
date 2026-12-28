// npm run publicar: compila, escribe el HTML ya armado (para Google) y lo copia a la raíz del repo.
import { execSync } from "node:child_process";
import { readFileSync, writeFileSync, cpSync, rmSync } from "node:fs";
const run = (c) => execSync(c, { stdio: "inherit" });
run("npx vite build");
run("npx vite build --ssr src/prerender.jsx --outDir dist-ssr");
const { default: render } = await import("./dist-ssr/prerender.js");
const html = readFileSync("dist/index.html", "utf8").replace('<div id="root"></div>', () => `<div id="root">${render()}</div>`);
writeFileSync("dist/index.html", html);
for (const f of ["index.html", "privacidad.html", "assets", "fonts", "img"]) cpSync("dist/" + f, "../" + f, { recursive: true });
rmSync("dist-ssr", { recursive: true });
