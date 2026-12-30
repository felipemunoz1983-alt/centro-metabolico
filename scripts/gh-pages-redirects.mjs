// Genera un sitio mínimo para GitHub Pages que redirige cada ruta a www.metabolicpro.cl.
// GitHub Pages no permite redirecciones 301, así que cada página usa canonical + meta refresh,
// que Google trata como redirección permanente. Uso: node scripts/gh-pages-redirects.mjs [salida]
import { readdirSync, statSync, mkdirSync, writeFileSync, existsSync } from "node:fs";
import { join, relative } from "node:path";

const TARGET = "https://www.metabolicpro.cl";
const BASE_PATH = "/centro-metabolico";
const APP_DIR = "src/app";
const OUT = process.argv[2] ?? "out";

function routes(dir) {
  const found = [];
  if (existsSync(join(dir, "page.tsx"))) {
    const rel = relative(APP_DIR, dir).split("\\").join("/");
    found.push(rel ? `/${rel}/` : "/");
  }
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory() && !name.startsWith("_") && !name.startsWith("(") && !name.startsWith("[")) {
      found.push(...routes(full));
    }
  }
  return found;
}

const page = (url) => `<!DOCTYPE html>
<html lang="es-CL">
<head>
<meta charset="utf-8">
<title>Centro Metabólico se trasladó a metabolicpro.cl</title>
<link rel="canonical" href="${url}">
<meta http-equiv="refresh" content="0; url=${url}">
<script>location.replace(${JSON.stringify(url)} + location.search + location.hash);</script>
</head>
<body>
<p>Este sitio ahora está en <a href="${url}">${url}</a>.</p>
</body>
</html>
`;

const list = routes(APP_DIR);
for (const route of list) {
  const dir = join(OUT, route);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "index.html"), page(`${TARGET}${route}`));
}

// Cualquier otra ruta: conserva el camino y lo envía al dominio nuevo.
writeFileSync(
  join(OUT, "404.html"),
  `<!DOCTYPE html>
<html lang="es-CL">
<head>
<meta charset="utf-8">
<title>Centro Metabólico se trasladó a metabolicpro.cl</title>
<meta name="robots" content="noindex, follow">
<script>
var p = location.pathname.replace(${JSON.stringify(BASE_PATH)}, "") || "/";
location.replace(${JSON.stringify(TARGET)} + p + location.search + location.hash);
</script>
</head>
<body><p>Este sitio ahora está en <a href="${TARGET}/">${TARGET}</a>.</p></body>
</html>
`
);

writeFileSync(join(OUT, ".nojekyll"), "");
console.log(`Redirecciones generadas para ${list.length} rutas en ${OUT}/`);
